# Kiro / Claude kit

A portable set of operating rules, playbooks and skills for running an orchestrator-style agent workflow autonomously. It was extracted from the ISC2 CC study-site build. Everything is Markdown plus one shell script and one optional YAML template.

## Install in AWS Kiro

1. Unzip `kiro-kit.zip` and open your target project.
2. Copy `kiro-kit/AGENTS.md` to the workspace root.
3. Copy `kiro-kit/steering/*.md` to `.kiro/steering/`.
4. Copy the folders in `kiro-kit/skills/` to `.kiro/skills/` (each folder keeps its `SKILL.md`).
5. Start a new session. Optionally copy `reference/` into `docs/` so the design and brief files travel with the repo. To stop permission prompts, follow `autonomy/README.md`.

## Install in Claude Code

1. Unzip `kiro-kit.zip` and open your target project.
2. Copy `kiro-kit/AGENTS.md` to the project root. If you prefer, name it `CLAUDE.md`, or create a `CLAUDE.md` containing `@AGENTS.md`.
3. Copy `kiro-kit/steering/*.md` to `docs/steering/` and add `@docs/steering/autonomy.md` (and the others you want) to `CLAUDE.md`.
4. Copy the folders in `kiro-kit/skills/` to `.claude/skills/`.
5. Start a new session and check that the skills are listed.

## What each file does

| File | Purpose |
| --- | --- |
| `AGENTS.md` | Always-on contract: role and routing, autonomy, publishing, communication, verification. |
| `steering/autonomy.md` | Run without asking permission. Defines the narrow cases where the agent must stop. |
| `steering/orchestration.md` | Playbook: setup, plan, one coder per feature, converge loop, open PR. |
| `steering/lessons.md` | Environment gotchas as symptom, cause, fix. |
| `steering/design-system.md` | UI decisions: bryl-minimal visuals plus Duolingo interaction. |
| `steering/content-integrity.md` | Rules for original, attributed, validated question content. |
| `skills/orchestrate-with-workflows/SKILL.md` | Reusable step-by-step orchestration procedure. |
| `skills/isc2-cc-study-site/SKILL.md` | How to build or extend the ISC2 CC study site. |
| `skills/bryl-duolingo-design/SKILL.md` | Procedure for applying the combined design system. |
| `reference/bryl-minimal-SKILL.md` | Upstream bryl-minimal design skill (MIT, attribution kept). |
| `reference/REDESIGN-ADDENDUM.md` | Redesign amendment used mid-run. |
| `reference/BRIEF-ADDENDUMS.md` | Brief and exam-day addenda from the original build. |
| `autonomy/` | Auto-allow setup: `permissions.yaml`, an `autonomous` custom agent, Claude Code settings, and install steps. You install these yourself. |
| `build-zip.sh` | Rebuilds `../kiro-kit.zip`. Safe to rerun. |
