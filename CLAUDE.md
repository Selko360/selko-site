# selko-site

Project instructions for AI-assisted work in this repository. This file currently carries only the commit identity rule; further repository standards are added as the repository is next worked on, following the Selko engineering governance in the selko-cred repository (ENGINEERING.md, DECISIONS.md).

## Commit identity and AI attribution (Dec 16, 2026, owner direction)
- Commits made by Claude for Selko use the authorized Selko business GitHub identity: author and committer name `selko360hq`, email `359687526+selko360hq@users.noreply.github.com` (the account Claude pushes as). Reason: Vercel resolves the commit author to a GitHub user and blocks deployments when that user is not a member of the Vercel project; the earlier `smacedpt@gmail.com` author caused that block. Do not use `smacedpt@gmail.com` for new commits.
- AI contribution stays visible and accurate: every commit ends with the trailers `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: <session url>`. Never claim a human wrote what Claude wrote, and never impersonate another person.
- Never rewrite or force-push existing history to change authorship. Old commits keep their original author; only new commits use this identity.
- Unchanged: no Vercel integration changes, no extra seats or paid services, no weakened security controls, and no deployment or merge without Stephen's separate approval. Preview deployments only unless Stephen says otherwise.
- Apply the same rule in every Selko repository (Selko360 and selko360hq organizations). A repository without these instructions gets this section when it is next worked on.

