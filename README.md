# openbot-team-starter

Language: **English** · [ไทย](README.th.md)

A starter pack of Agent Skills for setting up a team of AI agents in [OpenBot](https://github.com/nightly-labs/openbot). Your lead agent installs its skills, checks the app and the machine, scopes the project with you, and proposes the team setup itself. You approve every step.

> Status: the guidance here was designed from one lead agent's test results in OpenBot Desktop 0.81.3 on macOS. The full nine-step flow has not been run end to end in the app yet. OpenBot ships new versions often, so trust the "check the app" step on your own machine over anything written here.

## What you get

- **The lead agent does the setup.** It creates channels, arranges folders, assigns roles and registers the team's skills. It shows the plan first and waits for your confirmation.
- **Scope before team.** The lead drafts the scope and a table of measurable done-criteria, and asks you at most five questions.
- **A check for app changes.** It compares the tools that actually exist against a baseline and tells you which commands are affected.
- **Working rules for the team.** Small work orders, a reviewer from a different vendor, a separate tester, quota thresholds, and handoff reports that must say what was not checked.
- **Ready-made commands C0–C18** and two complete example team kits (a mock hospital system and a document-scanning app).
- **A 12-chapter OpenBot guide** with labels showing which points were tested, which come from documentation, and which are design guidance.

## Quick start

There are two ways. Pick one.

**A. Give your agent the repository link** (the agent must be able to clone from GitHub). Send this in the private chat of the agent that will lead the team:

```
Read AGENTS.md in this repository and follow it step by step: <this repository's URL>
Project name: <name>. Project folder: <path>. Project documents: <path, or "none">.
Run nothing from the repository. After each step, give me a short report, then stop and wait for me to type: confirm
```

The agent reads [`AGENTS.md`](AGENTS.md) (Thai: [`AGENTS.th.md`](AGENTS.th.md)). Read it yourself before you send the message.

**B. Attach the zip yourself**

1. Download [`dist/openbot-lead-pack.zip`](dist/openbot-lead-pack.zip) and compare its sha256 with [`dist/SHA256SUMS`](dist/SHA256SUMS).
2. Read `START_HERE.en.md` and the `skills/` folder inside the zip first. Skills are instructions your agent will follow. Do not install what you have not read.
3. Attach the zip in the private chat of the agent that will lead the team, and send the start message from `START_HERE.en.md`.
4. The lead agent walks through nine steps and stops for your confirmation after each one.

| Step | What happens |
|---|---|
| 1 | Check the pack: compare sha256, report executable files |
| 2 | Install the lead agent's skills |
| 3 | Check whether the app has changed |
| 4 | First machine check, with the list of things only you can do |
| 5 | Scope the work and set criteria |
| 6 | Build this project's team kit and propose the team layout |
| 7 | Re-check the app and machine before forming the team |
| 8 | Set up through six gates, recording everything created |
| 9 | Run one real cycle with a trial work order |

## Languages

The README, the agent guide and the start message are in English and Thai. The skills, the 12-chapter guide, the command pack and the example kits are in Thai only. Agents read them as they are and report to you in your language. The command texts you paste to agents (C0–C18) are Thai, and the kits use the Thai confirmation word `ยืนยัน`.

## Use with other tools

The main skill follows the Agent Skills format, so other tools can use it to build a team kit or answer questions about OpenBot.

- Claude app: upload [`dist/openbot-team-setup.skill`](dist/openbot-team-setup.skill) on the Skills page.
- Claude Code: copy `skills/openbot-team-setup/` to `~/.claude/skills/`.
- Codex and tools that read `.agents/skills`: copy it to `~/.agents/skills/`.

These locations can change. If your agent does not see the skill, check that tool's documentation.

## What is in this repository

| Path | What it is |
|---|---|
| `AGENTS.md`, `AGENTS.th.md` | Instructions for an AI agent that was given this repository's link |
| `skills/openbot-team-setup/` | Main skill: `SKILL.md`, guide, field notes, command pack, example kits, and the source of the lead pack (`assets/lead-pack/`) |
| `skills/openbot-plan-limits/` | Optional skill that reads quota from the Plan limits rings in the OpenBot window. Needs Computer Use. |
| `dist/` | Built files with their sha256 |

Rebuild the zip from source:

```
python3 skills/openbot-team-setup/scripts/build_lead_pack.py dist skills/openbot-plan-limits
```

## Things you still do by hand in the app

Found in 0.81.3: bind the project folder to a channel, nest folders in the sidebar, set the Ask first permission level, turn Full access or Computer Use back on, and choose which MCP servers the team may use.

## Good to know

- OpenBot is licensed under PolyForm Noncommercial 1.0.0. Commercial use needs a licence from its developer. This repository does not change that.
- Agents in OpenBot often run with full access. Do not bind a folder that holds real data or secrets.
- The example kits use made-up data only. There is no patient data or personal data.
- The outside sources the guide cites on work management, quota and handoff have not all been re-checked page by page. Check the original before you quote a number.
- This repository is not from the OpenBot developer and comes with no warranty.

## Reporting problems

Open an issue with your OpenBot version, your operating system, and the parts of `setup/capabilities.md` that differ from the baseline. Never attach keys, tokens or real data.

## Licence

[MIT](LICENSE)
