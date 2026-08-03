import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import http from "node:http";
import net from "node:net";
import { networkInterfaces } from "node:os";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const frontendDir = join(rootDir, "frontend");
const backendDir = join(rootDir, "backend");
const expoCli = join(frontendDir, "node_modules", "expo", "bin", "cli");
const checkOnly = process.argv.includes("--check");
const children = new Set();
let stopping = false;

function fail(message) {
  throw new Error(message);
}

function isPrivateIpv4(address) {
  if (/^10\./.test(address) || /^192\.168\./.test(address)) return true;
  const match = address.match(/^172\.(\d+)\./);
  return Boolean(match && Number(match[1]) >= 16 && Number(match[1]) <= 31);
}

function detectLanIp() {
  const override = process.env.WERUH_LAN_IP?.trim();
  if (override) {
    if (!net.isIPv4(override)) fail(`WERUH_LAN_IP bukan alamat IPv4 yang valid: ${override}`);
    return override;
  }

  const virtualAdapter = /virtual|vethernet|docker|wsl|hyper-v|vmware|virtualbox|tailscale|loopback/i;
  const preferredAdapter = /wi-?fi|wireless|wlan|ethernet|^en\d|^eth\d/i;
  const candidates = [];

  for (const [name, addresses] of Object.entries(networkInterfaces())) {
    for (const entry of addresses ?? []) {
      const family = typeof entry.family === "string" ? entry.family : entry.family === 4 ? "IPv4" : "IPv6";
      if (family !== "IPv4" || entry.internal || !isPrivateIpv4(entry.address)) continue;
      let score = 0;
      if (preferredAdapter.test(name)) score += 100;
      if (/^192\.168\./.test(entry.address)) score += 30;
      if (/^10\./.test(entry.address)) score += 20;
      if (virtualAdapter.test(name)) score -= 200;
      candidates.push({ address: entry.address, name, score });
    }
  }

  candidates.sort((left, right) => right.score - left.score);
  if (!candidates.length) {
    fail("Alamat LAN tidak ditemukan. Sambungkan komputer ke Wi-Fi, atau set WERUH_LAN_IP secara manual.");
  }
  return candidates[0].address;
}

function findPython() {
  const candidates = process.env.PYTHON
    ? [process.env.PYTHON]
    : process.platform === "win32"
      ? ["python", "py"]
      : ["python3", "python"];

  for (const command of candidates) {
    const args = command === "py" ? ["-3", "--version"] : ["--version"];
    const result = spawnSync(command, args, { stdio: "ignore" });
    if (!result.error && result.status === 0) return { command, prefix: command === "py" ? ["-3"] : [] };
  }
  fail("Python 3 tidak ditemukan. Instal Python 3.11+ dan pastikan tersedia di PATH.");
}

function runPython(python, args, options = {}) {
  return spawnSync(python.command, [...python.prefix, ...args], {
    cwd: backendDir,
    env: options.env ?? process.env,
    stdio: options.stdio ?? "inherit",
  });
}

function assertPythonDependencies(python) {
  const result = runPython(
    python,
    ["-c", "import alembic, fastapi, sqlalchemy, uvicorn"],
    { stdio: "ignore" },
  );
  if (result.error || result.status !== 0) {
    fail("Dependensi backend belum terpasang. Jalankan sekali: cd frontend; npm run backend:install; cd ..");
  }
}

function assertPortAvailable(port) {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", (error) => reject(new Error(`Port ${port} tidak tersedia: ${error.message}`)));
    server.listen(port, "0.0.0.0", () => server.close(resolve));
  });
}

function runSetupStep(python, label, args, env) {
  console.log(`\n[setup] ${label}`);
  const result = runPython(python, args, { env });
  if (result.error || result.status !== 0) fail(`${label} gagal.`);
}

function waitForBackend(timeoutMs = 20_000) {
  const startedAt = Date.now();
  return new Promise((resolve, reject) => {
    const probe = () => {
      const request = http.get("http://127.0.0.1:8000/health", (response) => {
        response.resume();
        if (response.statusCode && response.statusCode < 500) return resolve();
        retry();
      });
      request.setTimeout(1_000, () => request.destroy());
      request.on("error", retry);
    };
    const retry = () => {
      if (Date.now() - startedAt >= timeoutMs) return reject(new Error("Backend tidak siap dalam 20 detik."));
      setTimeout(probe, 500);
    };
    probe();
  });
}

function watch(child, label) {
  children.add(child);
  child.once("exit", (code, signal) => {
    children.delete(child);
    if (!stopping) {
      console.error(`\n${label} berhenti tidak terduga (${signal ?? `kode ${code ?? 1}`}).`);
      shutdown(code ?? 1);
    }
  });
}

function shutdown(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  console.log("\nMenghentikan frontend dan backend...");
  for (const child of children) {
    if (child.exitCode === null && !child.killed) child.kill("SIGTERM");
  }
  const timer = setTimeout(() => {
    for (const child of children) {
      if (child.exitCode === null && !child.killed) child.kill("SIGKILL");
    }
    process.exit(exitCode);
  }, 1_500);
  timer.unref();
  process.exitCode = exitCode;
}

async function main() {
  if (!existsSync(frontendDir) || !existsSync(backendDir)) fail("Folder frontend/ atau backend/ tidak ditemukan.");
  if (!existsSync(expoCli)) fail("Dependensi frontend belum terpasang. Jalankan sekali: cd frontend; npm install; cd ..");

  const python = findPython();
  assertPythonDependencies(python);
  const lanIp = detectLanIp();
  const apiUrl = `http://${lanIp}:8000`;

  await assertPortAvailable(8000);

  console.log("WERUH iPhone development");
  console.log(`- LAN IP: ${lanIp}`);
  console.log(`- API:    ${apiUrl}`);
  console.log("- Mode:   API + deterministic local routing");

  if (checkOnly) {
    console.log("\nPemeriksaan berhasil. Jalankan `npm run dev` untuk memulai WERUH.");
    return;
  }

  const backendEnv = {
    ...process.env,
    WERUH_PUBLIC_BASE_URL: apiUrl,
  };
  runSetupStep(python, "Menjalankan migrasi database", ["-m", "alembic", "upgrade", "head"], backendEnv);
  runSetupStep(python, "Memastikan data demo tersedia", ["-m", "app.cli", "seed"], backendEnv);

  console.log("\n[start] FastAPI");
  const backend = spawn(
    python.command,
    [...python.prefix, "-m", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"],
    { cwd: backendDir, env: backendEnv, stdio: "inherit" },
  );
  watch(backend, "Backend");
  await waitForBackend();

  console.log("\n[start] Expo LAN");
  console.log("Buka Expo Go di iPhone lalu pindai QR code di bawah.");
  console.log(`Tes koneksi API dari iPhone: ${apiUrl}/health`);
  console.log("Tekan Ctrl+C untuk menghentikan keduanya.\n");

  const frontend = spawn(
    process.execPath,
    [expoCli, "start", "--clear", "--lan"],
    {
      cwd: frontendDir,
      env: {
        ...process.env,
        EXPO_PUBLIC_DATA_SOURCE: "api",
        EXPO_PUBLIC_API_BASE_URL: apiUrl,
        EXPO_PUBLIC_ROUTING_PROVIDER: "mock",
        EXPO_PUBLIC_DEMO_MODE: "true",
        REACT_NATIVE_PACKAGER_HOSTNAME: lanIp,
      },
      stdio: "inherit",
    },
  );
  watch(frontend, "Frontend");
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
process.on("uncaughtException", (error) => {
  console.error(`\nGagal memulai WERUH: ${error.message}`);
  shutdown(1);
});
process.on("unhandledRejection", (error) => {
  console.error(`\nGagal memulai WERUH: ${error instanceof Error ? error.message : String(error)}`);
  shutdown(1);
});

await main();
