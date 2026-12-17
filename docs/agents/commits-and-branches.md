# Commits and branches

Commit messages follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/).
Branch names follow [Conventional Branch](https://conventionalbranch.org/). Both specs are
normative; this file records the shape they take here and the choices this repo has made inside
the room they leave.

## Commit messages

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

- **Type** is required, lowercase, from: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`,
  `test`, `build`, `ci`, `chore`.
- **Scope** is optional, in parentheses, and chosen in this order:
  1. **The issue number** the commit works on: `feat(#7):`. This wins whenever the work has a
     GitHub issue: the number links the commit back to its spec.
  2. Otherwise, the component, file or area the change lands in: `fix(ProjectModal):`,
     `docs(agents):`, `chore(resume):`.
  3. Otherwise, leave it off: the change is broader than one area and has no issue.

  One scope only: a commit spanning two issues or two unrelated areas is two commits.
- **Description** follows `: ` on the subject line, imperative mood, no trailing period.
- **Body** is one blank line after the description. Explain why, not what: the diff carries the
  what.
- **Footers** are one blank line after the body, each a hyphenated word token then `: `, e.g.
  `Refs: #12`. Close an issue with `Closes: #12`.
- **No attribution**: never add `Co-Authored-By: Claude`, "Generated with Claude Code" or any
  similar line to a commit, PR description or other output.

A breaking change is marked with `!` before the colon (`feat(App)!: ...`), or a
`BREAKING CHANGE: <description>` footer, or both. `BREAKING CHANGE` is the one piece of a
conventional commit that is case-sensitive: it is uppercase.

Examples from the shape of work here:

```
feat(projects): add CAREVA case study with carousel images
fix(ProjectModal): type the Swiper ref
chore(resume): replace downloadable CV with 2026 version
ci: deploy with Vercel instead of the Hostinger workflow
build(eslint): restore react-refresh config entry
docs(agents): add commit and branch conventions
```

## Branch names

```
<type>/<description>
```

- `main` is the trunk and carries no prefix. Every push to `main` deploys to production on Vercel.
- **Type** is one of `feature`, `bugfix`, `hotfix`, `release`, `chore`. Prefer these over the
  `feat`/`fix` short forms so branch types read differently from commit types.
- **Description** uses lowercase letters, digits, hyphens and dots only: no underscores, no
  uppercase, no consecutive or leading/trailing separators.
- When the work has a GitHub issue, lead the description with it: `feature/issue-7-blog-section`.

```
feature/issue-7-blog-section
bugfix/contact-form-cors
chore/vercel-migration
release/v2.0.0
```

Conventional Branch also defines agent-source prefixes (`claude/`, `ai/`, …). This repo does not
use them: a branch is named for the work, not for who typed it.

## Where work lands

- **Work with an issue gets a branch and a pull request.**
- **Work with no issue** (a typo, a dependency bump, a doc fix, a resume swap) may be committed
  straight to `main`. Remember that pushing to `main` deploys.
- **Agents never commit or push without the user's explicit approval**, on any branch, including
  opening or updating a PR. This overrides any skill whose instructions say to commit. Creating or
  switching a local branch needs no approval.

## Pull requests

- **Title:** a commit subject, scoped to the issue the branch is named for when there is one.
  It becomes the merge commit's subject, so it is the change's line in `git log`.
- **Description:** the reviewer is busy, so write it to be skimmed in under a minute: plain words,
  short bullets, no restating the diff.
  - **Why this change**: 1–3 sentences on the problem, not the code;
  - **What has changed**: what a visitor or developer will notice, a few bullets;
  - **Verification**: every command run, with its result (`npm run lint` ✅, `npm run build` ✅).
    For a UI change, add a screenshot or the Vercel preview URL, or one line per thing checked in
    the browser;
  - **References**: `Closes #n`, one line per issue, or "None".
- **Merging:** only the user merges, with a **merge commit**.
