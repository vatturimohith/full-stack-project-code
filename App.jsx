import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DB_KEY = "farmnexus_db_v1";
const SESSION_KEY = "farmnexus_session_v1";

const ROLE_CONFIG = {
  farmer: {
    title: "Farmer",
    summary: "Access crop resources, connect with markets, and join initiatives.",
    theme: "var(--green-strong)",
    priorities: [
      "View government schemes and subsidy updates.",
      "Connect with buyers, banks, and agri-tech services.",
      "Join field training and climate-smart farming programs."
    ]
  },
  expert: {
    title: "Agricultural Expert",
    summary: "Guide farmers through advisories, training, and practical support.",
    theme: "var(--blue-strong)",
    priorities: [
      "Publish crop advisory notes and seasonal guides.",
      "Host Q&A sessions and farmer education workshops.",
      "Track farmer queries and share best practices."
    ]
  },
  admin: {
    title: "Admin",
    summary: "Manage content quality, moderation, and platform operations.",
    theme: "var(--amber-strong)",
    priorities: [
      "Verify educational content and scheme information.",
      "Moderate community discussions and resolve reports.",
      "Monitor user activity, adoption, and impact metrics."
    ]
  },
  public: {
    title: "Public",
    summary: "Learn why farming matters and contribute to the farming ecosystem.",
    theme: "var(--wine-strong)",
    priorities: [
      "Explore farming stories and sustainability practices.",
      "Support local farmers via direct initiatives.",
      "Participate in awareness campaigns and discussions."
    ]
  }
};

const IMPACT_STATS = [
  { label: "Farmers Reached", value: "38,500+" },
  { label: "Expert Sessions", value: "1,240" },
  { label: "Sector Partners", value: "180" },
  { label: "Public Volunteers", value: "9,300+" }
];

const RESOURCE_LIBRARY = [
  {
    id: "res-1",
    title: "Soil Health and Fertility Basics",
    type: "Guide",
    audience: ["farmer", "expert"],
    provider: "Agri University Cell"
  },
  {
    id: "res-2",
    title: "PM-KISAN and Subsidy Checklist",
    type: "Scheme",
    audience: ["farmer", "admin"],
    provider: "Government Support Desk"
  },
  {
    id: "res-3",
    title: "Community Awareness Toolkit",
    type: "Campaign",
    audience: ["public", "admin"],
    provider: "Rural Outreach Team"
  },
  {
    id: "res-4",
    title: "Pest Outbreak Rapid Response Note",
    type: "Advisory",
    audience: ["expert", "farmer"],
    provider: "Plant Protection Unit"
  },
  {
    id: "res-5",
    title: "Digital Marketplace Onboarding",
    type: "Training",
    audience: ["farmer", "public"],
    provider: "Agri-commerce Partner"
  },
  {
    id: "res-6",
    title: "Data Accuracy and Moderation Playbook",
    type: "Operations",
    audience: ["admin"],
    provider: "Platform Governance Team"
  }
];

const SECTOR_OPPORTUNITIES = [
  {
    id: "sec-1",
    sector: "Agri-Finance",
    opportunity: "Low-interest crop loan clinic",
    impact: "Improves seasonal working capital for small farmers."
  },
  {
    id: "sec-2",
    sector: "Food Processing",
    opportunity: "Contract supply for tomato and millet clusters",
    impact: "Reduces post-harvest losses and improves price stability."
  },
  {
    id: "sec-3",
    sector: "Retail & E-commerce",
    opportunity: "Direct farm-to-home produce partnerships",
    impact: "Boosts farmer income and consumer traceability."
  },
  {
    id: "sec-4",
    sector: "Technology",
    opportunity: "IoT irrigation and weather-alert pilot",
    impact: "Supports better water use and crop planning."
  }
];

const INITIATIVES = [
  {
    id: "init-1",
    title: "Village Soil Health Week",
    owner: "Agricultural Expert Network",
    status: "Open",
    goal: "Screen 2,000 farms and issue corrective plans."
  },
  {
    id: "init-2",
    title: "Farm-to-School Nutrition Drive",
    owner: "Public + Local NGOs",
    status: "Open",
    goal: "Connect local produce to school meal programs."
  },
  {
    id: "init-3",
    title: "Market Linkage Sprint",
    owner: "Admin + Sector Partners",
    status: "Planning",
    goal: "Create direct buyer channels before harvest season."
  }
];

const DEFAULT_DISCUSSIONS = [
  {
    id: "d-1",
    author: "Farmer Group - Kurnool",
    role: "farmer",
    text: "Looking for low-cost drip irrigation options for groundnut fields."
  },
  {
    id: "d-2",
    author: "Dr. Meera (Agri Expert)",
    role: "expert",
    text: "I can host a short session this Friday on pest management for pulses."
  },
  {
    id: "d-3",
    author: "Community Volunteer Team",
    role: "public",
    text: "We can support weekend awareness stalls in urban markets."
  }
];

const DEFAULT_USERS = [
  {
    id: "u-1",
    name: "Platform Admin",
    username: "admin",
    password: "admin123",
    role: "admin"
  },
  {
    id: "u-2",
    name: "Farmer Demo",
    username: "farmer",
    password: "farmer123",
    role: "farmer"
  },
  {
    id: "u-3",
    name: "Expert Demo",
    username: "expert",
    password: "expert123",
    role: "expert"
  },
  {
    id: "u-4",
    name: "Public Demo",
    username: "public",
    password: "public123",
    role: "public"
  }
];

function createSeedDb() {
  return {
    users: DEFAULT_USERS,
    discussions: DEFAULT_DISCUSSIONS,
    memberships: {}
  };
}

function normalizeDb(data) {
  const users = Array.isArray(data?.users) && data.users.length ? data.users : DEFAULT_USERS;
  const discussions = Array.isArray(data?.discussions) ? data.discussions : DEFAULT_DISCUSSIONS;
  const memberships =
    data && typeof data.memberships === "object" && data.memberships !== null
      ? data.memberships
      : {};

  return { users, discussions, memberships };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return createSeedDb();
    return normalizeDb(JSON.parse(raw));
  } catch {
    return createSeedDb();
  }
}

function saveDb(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function AuthView({ onLogin, onRegister, authError }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("farmer");

  const submit = (event) => {
    event.preventDefault();
    if (mode === "login") {
      onLogin({ username, password });
      return;
    }

    onRegister({ name, username, password, role });
  };

  return (
    <div className="auth-shell">
      <div className="background-orb orb-left" aria-hidden="true" />
      <div className="background-orb orb-right" aria-hidden="true" />
      <form className="auth-card" onSubmit={submit}>
        <h1>FarmNexus Access</h1>
        <p className="auth-subtitle">
          Sign in or create an account to access role-specific dashboard features.
        </p>

        <div className="auth-switch">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <div className="auth-grid">
          {mode === "register" && (
            <>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </>
          )}

          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Choose username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {mode === "register" && (
            <>
              <label htmlFor="role">Role</label>
              <select
                id="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="farmer">Farmer</option>
                <option value="expert">Agricultural Expert</option>
                <option value="admin">Admin</option>
                <option value="public">Public</option>
              </select>
            </>
          )}
        </div>

        {authError && <p className="error-note">{authError}</p>}

        <button type="submit" className="auth-submit">
          {mode === "login" ? "Login to Dashboard" : "Create Account"}
        </button>

        <p className="demo-note">
          Demo users: `admin/admin123`, `farmer/farmer123`, `expert/expert123`,
          `public/public123`
        </p>
      </form>
    </div>
  );
}

function App() {
  const [db, setDb] = useState(loadDb);
  const [currentUser, setCurrentUser] = useState(loadSession);
  const [activeTab, setActiveTab] = useState("overview");
  const [resourceQuery, setResourceQuery] = useState("");
  const [resourceTypeFilter, setResourceTypeFilter] = useState("all");
  const [resourceSortBy, setResourceSortBy] = useState("title-asc");
  const [sectorQuery, setSectorQuery] = useState("");
  const [communityQuery, setCommunityQuery] = useState("");
  const [communityRoleFilter, setCommunityRoleFilter] = useState("all");
  const [newPost, setNewPost] = useState("");
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    saveDb(db);
  }, [db]);

  useEffect(() => {
    if (currentUser) {
      saveSession(currentUser);
      return;
    }
    clearSession();
  }, [currentUser]);

  const activeRole = currentUser?.role || "public";
  const roleData = ROLE_CONFIG[activeRole];

  const joinedIds = useMemo(() => {
    if (!currentUser) return [];
    return db.memberships[currentUser.username] || [];
  }, [currentUser, db.memberships]);

  const accessibleResources = useMemo(() => {
    return RESOURCE_LIBRARY.filter((item) => item.audience.includes(activeRole) || activeRole === "admin");
  }, [activeRole]);

  const resourceTypes = useMemo(() => {
    return [...new Set(accessibleResources.map((item) => item.type))].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [accessibleResources]);

  const visibleResources = useMemo(() => {
    const normalizedQuery = resourceQuery.trim().toLowerCase();
    const filtered = accessibleResources.filter((item) => {
      const matchesType = resourceTypeFilter === "all" || item.type === resourceTypeFilter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.type.toLowerCase().includes(normalizedQuery) ||
        item.provider.toLowerCase().includes(normalizedQuery);
      return matchesType && matchesQuery;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (resourceSortBy === "title-desc") {
        return b.title.localeCompare(a.title);
      }
      if (resourceSortBy === "provider-asc") {
        return a.provider.localeCompare(b.provider);
      }
      return a.title.localeCompare(b.title);
    });

    return sorted;
  }, [accessibleResources, resourceQuery, resourceTypeFilter, resourceSortBy]);

  const visibleSectors = useMemo(() => {
    const normalizedQuery = sectorQuery.trim().toLowerCase();
    if (!normalizedQuery) {
      return SECTOR_OPPORTUNITIES;
    }

    return SECTOR_OPPORTUNITIES.filter((item) => {
      return (
        item.sector.toLowerCase().includes(normalizedQuery) ||
        item.opportunity.toLowerCase().includes(normalizedQuery) ||
        item.impact.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [sectorQuery]);

  const visibleDiscussions = useMemo(() => {
    const normalizedQuery = communityQuery.trim().toLowerCase();
    return db.discussions.filter((item) => {
      const matchesRole = communityRoleFilter === "all" || item.role === communityRoleFilter;
      const roleTitle = ROLE_CONFIG[item.role]?.title.toLowerCase() || "";
      const matchesQuery =
        normalizedQuery.length === 0 ||
        item.author.toLowerCase().includes(normalizedQuery) ||
        item.text.toLowerCase().includes(normalizedQuery) ||
        roleTitle.includes(normalizedQuery);
      return matchesRole && matchesQuery;
    });
  }, [db.discussions, communityQuery, communityRoleFilter]);

  const initiativeParticipants = useMemo(() => {
    return INITIATIVES.reduce((acc, item) => {
      acc[item.id] = Object.values(db.memberships).filter((ids) =>
        Array.isArray(ids) ? ids.includes(item.id) : false
      ).length;
      return acc;
    }, {});
  }, [db.memberships]);

  const onLogin = ({ username, password }) => {
    const normalizedUsername = username.trim().toLowerCase();
    const account = db.users.find(
      (user) => user.username.toLowerCase() === normalizedUsername && user.password === password
    );

    if (!account) {
      setAuthError("Invalid username or password.");
      return;
    }

    setAuthError("");
    setCurrentUser({
      id: account.id,
      name: account.name,
      username: account.username,
      role: account.role
    });
    setActiveTab("overview");
    setResourceQuery("");
    setResourceTypeFilter("all");
    setResourceSortBy("title-asc");
    setSectorQuery("");
    setCommunityQuery("");
    setCommunityRoleFilter("all");
    setNewPost("");
  };

  const onRegister = ({ name, username, password, role }) => {
    const normalizedUsername = username.trim().toLowerCase();
    const cleanName = name.trim();

    if (!cleanName || !normalizedUsername || !password.trim()) {
      setAuthError("Please fill all required fields.");
      return;
    }

    if (db.users.some((user) => user.username.toLowerCase() === normalizedUsername)) {
      setAuthError("Username already exists. Try another one.");
      return;
    }

    const user = {
      id: `u-${Date.now()}`,
      name: cleanName,
      username: normalizedUsername,
      password: password.trim(),
      role
    };

    setDb((current) => ({ ...current, users: [...current.users, user] }));
    setCurrentUser({
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role
    });
    setAuthError("");
    setActiveTab("overview");
    setResourceQuery("");
    setResourceTypeFilter("all");
    setResourceSortBy("title-asc");
    setSectorQuery("");
    setCommunityQuery("");
    setCommunityRoleFilter("all");
    setNewPost("");
  };

  const onLogout = () => {
    setCurrentUser(null);
    setAuthError("");
    setResourceQuery("");
    setResourceTypeFilter("all");
    setResourceSortBy("title-asc");
    setSectorQuery("");
    setCommunityQuery("");
    setCommunityRoleFilter("all");
    setNewPost("");
    setActiveTab("overview");
  };

  const onJoinInitiative = (id) => {
    if (!currentUser) return;

    setDb((current) => {
      const currentIds = current.memberships[currentUser.username] || [];
      const updatedIds = currentIds.includes(id)
        ? currentIds.filter((item) => item !== id)
        : [...currentIds, id];

      return {
        ...current,
        memberships: {
          ...current.memberships,
          [currentUser.username]: updatedIds
        }
      };
    });
  };

  const onPostDiscussion = (event) => {
    event.preventDefault();
    if (!currentUser) return;

    const content = newPost.trim();
    if (!content) return;

    const post = {
      id: `d-${Date.now()}`,
      author: currentUser.name,
      role: currentUser.role,
      text: content
    };

    setDb((current) => ({ ...current, discussions: [post, ...current.discussions] }));
    setNewPost("");
  };

  const clearResourceFilters = () => {
    setResourceQuery("");
    setResourceTypeFilter("all");
    setResourceSortBy("title-asc");
  };

  const clearSectorSearch = () => {
    setSectorQuery("");
  };

  const clearCommunityFilters = () => {
    setCommunityQuery("");
    setCommunityRoleFilter("all");
  };

  if (!currentUser) {
    return <AuthView onLogin={onLogin} onRegister={onRegister} authError={authError} />;
  }

  return (
    <div className="app-shell">
      <div className="background-orb orb-left" aria-hidden="true" />
      <div className="background-orb orb-right" aria-hidden="true" />

      <header className="topbar">
        <div className="topbar-profile">
          <h2>{currentUser.name}</h2>
          <p>
            {ROLE_CONFIG[currentUser.role].title} | @{currentUser.username}
          </p>
        </div>
        <button type="button" className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </header>

      <header className="hero">
        <h1>Inspire Society About Farming and Empower Farmers</h1>
        <p className="hero-copy">
          A collaborative React platform where farmers, experts, administrators, and the
          public work together to improve awareness, education, and livelihood outcomes.
        </p>
      </header>

      <section className="role-section">
        <h2>Platform Roles</h2>
        <div className="role-grid">
          {Object.entries(ROLE_CONFIG).map(([key, role]) => (
            <article
              key={key}
              className={`role-chip ${activeRole === key ? "active" : ""}`}
              style={{ "--role-accent": role.theme }}
            >
              <span>{role.title}</span>
              <small>{role.summary}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="impact-strip">
        {IMPACT_STATS.map((stat) => (
          <article key={stat.label}>
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="workspace">
        <aside className="workspace-intro">
          <h2>{roleData.title} Dashboard</h2>
          <p>{roleData.summary}</p>
          <ul>
            {roleData.priorities.map((priority) => (
              <li key={priority}>{priority}</li>
            ))}
          </ul>
          {currentUser.role === "admin" && (
            <div className="admin-mini">
              <h4>Admin Snapshot</h4>
              <p>Registered users: {db.users.length}</p>
              <p>Total discussions: {db.discussions.length}</p>
            </div>
          )}
        </aside>

        <div className="workspace-content">
          <nav className="tab-nav">
            <button
              type="button"
              className={activeTab === "overview" ? "active" : ""}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>
            <button
              type="button"
              className={activeTab === "resources" ? "active" : ""}
              onClick={() => setActiveTab("resources")}
            >
              Resources
            </button>
            <button
              type="button"
              className={activeTab === "sectors" ? "active" : ""}
              onClick={() => setActiveTab("sectors")}
            >
              Sectors
            </button>
            <button
              type="button"
              className={activeTab === "initiatives" ? "active" : ""}
              onClick={() => setActiveTab("initiatives")}
            >
              Initiatives
            </button>
            <button
              type="button"
              className={activeTab === "community" ? "active" : ""}
              onClick={() => setActiveTab("community")}
            >
              Community
            </button>
          </nav>

          {activeTab === "overview" && (
            <section className="panel">
              <h3>Problem Statement Focus</h3>
              <p>
                Build awareness around farming while offering practical support to farmers
                through learning, sector partnerships, and community collaboration.
              </p>
              <div className="highlight-boxes">
                <article>
                  <h4>Awareness</h4>
                  <p>
                    Share real farm stories and explain why sustainable farming matters to
                    food security.
                  </p>
                </article>
                <article>
                  <h4>Support</h4>
                  <p>
                    Give farmers easy access to schemes, training, and expert guidance in one
                    place.
                  </p>
                </article>
                <article>
                  <h4>Connection</h4>
                  <p>
                    Link agriculture with finance, technology, processing, retail, and the
                    public ecosystem.
                  </p>
                </article>
              </div>
            </section>
          )}

          {activeTab === "resources" && (
            <section className="panel">
              <div className="panel-head">
                <h3>Resource Library</h3>
                <div className="panel-controls">
                  <input
                    type="search"
                    placeholder="Search resource, type, provider..."
                    value={resourceQuery}
                    onChange={(event) => setResourceQuery(event.target.value)}
                  />
                  <select
                    value={resourceTypeFilter}
                    onChange={(event) => setResourceTypeFilter(event.target.value)}
                  >
                    <option value="all">All Types</option>
                    {resourceTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <select
                    value={resourceSortBy}
                    onChange={(event) => setResourceSortBy(event.target.value)}
                  >
                    <option value="title-asc">Sort: Title A-Z</option>
                    <option value="title-desc">Sort: Title Z-A</option>
                    <option value="provider-asc">Sort: Provider A-Z</option>
                  </select>
                  <button type="button" className="ghost-btn" onClick={clearResourceFilters}>
                    Clear
                  </button>
                </div>
              </div>
              <p className="panel-meta">Showing {visibleResources.length} resource(s).</p>
              <div className="card-grid">
                {visibleResources.map((item) => (
                  <article key={item.id} className="card">
                    <span className="badge">{item.type}</span>
                    <h4>{item.title}</h4>
                    <p>{item.provider}</p>
                    <small>Audience: {item.audience.join(", ")}</small>
                  </article>
                ))}
                {visibleResources.length === 0 && (
                  <p className="empty">No resources found for this filter.</p>
                )}
              </div>
            </section>
          )}

          {activeTab === "sectors" && (
            <section className="panel">
              <div className="panel-head">
                <h3>Sector Opportunities</h3>
                <div className="panel-controls">
                  <input
                    type="search"
                    placeholder="Search sector opportunities..."
                    value={sectorQuery}
                    onChange={(event) => setSectorQuery(event.target.value)}
                  />
                  <button type="button" className="ghost-btn" onClick={clearSectorSearch}>
                    Clear
                  </button>
                </div>
              </div>
              <p className="panel-meta">Showing {visibleSectors.length} opportunity(s).</p>
              <div className="card-grid">
                {visibleSectors.map((item) => (
                  <article key={item.id} className="card">
                    <span className="badge">{item.sector}</span>
                    <h4>{item.opportunity}</h4>
                    <p>{item.impact}</p>
                  </article>
                ))}
                {visibleSectors.length === 0 && (
                  <p className="empty">No sector opportunities match this filter.</p>
                )}
              </div>
            </section>
          )}

          {activeTab === "initiatives" && (
            <section className="panel">
              <h3>Farming Initiatives</h3>
              <div className="card-grid">
                {INITIATIVES.map((item) => {
                  const joined = joinedIds.includes(item.id);
                  const participantCount = initiativeParticipants[item.id] || 0;
                  return (
                    <article key={item.id} className="card">
                      <span className="badge">{item.status}</span>
                      <h4>{item.title}</h4>
                      <p>{item.goal}</p>
                      <small>Owner: {item.owner}</small>
                      <small>Participants: {participantCount}</small>
                      <button type="button" onClick={() => onJoinInitiative(item.id)}>
                        {joined ? "Leave Initiative" : "Join Initiative"}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {activeTab === "community" && (
            <section className="panel">
              <h3>Public Discussion Board</h3>
              <form className="discussion-form" onSubmit={onPostDiscussion}>
                <textarea
                  placeholder={`Share an update as ${roleData.title}...`}
                  value={newPost}
                  onChange={(event) => setNewPost(event.target.value)}
                  rows={3}
                />
                <button type="submit">Post Discussion</button>
              </form>
              <div className="panel-head">
                <p className="panel-meta">Filter Discussions</p>
                <div className="panel-controls">
                  <select
                    value={communityRoleFilter}
                    onChange={(event) => setCommunityRoleFilter(event.target.value)}
                  >
                    <option value="all">All Roles</option>
                    {Object.entries(ROLE_CONFIG).map(([roleKey, roleValue]) => (
                      <option key={roleKey} value={roleKey}>
                        {roleValue.title}
                      </option>
                    ))}
                  </select>
                  <input
                    type="search"
                    placeholder="Search by author or discussion..."
                    value={communityQuery}
                    onChange={(event) => setCommunityQuery(event.target.value)}
                  />
                  <button type="button" className="ghost-btn" onClick={clearCommunityFilters}>
                    Clear
                  </button>
                </div>
              </div>
              <div className="discussion-list">
                {visibleDiscussions.map((item) => (
                  <article key={item.id} className="discussion-item">
                    <h4>{item.author}</h4>
                    <small>{ROLE_CONFIG[item.role]?.title}</small>
                    <p>{item.text}</p>
                  </article>
                ))}
                {visibleDiscussions.length === 0 && (
                  <p className="empty">No discussions match this filter.</p>
                )}
              </div>
            </section>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
