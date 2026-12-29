# Lessons: environment gotchas

Each item: symptom -> cause -> fix.

**a. PR has no base branch.** Cloning an empty repo leaves no `main` on the remote -> nothing to target. Fix: create `main` from the first commit and push both branches.

**b. `gh pr create` fails.** The command does not work in this environment -> use the API: `gh api repos/OWNER/REPO/pulls -f title=... -f body=... -f head=... -f base=main`. Merge with `gh api -X PUT repos/OWNER/REPO/pulls/N/merge -f merge_method=squash`.

**c. Enabling GitHub Pages returns 403.** The token lacks the pages scope -> the user enables it in Settings > Pages (branch `main`, folder root). Then poll `gh api repos/OWNER/REPO/pages/builds/latest`.

**d. Browser tools cannot reach localhost or live URLs.** The sandbox has no outbound internet and Chrome cannot launch, so Playwright and agent-browser fail -> rely on static checks (validators, contrast, storage-key checks, smoke scripts) and give the user a short manual checklist.

**e. `web_fetch` of isc2.org returns 403.** The site blocks the fetcher -> use search snippets and secondary sources, and label unconfirmed claims as such.

**f. github.com pages return 403.** Web pages are blocked, but the API works -> `gh api repos/OWNER/REPO/contents/PATH --jq .content | base64 -d` reads any public repo file.

**g. File tools cannot write `/tmp`.** It is denied -> use a project-local `.agents/logs` directory.

**h. `permissions.yaml` cannot be edited.** It protects itself and secret paths on purpose -> do not try to work around it. The user edits it.

**i. Background `python3 -m http.server` dies or blocks.** The shell waits on the child -> start it as `(nohup python3 -m http.server PORT > .agents/logs/serve.log 2>&1 &)` with a project-local log.

**j. Notes vanish.** `.agents/` is gitignored -> copy any must-keep notes into `docs/`.

**k. Green checks, real bugs.** Reviewers catch what automated checks miss. Examples from this build:
- A mock exam timeout logged unreached questions as wrong answers.
- A modal menu let Enter and number keys reach the quiz behind it.
- Sidebar controls leaked Enter into quiz submit.

Always run the semantic reviewer, even when checks pass.
