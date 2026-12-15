import { spawnSync } from "node:child_process";
import { prepareTestEnvironment, backendDirectory } from "./test-env.js";

try {
  prepareTestEnvironment();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const jestPath = `${backendDirectory}/node_modules/jest/bin/jest.js`;
const result = spawnSync(
  process.execPath,
  ["--experimental-vm-modules", jestPath, ...process.argv.slice(2)],
  { cwd: backendDirectory, stdio: "inherit", env: process.env },
);

process.exit(result.status ?? 1);
