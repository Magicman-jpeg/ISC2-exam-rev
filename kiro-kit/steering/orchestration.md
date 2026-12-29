# Orchestration playbook

The pattern that worked, step by step.

## Pipeline

1. **Setup step.** Create the feature branch and bootstrap the project (tooling, folders, check script).
2. **Plan step.** Produce `findings.md` and `plan.md`. The planner resolves open decisions itself and records them.
3. **One coder step per FEAT.** Each feature file is implemented, verified and committed by its own step.
4. **Converge loop.** Run a fixer, then a semantic reviewer. Maximum 2 iterations. Stop as soon as the verdict is APPROVED.
5. **Open-PR step.** Push the branch, open the PR, merge only after approval and a passing check.

Never merge before the reviewer approves and `check.sh` exits 0.

## Effort sizing

- Low: scaffolding and docs.
- Medium: the default.
- High: content-heavy work or tricky logic.

## Writing a complete prompt

Include, in this order:
1. The user's request, verbatim.
2. Context: repo, branch, relevant files, earlier decisions.
3. Constraints: what not to touch, style rules, no push if the caller publishes.
4. Proof of done: the exact commands that must pass and the commit message.

## Mid-run amendment technique

When the user changes direction while a step runs:
1. Write an addendum file into the repo (for example `docs/REDESIGN-ADDENDUM.md`).
2. Also `send_message` to the running step's session.
3. Steps can finish before a message lands. Check `git status` and `git log` to confirm the addendum is committed and was seen.
4. If not, commit it yourself, copy it into the task directory, add a README there telling steps to read it, and re-send the message to the next step.

## Reading results

Use `inspect_workflow` to read captured step outputs. Do not assume a step did what it reported. Check the diff and run the check script.

## Gates

- Reviewer verdict must be APPROVED.
- `tools/check.sh` must exit 0.
- Only then merge.
