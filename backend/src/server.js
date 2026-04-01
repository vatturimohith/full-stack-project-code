const express = require("express");
const cors = require("cors");
const { PORT, ALLOWED_ORIGINS } = require("./settings");
const { ROLES } = require("./constants");
const { ensureDb, readDb, updateDb } = require("./db");
const {
  createId,
  createToken,
  hashPassword,
  sanitizeUser,
  verifyPassword
} = require("./auth");
const { authenticate, requireRoles } = require("./middleware");

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Not allowed by CORS"));
    }
  })
);
app.use(express.json({ limit: "1mb" }));

function normalizeRole(role) {
  return String(role || "")
    .trim()
    .toLowerCase();
}

function sanitizeAudience(audience) {
  if (!Array.isArray(audience)) return [];
  return audience
    .map((item) => String(item || "").trim().toLowerCase())
    .filter((item, index, array) => item && ROLES.includes(item) && array.indexOf(item) === index);
}

function sortByCreatedAtDesc(items) {
  return [...items].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "farmnexus-backend",
    time: new Date().toISOString()
  });
});

app.post("/api/auth/register", async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const username = String(req.body?.username || "")
    .trim()
    .toLowerCase();
  const password = String(req.body?.password || "");
  const role = normalizeRole(req.body?.role);

  if (!name || !username || !password) {
    return res.status(400).json({ error: "Name, username, and password are required." });
  }
  if (!ROLES.includes(role)) {
    return res.status(400).json({ error: "Invalid role selected." });
  }

  const result = await updateDb((db) => {
    const exists = db.users.some((user) => user.username === username);
    if (exists) return { error: "Username already exists." };

    const now = new Date().toISOString();
    const user = {
      id: createId("u"),
      name,
      username,
      passwordHash: hashPassword(password),
      role,
      createdAt: now
    };

    const token = createToken();
    db.users.push(user);
    db.sessions.push({
      token,
      userId: user.id,
      createdAt: now
    });

    return {
      user: sanitizeUser(user),
      token
    };
  });

  if (result.error) return res.status(409).json({ error: result.error });
  return res.status(201).json(result);
});

app.post("/api/auth/login", async (req, res) => {
  const username = String(req.body?.username || "")
    .trim()
    .toLowerCase();
  const password = String(req.body?.password || "");

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required." });
  }

  const result = await updateDb((db) => {
    const user = db.users.find((item) => item.username === username);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return { error: "Invalid credentials." };
    }

    const token = createToken();
    db.sessions.push({
      token,
      userId: user.id,
      createdAt: new Date().toISOString()
    });

    return {
      user: sanitizeUser(user),
      token
    };
  });

  if (result.error) return res.status(401).json({ error: result.error });
  return res.json(result);
});

app.get("/api/auth/me", authenticate, async (req, res) => {
  res.json({ user: sanitizeUser(req.auth.user) });
});

app.post("/api/auth/logout", authenticate, async (req, res) => {
  await updateDb((db) => {
    db.sessions = db.sessions.filter((item) => item.token !== req.auth.token);
  });
  res.json({ message: "Logged out successfully." });
});

app.get("/api/resources", authenticate, async (req, res) => {
  const db = await readDb();
  const role = req.auth.user.role;
  const search = String(req.query.search || "")
    .trim()
    .toLowerCase();

  const items = db.resources.filter((item) => {
    const roleAllowed = role === "admin" || item.audience.includes(role);
    if (!roleAllowed) return false;
    if (!search) return true;

    return (
      item.title.toLowerCase().includes(search) ||
      item.type.toLowerCase().includes(search) ||
      item.provider.toLowerCase().includes(search) ||
      item.content.toLowerCase().includes(search)
    );
  });

  res.json({ items });
});

app.post("/api/resources", authenticate, requireRoles("admin", "expert"), async (req, res) => {
  const title = String(req.body?.title || "").trim();
  const type = String(req.body?.type || "").trim();
  const provider = String(req.body?.provider || req.auth.user.name).trim();
  const content = String(req.body?.content || "").trim();
  const audience = sanitizeAudience(req.body?.audience);

  if (!title || !type || !provider || !content) {
    return res
      .status(400)
      .json({ error: "Title, type, provider, content, and audience are required." });
  }
  if (!audience.length) {
    return res.status(400).json({ error: "Audience must include at least one valid role." });
  }

  const resource = await updateDb((db) => {
    const now = new Date().toISOString();
    const item = {
      id: createId("res"),
      title,
      type,
      provider,
      content,
      audience,
      createdByUserId: req.auth.user.id,
      createdByRole: req.auth.user.role,
      createdAt: now,
      updatedAt: now
    };
    db.resources.unshift(item);
    return item;
  });

  res.status(201).json({ item: resource });
});

app.patch(
  "/api/resources/:id",
  authenticate,
  requireRoles("admin", "expert"),
  async (req, res) => {
    const updates = req.body || {};

    const result = await updateDb((db) => {
      const item = db.resources.find((resource) => resource.id === req.params.id);
      if (!item) return { error: "Resource not found.", status: 404 };

      const isOwner = item.createdByUserId === req.auth.user.id;
      const isAdmin = req.auth.user.role === "admin";
      if (!isAdmin && !isOwner) {
        return { error: "You can edit only your own resources.", status: 403 };
      }

      if (updates.title !== undefined) item.title = String(updates.title || "").trim();
      if (updates.type !== undefined) item.type = String(updates.type || "").trim();
      if (updates.provider !== undefined) item.provider = String(updates.provider || "").trim();
      if (updates.content !== undefined) item.content = String(updates.content || "").trim();
      if (updates.audience !== undefined) {
        const cleanedAudience = sanitizeAudience(updates.audience);
        if (!cleanedAudience.length) {
          return { error: "Audience must include at least one valid role.", status: 400 };
        }
        item.audience = cleanedAudience;
      }

      if (!item.title || !item.type || !item.provider || !item.content) {
        return { error: "Title, type, provider, and content cannot be empty.", status: 400 };
      }

      item.updatedAt = new Date().toISOString();
      return { item };
    });

    if (result.error) return res.status(result.status || 400).json({ error: result.error });
    res.json(result);
  }
);

app.delete("/api/resources/:id", authenticate, requireRoles("admin"), async (req, res) => {
  const result = await updateDb((db) => {
    const index = db.resources.findIndex((item) => item.id === req.params.id);
    if (index === -1) return { error: "Resource not found." };
    db.resources.splice(index, 1);
    return { success: true };
  });

  if (result.error) return res.status(404).json({ error: result.error });
  res.json({ message: "Resource deleted." });
});

app.get("/api/sectors", authenticate, async (req, res) => {
  const db = await readDb();
  res.json({ items: db.sectors });
});

app.post("/api/sectors", authenticate, requireRoles("admin"), async (req, res) => {
  const sector = String(req.body?.sector || "").trim();
  const opportunity = String(req.body?.opportunity || "").trim();
  const impact = String(req.body?.impact || "").trim();

  if (!sector || !opportunity || !impact) {
    return res.status(400).json({ error: "Sector, opportunity, and impact are required." });
  }

  const item = await updateDb((db) => {
    const row = {
      id: createId("sec"),
      sector,
      opportunity,
      impact,
      createdAt: new Date().toISOString()
    };
    db.sectors.unshift(row);
    return row;
  });

  res.status(201).json({ item });
});

app.get("/api/initiatives", authenticate, async (req, res) => {
  const db = await readDb();
  const currentUserId = req.auth.user.id;

  const items = db.initiatives.map((item) => ({
    ...item,
    participantCount: item.participantUserIds.length,
    joined: item.participantUserIds.includes(currentUserId)
  }));

  res.json({ items });
});

app.post(
  "/api/initiatives",
  authenticate,
  requireRoles("admin", "expert"),
  async (req, res) => {
    const title = String(req.body?.title || "").trim();
    const owner = String(req.body?.owner || req.auth.user.name).trim();
    const status = String(req.body?.status || "").trim();
    const goal = String(req.body?.goal || "").trim();

    if (!title || !owner || !status || !goal) {
      return res.status(400).json({ error: "Title, owner, status, and goal are required." });
    }

    const item = await updateDb((db) => {
      const now = new Date().toISOString();
      const initiative = {
        id: createId("init"),
        title,
        owner,
        status,
        goal,
        participantUserIds: [],
        createdAt: now,
        updatedAt: now
      };
      db.initiatives.unshift(initiative);
      return initiative;
    });

    res.status(201).json({ item });
  }
);

app.post("/api/initiatives/:id/join", authenticate, async (req, res) => {
  const result = await updateDb((db) => {
    const item = db.initiatives.find((initiative) => initiative.id === req.params.id);
    if (!item) return { error: "Initiative not found.", status: 404 };

    if (!item.participantUserIds.includes(req.auth.user.id)) {
      item.participantUserIds.push(req.auth.user.id);
      item.updatedAt = new Date().toISOString();
    }
    return { item };
  });

  if (result.error) return res.status(result.status || 400).json({ error: result.error });
  res.json(result);
});

app.delete("/api/initiatives/:id/join", authenticate, async (req, res) => {
  const result = await updateDb((db) => {
    const item = db.initiatives.find((initiative) => initiative.id === req.params.id);
    if (!item) return { error: "Initiative not found.", status: 404 };

    item.participantUserIds = item.participantUserIds.filter((id) => id !== req.auth.user.id);
    item.updatedAt = new Date().toISOString();
    return { item };
  });

  if (result.error) return res.status(result.status || 400).json({ error: result.error });
  res.json(result);
});

app.get("/api/discussions", authenticate, async (req, res) => {
  const db = await readDb();
  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
  const items = sortByCreatedAtDesc(db.discussions).slice(0, limit);
  res.json({ items });
});

app.post("/api/discussions", authenticate, async (req, res) => {
  const text = String(req.body?.text || "").trim();
  if (!text) return res.status(400).json({ error: "Discussion text is required." });
  if (text.length > 1000) return res.status(400).json({ error: "Discussion is too long." });

  const item = await updateDb((db) => {
    const row = {
      id: createId("disc"),
      authorId: req.auth.user.id,
      authorName: req.auth.user.name,
      role: req.auth.user.role,
      text,
      createdAt: new Date().toISOString()
    };
    db.discussions.unshift(row);
    return row;
  });

  res.status(201).json({ item });
});

app.delete("/api/discussions/:id", authenticate, async (req, res) => {
  const result = await updateDb((db) => {
    const index = db.discussions.findIndex((item) => item.id === req.params.id);
    if (index === -1) return { error: "Discussion not found.", status: 404 };

    const discussion = db.discussions[index];
    const isAdmin = req.auth.user.role === "admin";
    const isAuthor = discussion.authorId === req.auth.user.id;
    if (!isAdmin && !isAuthor) {
      return { error: "You can delete only your own discussion.", status: 403 };
    }

    db.discussions.splice(index, 1);
    return { success: true };
  });

  if (result.error) return res.status(result.status || 400).json({ error: result.error });
  res.json({ message: "Discussion deleted." });
});

app.post("/api/discussions/:id/report", authenticate, async (req, res) => {
  const reason = String(req.body?.reason || "").trim();
  if (!reason) return res.status(400).json({ error: "Report reason is required." });

  const result = await updateDb((db) => {
    const discussion = db.discussions.find((item) => item.id === req.params.id);
    if (!discussion) return { error: "Discussion not found.", status: 404 };

    const report = {
      id: createId("rep"),
      discussionId: discussion.id,
      reportedByUserId: req.auth.user.id,
      reason,
      status: "open",
      createdAt: new Date().toISOString()
    };
    db.reports.unshift(report);
    return report;
  });

  if (result.error) return res.status(result.status || 400).json({ error: result.error });
  res.status(201).json({ item: result });
});

app.get("/api/admin/overview", authenticate, requireRoles("admin"), async (req, res) => {
  const db = await readDb();
  const usersByRole = db.users.reduce((acc, user) => {
    const key = user.role;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const participation = db.initiatives.reduce((acc, item) => acc + item.participantUserIds.length, 0);
  const openReports = db.reports.filter((item) => item.status === "open").length;

  res.json({
    users: db.users.length,
    usersByRole,
    resources: db.resources.length,
    sectors: db.sectors.length,
    initiatives: db.initiatives.length,
    initiativeParticipations: participation,
    discussions: db.discussions.length,
    openReports,
    activeSessions: db.sessions.length
  });
});

app.get("/api/admin/users", authenticate, requireRoles("admin"), async (req, res) => {
  const db = await readDb();
  res.json({ items: db.users.map(sanitizeUser) });
});

app.get("/api/admin/reports", authenticate, requireRoles("admin"), async (req, res) => {
  const db = await readDb();
  const items = sortByCreatedAtDesc(db.reports);
  res.json({ items });
});

app.patch("/api/admin/reports/:id", authenticate, requireRoles("admin"), async (req, res) => {
  const status = String(req.body?.status || "")
    .trim()
    .toLowerCase();

  if (!["open", "resolved", "rejected"].includes(status)) {
    return res.status(400).json({ error: "Status must be open, resolved, or rejected." });
  }

  const result = await updateDb((db) => {
    const report = db.reports.find((item) => item.id === req.params.id);
    if (!report) return { error: "Report not found.", status: 404 };

    report.status = status;
    report.updatedAt = new Date().toISOString();
    return report;
  });

  if (result.error) return res.status(result.status || 400).json({ error: result.error });
  res.json({ item: result });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

app.use((error, req, res, next) => {
  if (error.message === "Not allowed by CORS") {
    res.status(403).json({ error: "Origin not allowed by CORS." });
    return;
  }

  console.error(error);
  res.status(500).json({ error: "Internal server error." });
});

async function start() {
  await ensureDb();
  app.listen(PORT, () => {
    console.log(`FarmNexus backend running on http://localhost:${PORT}`);
  });
}

start();
