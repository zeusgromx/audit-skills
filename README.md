# 🧰 audit-skills

**Four audit skills for AI coding agents, installed with one command. Each one finds problems in your code,
fixes them with your approval, verifies the fix and writes a report.**

```
/plugin marketplace add zeusgromx/audit-skills
```

| Skill | What it audits | Proof on its demo | Install |
|---|---|---|---|
| 🛡️ [security-25](https://github.com/zeusgromx/security-25) | 25 security checks: SQLi, XSS, IDOR, leaked keys, CORS, headers, cookies, rate limits, uploads, payments | 18 planted holes in an Express demo: **20 fixes, 13 passing security tests** | `/plugin install security-25@audit-skills` |
| ⚡ [web-vitals-audit](https://github.com/zeusgromx/web-vitals-audit) | Core Web Vitals: LCP, CLS, INP (14 checks) | Lighthouse performance **71 → 99**, LCP 29.8 s → 2.0 s | `/plugin install web-vitals-audit@audit-skills` |
| ♿ [a11y-audit](https://github.com/zeusgromx/a11y-audit) | Accessibility, WCAG 2.2 AA (15 checks + a manual checklist) | Lighthouse accessibility **32 → 100** | `/plugin install a11y-audit@audit-skills` |
| 🇹🇷 [kvkk-denetim](https://github.com/zeusgromx/kvkk-audit) | Privacy compliance for Turkey's KVKK (in Turkish) | 15 automated checks, cookie consent to cross-border transfers | `/plugin install kvkk-denetim@audit-skills` |

Then ask your agent, for example:

- "Run a security audit on this project and fix what you find."
- "Why is my site slow? Fix the Core Web Vitals."
- "Make this site accessible (WCAG 2.2 AA)."

Or run them all before a launch: **"Run the security, performance and accessibility audits and give me one report."**

## How they work

Each skill follows the same loop:

1. **Recon:** stack, key pages, how the project is built.
2. **Measure:** Lighthouse, axe or the project's own tests when available. The agent asks before installing anything.
3. **Scan:** a zero-dependency Node scanner lists findings with file:line. The agent checks each one in
   context and drops false positives.
4. **Plan, then fix:** anything visual, behavioural or third-party needs your approval first.
5. **Verify and report:** re-scan, re-measure, and say honestly what still needs a human.

The scanners also run on their own, in CI for example. They exit with code `2` on high-severity findings:

```bash
node a11y-audit/plugins/a11y-audit/skills/a11y-audit/scripts/scan.mjs ./site --short
```

## Demos

| web-vitals-audit | a11y-audit |
|---|---|
| ![web-vitals-audit demo](https://raw.githubusercontent.com/zeusgromx/web-vitals-audit/main/assets/demo.gif) | ![a11y-audit demo](https://raw.githubusercontent.com/zeusgromx/a11y-audit/main/assets/demo.gif) |

## About this repo

This repo is only a catalogue. Each skill lives in its own repository and is installed from there
(`git-subdir` sources), so fixes reach you as soon as they land. Issues and stars are best placed on
the individual repos. CI checks daily that every entry still resolves.

Other agents (Codex, Cursor, Gemini CLI): copy a skill's `SKILL.md` and `scripts/` folder from its repo into
your agent's skills directory.

## Roadmap

- `privacy-audit`: GDPR / CCPA, the global counterpart of kvkk-denetim.
- `seo-audit` and `i18n-audit`.

Suggestions are welcome as [issues](https://github.com/zeusgromx/audit-skills/issues).

## License

[MIT](LICENSE). Each skill is MIT-licensed in its own repo.
