# Day1Company portfolio scope

The user decided on 2026-09-09 to keep the portfolio's existing format and write the essay separately.

## Implementation

The `/dayone/` HTML entry loads `src/main.tsx`, the same application used by the original home. It preserves the existing introduction, career timeline, project layouts, screenshots, navigation and remaining sections. There is no separate Day1Company interface or essay content in the application.

The original portfolio files remain unchanged from revision `203ca7d`. The extra HTML entry retains `noindex`; this is a search preference, not access control. The main portfolio remains governed by `content.md` and `structure.md`.

Do not reintroduce the generated promotional opening, decision cards, essay controls, review notices or essay-only layout. The user's separate essay is outside the current website task.

## Preserved work

The previous essay text was saved as a local Markdown draft in the user's Downloads folder, outside the public repository and build. It is unapproved and includes unfinished answers. The previous page implementation was backed up outside the repository before removal.

The user's authorized chat clarification remains in the NextStep evidence records. This restoration does not change those records, resumes or the published portfolio.

## Verification and publication

Run `npm run check` and verify that `/dayone/` renders the original portfolio, including project navigation, with no essay interface. The existing portfolio application source should remain byte-identical.

Local preview: `http://127.0.0.1:4177/dayone/`. Branch: `codex/dayone-portfolio`. No push, PR, deployment or application submission has been performed.
