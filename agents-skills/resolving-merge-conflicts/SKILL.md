---
name: resolving-merge-conflicts
description: "Use when you need to resolve an in-progress git merge/rebase conflict."
---

1. **Inspect the current state.** Record the in-progress operation, conflicted paths, and unrelated staged or unstaged changes. Read the relevant history before editing.

2. **Find the primary sources** for each conflict. Understand deeply why each change was made, and what the original intent was. Read the commit messages, check the PRs, check original issues/tickets.

3. **Resolve each hunk.** Preserve compatible intent. When an incompatible choice could change behavior and the goal does not settle it, ask before choosing. Do not abort or reset without authorization.

4. Discover the project's **automated checks** and run them, typically typecheck, then tests, then format. Fix anything the merge broke.

5. **Verify the index.** Stage only the resolved paths and inspect the staged diff and unmerged entries. Leave unrelated work intact. Continue or commit only if authorized and the index contains no unrelated work; otherwise report the remaining gate.
