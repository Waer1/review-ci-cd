# Review guidelines for `@waer review`

These instructions steer the automated Claude review. Edit freely — the
workflow reads this file and it overrides Claude's built-in defaults.

## Severity
- **important** — correctness bugs, security issues, data loss, or anything
  that breaks a caller. These force a "Changes requested" verdict.
- **nit** — style, naming, and minor preferences. Never blocking.
- **pre_existing** — problems this PR did not introduce; report at most a few.

## Volume
- At most **5 nits** per review; summarize any extras in the summary.
- Prefer one high-signal comment over several restating the same point.

## Skip
- Generated files, lockfiles, and anything under `dist/` or `vendor/`.

## Verdict
- Request changes when there is **at least one important** finding.
- Approve when the change is clean; otherwise leave a plain comment.
