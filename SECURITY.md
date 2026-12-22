# Security policy

## Reporting
Report suspected vulnerabilities privately to info@selko360.com (owner: Stephen Mace). Do not open a public issue for a security problem and do not include credentials, employee records or screenshots of real data in any report.

## Rules for every contributor, human or AI
- Never commit credentials, API keys, service-role keys, tokens, passwords or connection strings. Never print them in logs, PR text or comments. Publishable (anon) keys are the only keys allowed in client code.
- Never store patient PHI or real employee records in this repository or in test data. Use synthetic data only.
- Do not change permissions, authentication, RLS or grants, hosted SQL, workflows or secrets without the owner's separate written approval.
- Production is protected: no merges to the production branch, deployments, migrations or destructive operations without the owner's approval.
- Escape every user-typed value that is rendered; never build HTML or SQL by string concatenation of untrusted input.
- Security findings rated High or Critical are reported to the owner immediately, not left in a PR thread.
