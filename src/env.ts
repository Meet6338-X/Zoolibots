import { existsSync } from "node:fs";
import { join } from "node:path";
import { PROJECT_ROOT } from "./paths.ts";

const ENV_PATH = join(PROJECT_ROOT, ".env");

/** Load the project-root .env file when present. */
export function loadEnv(): void {
  if (!existsSync(ENV_PATH)) return;
  try {
    process.loadEnvFile(ENV_PATH);
  } catch {
    // A malformed .env should not prevent the server from booting.
  }
}
