import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
export const backendDirectory = path.resolve(scriptDirectory, "../..");
const testEnvPath = path.join(backendDirectory, ".env.test");

export const loadTestEnv = () => {
  if (fs.existsSync(testEnvPath)) {
    const result = dotenv.config({ path: testEnvPath, quiet: true });
    if (result.error) throw result.error;
  }
};

export const assertSafeTestEnvironment = () => {
  if (process.env.NODE_ENV !== "test") {
    throw new Error("Testing bloqueado: NODE_ENV debe ser 'test'.");
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("Testing bloqueado: DATABASE_URL no está configurada en backend/.env.test.");
  }

  let target;
  let databasePassword;
  try {
    target = new URL(databaseUrl);
    databasePassword = decodeURIComponent(target.password);
  } catch {
    throw new Error("Testing bloqueado: DATABASE_URL no es una URL válida.");
  }

  const localRun = process.env.CI !== "true";
  const expectedDatabase = localRun ? "showroom_test" : "showroom_ci";
  const expectedUser = localRun ? "showroom_test_user" : "ci_user";
  const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);

  if (
    !["postgres:", "postgresql:"].includes(target.protocol) ||
    target.pathname.slice(1) !== expectedDatabase ||
    target.username !== expectedUser ||
    !localHosts.has(target.hostname) ||
    target.port !== "5432"
  ) {
    throw new Error(
      `Testing bloqueado: el destino debe ser ${expectedUser}@localhost/${expectedDatabase}.`,
    );
  }

  if (!databasePassword || databasePassword === "PEGAR_PASSWORD_AQUI") {
    throw new Error(
      "Testing bloqueado: introduce la contraseña del rol de testing en backend/.env.test.",
    );
  }

  if (process.env.CLOUDINARY_URL) {
    throw new Error("Testing bloqueado: CLOUDINARY_URL debe estar ausente.");
  }

  const expectedCloudinaryValue = localRun ? "test-placeholder" : "ci-placeholder";
  for (const key of [
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
  ]) {
    if (process.env[key] !== expectedCloudinaryValue) {
      throw new Error(
        `Testing bloqueado: ${key} debe usar el marcador ficticio '${expectedCloudinaryValue}'.`,
      );
    }
  }

  for (const key of ["JWT_SECRET", "TEST_ADMIN_PASSWORD", "SEED_ADMIN_PASSWORD"]) {
    if (!process.env[key]) {
      throw new Error(`Testing bloqueado: falta ${key}.`);
    }
  }
};

export const prepareTestEnvironment = () => {
  loadTestEnv();
  assertSafeTestEnvironment();
};
