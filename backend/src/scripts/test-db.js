import { spawnSync } from "node:child_process";
import path from "node:path";
import { prepareTestEnvironment, backendDirectory } from "./test-env.js";

const action = process.argv[2];
if (!["migrate", "seed"].includes(action)) {
  console.error("Uso: npm run test:migrate | npm run test:seed");
  process.exit(2);
}

try {
  prepareTestEnvironment();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const commandArgs = action === "migrate"
  ? [path.join(backendDirectory, "node_modules/node-pg-migrate/bin/node-pg-migrate.js"), "up"]
  : [path.join(backendDirectory, "src/seeds/seed.js")];
const result = spawnSync(process.execPath, commandArgs, {
  cwd: backendDirectory,
  stdio: "inherit",
  env: process.env,
});

process.exit(result.status ?? 1);
