# AGENTS.md: review and development standards for selko-site

Public marketing site for Selko (Next.js 14 App Router, Tailwind). No backend and no Supabase dependency. Everything here is public once deployed.

## Review standards (Codex automatic review)
Review the PR head only. Flag, in priority order:
1. **Security and privacy**: any secret, key, internal URL, or real customer or employee data; forms that send data to an unapproved destination; new third-party scripts, pixels or trackers (Meta Pixel, analytics) without owner approval and a privacy-policy update; unescaped HTML (`dangerouslySetInnerHTML`).
2. **Truthful claims**: pricing must match the owner-approved plan (currently $20 base for 1 clinician plus 2 admins, $6 per extra clinician, capped at $300, Enterprise above 50 clinicians; admin, office and support staff free). Flag any other price, any claim of compliance guarantees, certifications, customer counts or testimonials that are not documented, and screenshots with real data. Product demos must say they use fictional data.
3. **Lead capture**: forms must state what happens to the data, collect the minimum, and not ask for sensitive employee information.
4. **Quality**: broken links, missing metadata or sitemap entries, accessibility basics (labels, alt text, contrast), build failures (`npm run build`).
5. **Scope**: public publication, ad campaigns or spend are owner decisions; PRs may prepare content but must not deploy it.

Do not request stylistic rewrites. Do not modify files from a review. Say "no findings" plainly when there are none.

## Development rules
- Draft PRs only, new commits only, no force-push. Marketing branches use the `marketing/` prefix and must not touch application code.
- Merging to `main` publishes the site: owner approval required for every merge.
- Three correction rounds per package; then stop and escalate. Duplicate prevention by repository, PR number and full head SHA.
- Release assurance and commercial readiness are overseen by ChatGPT; publication authority is the owner's alone.
