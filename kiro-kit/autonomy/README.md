# Auto-allow setup: no permission prompts

Kiro blocks an agent from editing its own permission files, so you install these yourself.
It takes about two minutes. Source: https://kiro.dev/docs/permissions/ and
https://kiro.dev/docs/custom-agents/

## Files

| File | Where it goes | Effect |
|---|---|---|
| `permissions.yaml` | `~/.kiro/settings/permissions.yaml` | Auto-allow in every project |
| `autonomous.json` | `<project>/.kiro/agents/autonomous.json` | An "autonomous" agent with allow-all, loading AGENTS.md, steering and skills |
| `claude-code-settings.json` | `<project>/.claude/settings.json` | Same idea for Claude Code outside Kiro |

You only need one of the first two. Use `permissions.yaml` for everything, or `autonomous.json`
when you want auto-allow only while you pick that agent.

## Then switch the mode in the client you use

| Client | What to do |
|---|---|
| Kiro IDE | Permission mode menu in the chat input, then **Accept file changes** or **Approve for me**. The permissions file handles the rest |
| Kiro CLI | `kiro-cli chat --agent autonomous --trust-all-tools`. Inside a running session, `/permissions` |
| Kiro Web | Nothing to install. It runs in a cloud sandbox that approves actions by default. Turn **Approve for me** off if it is on and you don't want the extra checks |
| Kiro Crew with Claude Code | Crew shows its own approval cards. Run `kirocrew project-settings allow <folder>` so it uses `.claude/settings.json` |

"Approve for me" is not the same as allow-all. It lets Kiro's classifier judge each action, and it
can still ask you or block. `--trust-all-tools` and `capability: all` trust everything your deny
rules don't block.

## What still asks, whatever you set

Kiro hardcodes these and they cannot be turned off:
- Writes to `.git/`, `.vscode/`, `*.code-workspace`, and the agents, hooks, workflows and powers
  folders under `.kiro`.
- Writes to `~/.kiro/settings/` and `.kiro/settings/` are always denied to the agent. That is why
  you install these files by hand.
- Recursive deletes of root or home folders.

Ordinary git commands like `git commit` and `git push` run through the shell, so they are
covered by the allow rule.

## The deny rules

Both files keep deny rules for SSH, GPG, AWS and Docker credentials, key files, `sudo`, `rm -rf`
on root or home, and force-push. A deny always beats an allow, so they don't slow anything down.
With allow-all on, a malicious instruction hidden in a web page or a cloned repo could otherwise
run with your full access. You can delete them, but keep at least the credential ones.

## Check it works

1. Ask the agent to create and delete a file in the project. It should not prompt.
2. Ask it to run `git status`. No prompt.
3. Ask it to read `~/.ssh/`. It should be refused.

## Not verified here

- `"tools": ["*"]` in `autonomous.json` follows Kiro CLI's custom-agent convention for "all tools".
  The IDE docs only show named tools. If the IDE rejects it, use `["read", "write", "shell"]`.
- Glob patterns in `resources` (`file://.kiro/steering/**/*.md`). If they don't load, list each
  file.
- The `model` id. Change it to whichever Claude model your account lists.
- The `kirocrew project-settings` command comes from the summary you pasted, not from docs I read.
