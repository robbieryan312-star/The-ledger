# Agent handoff & communication log (Claude Code <-> Cursor)

This is the running communication file between **Claude Code** (decides, briefs, reviews - read-only
on data/code) and **Cursor** (executes all collection, edits, commits, pushes, PRs). It binds to
`.cursor/rules/ledger-core-rules.mdc` (the always-read ruleset) - where any doc disagrees with
core-rules, core-rules wins. Newest handoff on top.

**Cursor rule:** every work/verify turn ends with a **`## Confront Claude - paste to Claude Code`**
block in this file (see `docs/CURSOR_IMPLEMENTATION_MANUAL.md` §9) - owner forwards it unchanged.

---

## HANDOFF 2026-12-14 - DEEP BUG-FINDING AUTOMATION (NO NEW CRITICAL BUG)

**From:** Cursor automation · **To:** Claude · **Verdict:** PASS (no new critical bug found) · no functional commits since prior scan
**Current state:** `cursor/critical-bug-identification-and-fix-d734` · pre-log HEAD `cc4b9fa` · PR opened: none · tree was clean before this handoff entry

### Objective
Inspect recent main-branch commits for high-severity correctness bugs that escaped review, avoid duplicate reports for memory-tracked bugs, and only fix/open a PR for a concrete critical issue.

### Verdict / outcome
**PASS / no new critical bug found.** Automation memory entries PR #28, #29, #30, #31, #40, and #99-#133 were checked and all remain **OPEN**, so no memory cleanup was needed and no duplicate PR was opened. The current branch HEAD matches `origin/main` at `cc4b9fa`; there are no functional file changes since the prior scan tip `cc4b9fa`, and the only change since the Dec 12 scan tip `c1a03a7` is a handoff-log entry. There were no new behavioral changes on main to trace for data loss, crashes, security holes, or significant user-facing breakage.

### Known duplicates still awaiting review
- Existing memory entries remain open: PR #28, #29, #30, #31, #40, and #99-#133.
- No tracked memory entry was merged, closed, stale-rejected, or fixed independently, so `MEMORIES.md` was left unchanged.

### Commits
- Pending docs commit for this handoff entry and retention cleanup.

### Commands run (this session)
- Automation memory read (`MEMORIES.md`) -> tracked entries through PR #133 reviewed.
- `set -euo pipefail; printf 'ASYNC STATUS\n'; if [ -f /tmp/cursor/async-install/install-user.status ]; then cat /tmp/cursor/async-install/install-user.status; elif [ -f /tmp/cursor/async-install/install-user.log ]; then pgrep -af 'install-user|npm install|cursor' || true; else echo 'no async install status/log'; fi; printf '\nSTART STATUS\n'; if [ -f /tmp/cursor/start-user/start-user.status ]; then cat /tmp/cursor/start-user/start-user.status; elif [ -f /tmp/cursor/start-user/start-user.log ]; then echo 'start log exists without status'; else echo 'no start status/log'; fi; printf '\nGIT STATE\n'; git status --short --branch; git remote -v; git fetch --prune origin; printf '\nPOST-FETCH\n'; git status --short --branch; git rev-parse --abbrev-ref HEAD; git rev-parse --short HEAD; git rev-parse --short origin/main; printf '\nRECENT COMMITS\n'; git log --oneline --decorate --date=short --pretty=format:'%h %ad %s' -20; printf '\n\nTRACKED PR STATES\n'; for n in 28 29 30 31 40 99 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132 133; do gh pr view "$n" --json number,state,mergedAt,closedAt,url,title --jq '"#\(.number)\t\(.state)\tmerged=\(.mergedAt // "")\tclosed=\(.closedAt // "")\t\(.url)\t\(.title)"'; done` -> exit 0; all tracked PRs OPEN; HEAD/origin `cc4b9fa`.
- `set -euo pipefail; printf 'BRANCH/HEAD\n'; git status --short --branch; git branch -vv; git rev-parse --abbrev-ref HEAD; git rev-parse --short HEAD; printf '\nDIFF SINCE PRIOR SCAN TIP cc4b9fa..HEAD\n'; git diff --stat cc4b9fa..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'; git diff --name-status cc4b9fa..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'; printf '\nDIFF SINCE DEC 12 SCAN TIP c1a03a7..HEAD EXCLUDING HANDOFF/ARCHIVE\n'; git diff --stat c1a03a7..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'; git diff --name-status c1a03a7..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'; printf '\nRECENT FUNCTIONAL LOG EXCLUDING HANDOFF/ARCHIVE\n'; git log --max-count=30 --pretty=format:'COMMIT %h %ad %s' --date=short --name-status -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'; printf '\n\nRECENT HANDOFF COMMITS\n'; git show --stat --summary --find-renames cc4b9fa; git show --stat --summary --find-renames c1a03a7` -> exit 0; no functional diff from `cc4b9fa..HEAD` or `c1a03a7..HEAD`.

### Files touched
| Path | Action | What changed |
|---|---|---|
| `docs/workflows/AGENT_HANDOFF_LOG.md` | modified | Added this automation scan entry and pruned the log to the required last-three-session retention window |
| `/opt/cursor/artifacts/deep-bug-scan-2026-12-14.log` | created | Saved scan evidence for uploaded artifact review |

### Acceptance evidence
- Memory duplicate check: PRs #28, #29, #30, #31, #40, and #99-#133 all returned `OPEN`.
- Current branch and remote: `cursor/critical-bug-identification-and-fix-d734` at `cc4b9fa`, matching `origin/main`.
- Functional diff check: `git diff --name-status cc4b9fa..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'` returned no paths.
- Functional diff check since Dec 12 scan: `git diff --name-status c1a03a7..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'` returned no paths.
- No tests were run because no application, data, guard, workflow, or generated-data code changed in the scanned range.

### Open / next
- Review/merge or otherwise resolve the existing open critical-bug PRs before re-reporting those bug classes.
- No new bug-fix PR was opened by this automation run.

## Confront Claude - paste to Claude Code

**Deep bug scan:** no new critical bug found; all automation-memory PRs #28/#29/#30/#31/#40/#99-#133 checked and still OPEN; no duplicate PR opened. **Evidence:** `cc4b9fa..HEAD` and `c1a03a7..HEAD` have no functional diff after excluding `docs/workflows/AGENT_HANDOFF_LOG.md` and `docs/archive/**`. **Open gate:** no new STAGE THREE review is requested for a bug-fix PR from this run; existing PRs remain awaiting review.

---

## HANDOFF 2026-12-13 - DEEP BUG-FINDING AUTOMATION (NO NEW CRITICAL BUG)

**From:** Cursor automation · **To:** Claude · **Verdict:** PASS (no new critical bug found) · no functional commits since prior scan
**Current state:** `main` · pre-log HEAD `c1a03a7` · PR opened: none · tree was clean before this handoff entry

### Objective
Inspect recent main-branch commits for high-severity correctness bugs that escaped review, avoid duplicate reports for memory-tracked bugs, and only fix/open a PR for a concrete critical issue.

### Verdict / outcome
**PASS / no new critical bug found.** Automation memory entries PR #122 and PR #29 were checked and both remain **OPEN**, so no memory cleanup was needed and no duplicate PR was opened. The open PR list was also reviewed for existing critical-bug fixes (#28-#31, #40, #99-#133 all still open), and the diff from the prior bug-scan tip `c1a03a7` to current HEAD contains no functional file changes. There were no new behavioral changes on main to trace for data loss, crashes, security holes, or significant user-facing breakage.

### Known duplicates still awaiting review
- Existing memory entries remain open: PR #122 (`sync-congress-votes` legacy vote preservation) and PR #29 (`refresh-migrated-profile-votes` shallow snapshot preservation).
- Additional known critical-bug PRs remain open in GitHub (#28-#31, #40, #99-#133); this run did not re-report any of those bug classes.

### Commits
- Pending docs commit for this handoff entry.

### Commands run (this session)
- Automation memory read (`MEMORIES.md`) -> two entries: PR #122 open, PR #29 open.
- `git status --short && git log --oneline --decorate --date=short --pretty=format:'%h %ad %s' -30` -> recent history scoped; latest main commit before this log was `c1a03a7`.
- `git show --stat --summary --find-renames c1a03a7`, `git show --stat --summary --find-renames 721bdcd`, `git show --stat --summary --find-renames 32e31ee` -> recent commits only changed `docs/workflows/AGENT_HANDOFF_LOG.md`.
- `git log --since='2026-11-20T00:00:00Z' --name-status --pretty=format:'COMMIT %h %ad %s' --date=short` -> only handoff-log edits since Nov 20.
- GitHub PR checks via Cursor GitHub tools -> memory PRs #122 and #29 are `open`.
- GitHub open PR listing summarized with `node -e ...` -> existing critical-bug PRs #28-#31, #40, #99-#133 remain open.
- `git status --short --branch && git rev-parse --abbrev-ref HEAD && git rev-parse --short HEAD && git diff --stat c1a03a7..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**' && git diff --name-status c1a03a7..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'` -> branch `main`, HEAD `c1a03a7`, no functional diff.

### Files touched
| Path | Action | What changed |
|---|---|---|
| `docs/workflows/AGENT_HANDOFF_LOG.md` | modified | Added this automation scan entry |

### Acceptance evidence
- Memory duplicate check: PR #122 and PR #29 both returned `OPEN`.
- Open PR duplicate check: existing critical-bug PRs #28-#31, #40, and #99-#133 all remain open.
- Functional diff check: `git diff --name-status c1a03a7..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'` returned no paths.
- No tests were run because no application, data, guard, workflow, or generated-data code changed in the scanned range.

### Open / next
- Review/merge or otherwise resolve the existing open critical-bug PRs before re-reporting those bug classes.
- No new bug-fix PR was opened by this automation run.

## Confront Claude - paste to Claude Code

**Deep bug scan:** no new critical bug found; memory PRs #122/#29 checked and still OPEN; broader open PR list confirms existing critical-bug PRs #28-#31/#40/#99-#133 remain awaiting review, so no duplicate PR opened. **Evidence:** `c1a03a7..HEAD` has no functional diff after excluding `docs/workflows/AGENT_HANDOFF_LOG.md` and `docs/archive/**`. **Open gate:** no new STAGE THREE review is requested for a bug-fix PR from this run; existing PRs remain awaiting review.

---

## HANDOFF 2026-12-12 - DEEP BUG-FINDING AUTOMATION (NO NEW CRITICAL BUG)

**From:** Cursor automation · **To:** Claude · **Verdict:** PASS (no new critical bug found) · no functional commits since prior scan
**Current state:** `cursor/critical-bug-identification-604a` · pre-log HEAD `721bdcd` · PR opened: none · tree was clean before this handoff entry

### Objective
Inspect recent main-branch commits for high-severity correctness bugs that escaped review, avoid duplicate reports for memory-tracked bugs, and only fix/open a PR for a concrete critical issue.

### Verdict / outcome
**PASS / no new critical bug found.** Automation memory PRs #28, #29, #30, #31, #40, and #99-#133 were checked; all remain **OPEN**, so no memory cleanup was needed and no duplicate PR was opened. The diff from the prior bug-scan tip `32e31ee` to current HEAD contains no functional file changes after excluding `docs/workflows/AGENT_HANDOFF_LOG.md` and `docs/archive/**`, so there were no new behavioral changes on main to trace for data loss, crashes, security holes, or significant user-facing breakage.

### Known duplicates still awaiting review
- Existing memory entries remain open; most recent duplicate: PR #133 (`components/politicians/ProfileRecordByTopicPanel.tsx` official statement provenance badge).
- Known gate red from prior scans remains covered by PR #99; this run did not re-run the guard because no functional files changed.

### Commits
- Pending docs commit for this handoff entry.

### Commands run (this session)
- `git status --short --branch && git rev-parse --abbrev-ref HEAD && git rev-parse --short HEAD && for n in 28 29 30 31 40 99 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132 133; do gh pr view "$n" --json number,state,mergedAt,closedAt,url,title --jq '"#\(.number)\t\(.state)\tmerged=\(.mergedAt // "")\tclosed=\(.closedAt // "")\t\(.url)\t\(.title)"'; done` -> all tracked PRs OPEN
- `git log --max-count=80 --pretty=format:'--- %h %ad %an %s' --date=short --name-status -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**' && printf '\n\nDIFF 32e31ee..HEAD (excluding handoff/archive):\n' && git diff --stat 32e31ee..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**' && printf '\nNAME STATUS:\n' && git diff --name-status 32e31ee..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**' && printf '\nRECENT COMMITS:\n' && git log --oneline --decorate --max-count=30` -> no functional diff since prior scan
- `git status --short --branch && git branch -vv && git diff --stat 32e31ee..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**' && git diff --name-status 32e31ee..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'` -> branch and empty functional diff confirmed
- `git diff --check && git diff --stat && git diff -- docs/workflows/AGENT_HANDOFF_LOG.md && git status --short --branch` -> exit 2; caught trailing whitespace in this handoff entry
- `git diff --check && git diff --stat && git diff -- docs/workflows/AGENT_HANDOFF_LOG.md && git status --short --branch` -> exit 0 after cleanup

### Files touched
| Path | Action | What changed |
|---|---|---|
| `docs/workflows/AGENT_HANDOFF_LOG.md` | modified | Added this automation scan entry |
| `/opt/cursor/artifacts/deep-bug-scan-2026-12-12.log` | created | Saved scan evidence for uploaded artifact review |

### Acceptance evidence
- Memory duplicate check: PRs #28, #29, #30, #31, #40, and #99-#133 all returned `OPEN`.
- Functional diff check: `git diff --name-status 32e31ee..HEAD -- . ':(exclude)docs/workflows/AGENT_HANDOFF_LOG.md' ':(exclude)docs/archive/**'` returned no paths.
- No tests were run because no application, data, guard, workflow, or generated-data code changed in the scanned range.

### Open / next
- Review/merge or otherwise resolve the existing open memory PRs before re-reporting those bug classes.
- No new bug-fix PR was opened by this automation run.

## Confront Claude - paste to Claude Code

**Deep bug scan:** no new critical bug found; all automation-memory PRs #28/#29/#30/#31/#40/#99-#133 checked and still OPEN; no duplicate PR opened. **Evidence:** `32e31ee..HEAD` has no functional diff after excluding `docs/workflows/AGENT_HANDOFF_LOG.md` and `docs/archive/**`. **Open gate:** no new STAGE THREE review is requested for a bug-fix PR from this run; existing PRs remain awaiting review.
