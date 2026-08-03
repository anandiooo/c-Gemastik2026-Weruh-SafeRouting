import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const sourceRoots = [join(root, "src", "app"), join(root, "src", "components")];
const files = sourceRoots.flatMap(walk).filter((file) => /\.(ts|tsx)$/.test(file));
const failures = [];

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const name = relative(root, file);
  if (/#[0-9a-f]{3,8}\b/i.test(text)) failures.push(`${name}: warna mentah berada di luar token`);
  if (/onPress=\{\(\)\s*=>\s*\{?\s*\}?\}/.test(text)) failures.push(`${name}: kontrol tanpa aksi`);
  if (/console\.log|@ts-ignore|eslint-disable/.test(text)) failures.push(`${name}: pola pelolosan mutu ditemukan`);
  if (/fontSize:\s*(?:9|10|11|13|15)\b/.test(text)) failures.push(`${name}: ukuran teks nonstandar ditemukan`);
  if (/fontWeight:\s*["'](?:800|900)["']/.test(text)) failures.push(`${name}: bobot teks di luar regular/semibold/bold`);
  if (/\b(?:minHeight|minWidth|width|height):\s*44\b/.test(text) && !name.includes("MapSurface.native")) failures.push(`${name}: deklarasi target 44 dp ditemukan`);
}

const tokens = readFileSync(join(root, "src", "theme", "tokens.ts"), "utf8");
for (const group of ["typography", "border", "elevation", "motion", "iconSize", "touchTarget", "zIndex"]) {
  if (!tokens.includes(`export const ${group}`)) failures.push(`tokens: grup ${group} belum tersedia`);
}
for (const semantic of ["actionPrimary", "brandLogo", "riskLow", "riskCaution", "riskHigh", "routeSelected", "routeUnselected", "currentLocation"]) {
  if (!tokens.includes(`${semantic}:`)) failures.push(`tokens: peran ${semantic} belum tersedia`);
}

const ui = readFileSync(join(root, "src", "components", "UI.tsx"), "utf8");
if (!/verified:\s*\{[^}]*colors\.infoSoft/s.test(ui)) failures.push("UI: status Terverifikasi belum memakai semantik informasi biru");
if (!ui.includes("touchTarget.minimum")) failures.push("UI: target minimum belum memakai token 48 dp");

const tabs = readFileSync(join(root, "src", "app", "(tabs)", "_layout.tsx"), "utf8");
for (const label of ["Peta", "Lapor", "Peringatan", "Profil"]) if (!tabs.includes(`title: \"${label}\"`)) failures.push(`navigasi: tab ${label} tidak ditemukan`);
if (!tabs.includes("tabBarBadge")) failures.push("navigasi: badge belum-dibaca tidak ditemukan");

const reportFiles = [
  join(root, "src", "app", "(tabs)", "report.tsx"),
  join(root, "src", "app", "report", "step-two.tsx"),
  join(root, "src", "app", "report", "preview.tsx"),
].map((file) => readFileSync(file, "utf8")).join("\n");
for (const stage of ["Langkah 1 dari 3", "Langkah 2 dari 3", "Langkah 3 dari 3"]) if (!reportFiles.includes(stage)) failures.push(`laporan: ${stage} tidak ditemukan`);

const palette = Object.fromEntries([...tokens.matchAll(/^\s*([a-zA-Z][a-zA-Z0-9]*):\s*"(#[0-9A-Fa-f]{6})"/gm)].map((match) => [match[1], match[2]]));
const contrastPairs = [
  ["actionPrimary", "textInverse", 4.5],
  ["textPrimary", "surface", 4.5],
  ["textSecondary", "surface", 4.5],
  ["infoStrong", "infoSoft", 4.5],
  ["success", "successSoft", 4.5],
  ["warningStrong", "warningSoft", 4.5],
  ["danger", "dangerSoft", 4.5],
  ["focus", "surface", 3],
  ["borderStrong", "surface", 3],
];
for (const [foreground, background, minimum] of contrastPairs) {
  const ratio = contrast(palette[foreground], palette[background]);
  if (ratio < minimum) failures.push(`kontras: ${foreground}/${background} ${ratio.toFixed(2)}:1 < ${minimum}:1`);
  else console.log(`PASS kontras ${foreground}/${background}: ${ratio.toFixed(2)}:1`);
}

if (failures.length) {
  console.error("\nDesign audit gagal:\n- " + failures.join("\n- "));
  process.exit(1);
}
console.log(`\nDesign audit lulus untuk ${files.length} berkas UI.`);

function walk(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function contrast(first, second) {
  if (!first || !second) return 0;
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function luminance(hex) {
  const values = [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255).map((value) => value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
}
