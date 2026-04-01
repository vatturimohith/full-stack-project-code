const PORT = Number(process.env.BACKEND_PORT || process.env.PORT || 4000);
const SESSION_TTL_MS = Number(process.env.SESSION_TTL_MS || 1000 * 60 * 60 * 24 * 7);
const CLIENT_ORIGIN =
  process.env.CLIENT_ORIGIN || "http://localhost:5173,http://localhost:5174";
const ALLOWED_ORIGINS = CLIENT_ORIGIN.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

module.exports = {
  PORT,
  SESSION_TTL_MS,
  ALLOWED_ORIGINS
};
