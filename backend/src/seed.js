const {
  DEFAULT_USERS,
  DEFAULT_RESOURCES,
  DEFAULT_SECTORS,
  DEFAULT_INITIATIVES,
  DEFAULT_DISCUSSIONS
} = require("./constants");
const { createId, hashPassword } = require("./auth");

function nowIso() {
  return new Date().toISOString();
}

function buildInitialDatabase() {
  const timestamp = nowIso();

  return {
    users: DEFAULT_USERS.map((user) => ({
      id: createId("u"),
      name: user.name,
      username: user.username.toLowerCase(),
      passwordHash: hashPassword(user.password),
      role: user.role,
      createdAt: timestamp
    })),
    sessions: [],
    resources: DEFAULT_RESOURCES.map((item) => ({
      id: createId("res"),
      title: item.title,
      type: item.type,
      audience: item.audience,
      provider: item.provider,
      content: item.content,
      createdByUserId: null,
      createdByRole: "system",
      createdAt: timestamp,
      updatedAt: timestamp
    })),
    sectors: DEFAULT_SECTORS.map((item) => ({
      id: createId("sec"),
      sector: item.sector,
      opportunity: item.opportunity,
      impact: item.impact,
      createdAt: timestamp
    })),
    initiatives: DEFAULT_INITIATIVES.map((item) => ({
      id: createId("init"),
      title: item.title,
      owner: item.owner,
      status: item.status,
      goal: item.goal,
      participantUserIds: [],
      createdAt: timestamp,
      updatedAt: timestamp
    })),
    discussions: DEFAULT_DISCUSSIONS.map((item) => ({
      id: createId("disc"),
      authorId: null,
      authorName: item.authorName,
      role: item.role,
      text: item.text,
      createdAt: timestamp
    })),
    reports: []
  };
}

module.exports = { buildInitialDatabase };
