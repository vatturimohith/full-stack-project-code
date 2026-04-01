const { readDb, updateDb } = require("./db");
const { SESSION_TTL_MS } = require("./settings");

function getTokenFromHeader(headerValue) {
  if (!headerValue || typeof headerValue !== "string") return null;
  const [scheme, token] = headerValue.split(" ");
  if (scheme !== "Bearer" || !token) return null;
  return token.trim();
}

async function authenticate(req, res, next) {
  const token = getTokenFromHeader(req.headers.authorization);
  if (!token) {
    return res.status(401).json({ error: "Missing or invalid authorization token." });
  }

  const db = await readDb();
  const session = db.sessions.find((item) => item.token === token);
  if (!session) {
    return res.status(401).json({ error: "Session not found. Please login again." });
  }

  const createdAt = Date.parse(session.createdAt);
  if (Number.isFinite(createdAt) && Date.now() - createdAt > SESSION_TTL_MS) {
    await updateDb((store) => {
      store.sessions = store.sessions.filter((item) => item.token !== token);
    });
    return res.status(401).json({ error: "Session expired. Please login again." });
  }

  const user = db.users.find((item) => item.id === session.userId);
  if (!user) {
    return res.status(401).json({ error: "User for this session was not found." });
  }

  req.auth = { token, user };
  next();
}

function requireRoles(...roles) {
  return (req, res, next) => {
    if (!req.auth?.user) {
      return res.status(401).json({ error: "Unauthorized." });
    }
    if (!roles.includes(req.auth.user.role)) {
      return res.status(403).json({ error: "Insufficient permissions." });
    }
    next();
  };
}

module.exports = {
  authenticate,
  requireRoles
};
