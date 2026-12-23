// Prints every role's CV to public/cv/*.pdf with a headless Chromium browser (Edge or Chrome),
// then copies the default role's CV to public/resume.pdf so the old /resume.pdf link keeps working.
// Usage: npm run cv:pdf   (builds the site first). Set CHROME_PATH if your browser is somewhere unusual.
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { default: defaultRole, files } = JSON.parse(readFileSync(path.join(root, "src", "data", "cv-files.json"), "utf8"));
const outDir = path.join(root, "public", "cv");
const port = Number(process.env.CV_PORT || 4179);
const base = `http://127.0.0.1:${port}`;

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.");
  return found;
}

async function waitForServer(url, ms = 20000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // server not up yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`The preview server did not start at ${url}. Run "npm run build" first.`);
}

const browser = findBrowser();
mkdirSync(outDir, { recursive: true });
// A throwaway profile, so a browser window you already have open is never reused or touched.
const profile = mkdtempSync(path.join(os.tmpdir(), "cv-pdf-"));
const vite = path.join(root, "node_modules", "vite", "bin", "vite.js");
const server = spawn(process.execPath, [vite, "preview", "--port", String(port), "--strictPort", "--host", "127.0.0.1"], {
  cwd: root,
  stdio: "ignore",
});

try {
  await waitForServer(`${base}/`);
  for (const [role, file] of Object.entries(files)) {
    const out = path.join(outDir, file);
    rmSync(out, { force: true });
    const result = spawnSync(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        `--user-data-dir=${profile}`,
        "--no-pdf-header-footer",
        "--print-to-pdf-no-header",
        `--print-to-pdf=${out}`,
        "--virtual-time-budget=10000",
        `${base}/cv/${role}`,
      ],
      { encoding: "utf8", timeout: 90000 },
    );
    if (!existsSync(out)) throw new Error(`Printing the ${role} CV failed: ${result.stderr || result.error || "no file written"}`);
    console.log(`${file}  ${Math.round(statSync(out).size / 1024)} KB`);
  }
  copyFileSync(path.join(outDir, files[defaultRole]), path.join(root, "public", "resume.pdf"));
  console.log(`resume.pdf is now a copy of ${files[defaultRole]}`);
} finally {
  server.kill();
  rmSync(profile, { recursive: true, force: true });
}
