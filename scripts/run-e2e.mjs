import { spawn } from "node:child_process";
import { join } from "node:path";

const ROOT = process.cwd();
const PLAYWRIGHT_CLI = join(
  ROOT,
  "node_modules",
  "@playwright",
  "test",
  "cli.js",
);
const SERVER_SCRIPT = join(ROOT, "scripts", "static-server.mjs");

function runPlaywright(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [PLAYWRIGHT_CLI, "test", ...args], {
      cwd: ROOT,
      stdio: "inherit",
    });

    child.on("error", reject);
    child.on("exit", (code) => resolve(code ?? 1));
  });
}

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch("http://127.0.0.1:4173");
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error("Static test server did not start.");
}

const server = spawn(process.execPath, [SERVER_SCRIPT], {
  cwd: ROOT,
  stdio: "ignore",
});

try {
  await waitForServer();

  const chromiumExitCode = await runPlaywright([
    "--project=chromium-desktop",
    "--project=chromium-mobile",
    "--workers=2",
  ]);
  if (chromiumExitCode !== 0) process.exitCode = chromiumExitCode;
} finally {
  server.kill();
}
