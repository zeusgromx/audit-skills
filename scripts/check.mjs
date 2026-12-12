// Checks that every plugin in the marketplace resolves: the repo exists, the path has a plugin.json,
// and its name matches the marketplace entry. Runs in CI on every push and daily.
import fs from 'node:fs';

const m = JSON.parse(fs.readFileSync(new URL('../.claude-plugin/marketplace.json', import.meta.url), 'utf8'));
let failed = 0;
for (const p of m.plugins) {
  const { url, path, ref = 'HEAD' } = p.source;
  const repo = /github\.com\/([^/]+\/[^/.]+)/.exec(url)?.[1];
  const raw = `https://raw.githubusercontent.com/${repo}/${ref}/${path}/.claude-plugin/plugin.json`;
  try {
    const res = await fetch(raw);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${raw}`);
    const manifest = await res.json();
    if (manifest.name !== p.name) throw new Error(`name mismatch: marketplace "${p.name}", plugin.json "${manifest.name}"`);
    const skill = await fetch(`https://raw.githubusercontent.com/${repo}/${ref}/${path}/skills/${p.name}/SKILL.md`);
    if (!skill.ok) throw new Error(`no skills/${p.name}/SKILL.md`);
    console.log(`ok   ${p.name.padEnd(18)} ${manifest.version}  ${repo}/${path}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${p.name.padEnd(18)} ${e.message}`);
  }
}
process.exitCode = failed ? 1 : 0;
