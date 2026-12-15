import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";

const PROJECT_ROOT = resolve(import.meta.dir, "..");
const REMOTE_URL = "postgres://zoolibots:secret@db.example.com:5432/zoolibots";

async function runSetup(args: string[], env: Record<string, string>) {
  const proc = Bun.spawn([process.execPath, "src/db/setup.ts", ...args], {
    cwd: PROJECT_ROOT,
    env: { ...process.env, ...env },
    stdout: "pipe",
    stderr: "pipe",
  });
  const [stdout, stderr, exitCode] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
    proc.exited,
  ]);
  return { stdout, stderr, exitCode };
}

describe("db:setup dev seed", () => {
  test("refuses to seed a non-local database when NODE_ENV is development", async () => {
    const { stdout, stderr, exitCode } = await runSetup([], {
      DATABASE_URL: REMOTE_URL,
      NODE_ENV: "development",
    });
    expect(exitCode).not.toBe(0);
    expect(stderr).toContain('dev seed refused');
    expect(stderr).toContain("db.example.com");
    expect(stdout).not.toContain("API key");
  });

  test("refuses to seed a non-local database when --dev-seed is passed", async () => {
    const { stdout, stderr, exitCode } = await runSetup(["--dev-seed"], {
      DATABASE_URL: REMOTE_URL,
      NODE_ENV: "production",
    });
    expect(exitCode).not.toBe(0);
    expect(stderr).toContain('dev seed refused');
    expect(stdout).not.toContain("API key");
  });
});
