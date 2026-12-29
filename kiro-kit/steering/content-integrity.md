# Content integrity

- Original questions only. Never copy or reword exam dumps or Quizlet material (NDA and certification risk).
- No more than 30 consecutive words from any source.
- Attribute with inline links.
- Label candidate anecdote and hearsay as such.
- Flag stale sources.
- Every quiz option has its own explanation.
- The validator script must exit non-zero on any violation of the above that can be checked mechanically (schema, missing explanations, duplicate ids, counts).
- Keep localStorage keys and shapes stable across redesigns. Enforce this with a check script (`storage-keys.mjs`) wired into `tools/check.sh`.
