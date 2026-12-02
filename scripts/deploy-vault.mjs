import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = resolve(process.env.COPILOT_VAULT_PLUGIN_DIR ?? join(root, "../../.obsidian/plugins/copilot"));
const backup = join(homedir(), ".copilot-custom-backup", new Date().toISOString().replace(/[:.]/g, "-"));
const files = ["main.js", "manifest.json", "styles.css"];

mkdirSync(target, { recursive: true });
mkdirSync(backup, { recursive: true });
for (const f of files) if (existsSync(join(target, f))) copyFileSync(join(target, f), join(backup, f));
for (const f of files) copyFileSync(join(root, f), join(target, f));
console.log(`deployed to ${target}\nbackup in ${backup}`);
