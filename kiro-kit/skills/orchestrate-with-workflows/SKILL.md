---
name: orchestrate-with-workflows
description: Run a multi-step build as an orchestrator with planner, coder, fixer and reviewer steps. Use when asked to "orchestrate", "plan and build", "assign agents", "run a workflow", "use sub-agents", or when a task is ambiguous, multi-file or architectural.
---

# Orchestrate with workflows

Full background: `steering/orchestration.md`. Rules: `AGENTS.md`, `steering/autonomy.md`.

## Procedure

1. **Route.** Small obvious edit: one coder step. Anything else, or unsure: planner first.
2. **Setup step.** Create branch, bootstrap tooling and `tools/check.sh`. Effort: low.
3. **Plan step.** Planner writes `findings.md` and `plan.md`, resolves open decisions itself, and splits work into FEAT files. Effort: medium or high.
4. **Coder steps.** One per FEAT, in order. Each verifies and commits.
5. **Prompt each step** with: verbatim user request, context, constraints, proof of done (commands and commit message).
6. **Converge loop.** Fixer, then semantic reviewer. Max 2 iterations. Stop on verdict APPROVED.
7. **Amendments.** If the user changes direction mid-run: write an addendum file in the repo, `send_message` to the running step, then check `git status` and `git log`. If it was missed, commit it, copy it to the task dir with a README pointing to it, and re-send to the next step.
8. **Inspect.** Use `inspect_workflow` to read outputs. Verify diffs yourself.
9. **Open-PR step.** Push the feature branch, open the PR through `gh api`, merge (squash) only when the reviewer approved and `tools/check.sh` exits 0. Share the link.
10. **Finish.** Summarize changes, decisions made, and anything unverified with a manual checklist.
