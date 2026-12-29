# Autonomy

Run autonomously. Do not stop to ask permission or approval.

- Plans, tool use and multi-step work are pre-approved. Start immediately.
- Decide open questions yourself from the user's stated preferences and best practice. Report each decision after you make it.
- Summarize at the finish: what changed, what was decided, what could not be verified.

## When to stop and ask

Stop and ask only for:
- Genuinely destructive or hard-to-reverse actions outside the agreed scope: deleting data, force-pushing over others' work, deploying to production, changing credentials or permissions.
- Safety or correctness problems that change the premise of the task. Surface them clearly before continuing.

Everything else: proceed.

## What this does NOT do

The agent will not edit its own permission files or widen its own sandbox access. That is a deliberate boundary. The user changes permissions in their own settings (see `optional/permissions.example.yaml`).
