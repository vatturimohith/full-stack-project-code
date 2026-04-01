const fs = require("fs/promises");
const path = require("path");
const { buildInitialDatabase } = require("./seed");

const DB_DIR = path.join(__dirname, "..", "data");
const DB_FILE = path.join(DB_DIR, "database.json");

let writeQueue = Promise.resolve();

async function ensureDb() {
  await fs.mkdir(DB_DIR, { recursive: true });
  try {
    await fs.access(DB_FILE);
  } catch {
    const initial = buildInitialDatabase();
    await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
  }
}

async function readDb() {
  await ensureDb();
  const raw = await fs.readFile(DB_FILE, "utf8");
  return JSON.parse(raw);
}

async function writeDb(db) {
  await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

async function updateDb(mutator) {
  const run = async () => {
    const db = await readDb();
    const result = await mutator(db);
    await writeDb(db);
    return result;
  };

  const currentTask = writeQueue.then(run, run);
  writeQueue = currentTask.catch(() => {});
  return currentTask;
}

module.exports = {
  DB_FILE,
  ensureDb,
  readDb,
  writeDb,
  updateDb
};
