import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";

const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

const STARTUP_TIMEOUT_MS = 30_000;
const POLL_INTERVAL_MS = 250;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, serverProcess) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) {
      throw new Error(
        `O servidor Next.js encerrou antes de ficar pronto (código ${serverProcess.exitCode}).`,
      );
    }

    try {
      await fetch(url, { signal: AbortSignal.timeout(POLL_INTERVAL_MS * 4) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
    }
  }

  throw new Error(
    `O servidor Next.js não respondeu em ${STARTUP_TIMEOUT_MS / 1000}s.`,
  );
}

function stopServer(serverProcess) {
  if (serverProcess.exitCode !== null) return Promise.resolve();

  return new Promise((resolve) => {
    serverProcess.once("exit", resolve);
    // Encerra o grupo de processos inteiro, incluindo filhos do `next start`.
    process.kill(-serverProcess.pid, "SIGTERM");
  });
}

export default async function setup(project) {
  const port = await getFreePort();
  const baseUrl = `http://localhost:${port}`;

  const serverProcess = spawn(
    process.execPath,
    [nextBin, "start", "--port", String(port)],
    {
      detached: true,
      stdio: ["ignore", "ignore", "inherit"],
    },
  );

  try {
    await waitForServer(baseUrl, serverProcess);
  } catch (error) {
    await stopServer(serverProcess);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stopServer(serverProcess);
}
