# Release Risk Auditor

Release Risk Auditor helps software teams spot missing delivery context in Jira before a change moves toward release. It evaluates issue description quality, verification language, discussion activity, linked context, assignment, and priority, then shows a transparent readiness score with concrete reasons.

## How it works

- A native Jira issue panel fetches the current issue through a Forge resolver and displays the deterministic checklist.
- A one-click write-back action reruns the checks and posts the score and flagged risks as a Jira comment.
- A Rovo agent calls the `Audit Issue Context` action and explains its structured results in conversation. No Forge LLM API is used or billed by this app.

The audit is a configurable heuristic, not a release approval. Comments and issue links are treated as signals of context, not proof of review or correctness.

## Installation Link

[Install Release Risk Auditor for Jira]("https://developer.atlassian.com/console/install/014fe01e-ce5c-45c1-b604-0fb1ee72fab5?signature=AYABeENa1qraAvDDvmLOVqCix7cAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBBM5xx7OeiEDl4q0KBqGSAQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDMA8XlJbrUDFz5NF6wIBEIA7uEmc%2F8kR%2FBbkmboy%2BUT22gJDEB98p3NzmnQeVRVUjO9mUYAOMyTgZkpZDpdcZwT8Tp4%2B%2F9RUVXsHTOAAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgGhkWQS7z2rLUUTVgcT%2B31jAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMlQrUg%2BPQ53SJ5OS5AgEQgDuLxzlGHXg5t%2BJGEn4k%2Bnl%2BIrnQwanxSm0KHcoBruvZhSKjuH1Sog3QykO%2BLW%2BGCsFJimeKP5Oz9JoStQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAb5rkczE3p1uR5tDggzFOIAAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAx3tgWcF%2FDHNHLhv0MCARCAO1yfBf3eLQleN%2BuI3KJFTIXqLxgPakSDGuoRIsSp6fqIe6K9gU2YhntK2Spjh2hYP7njQvUdzkqu2vyrAgAAAAAMAAAQAAAAAAAAAAAAAAAAACmOxYo8qqhdd3ULdMGDGb3%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADJoqf%2BX2ERmdWkSnflB%2F%2FqsObefAat1jpEmSI0lAi%2B1EVBj6kbeUqaU5ecv%2Bawq%2FhtkCoa959L0ROgpEyDtQD7ikKk%3D&product=jira")

## Install for judges

**Production installation link:** Paste the complete signed Jira install link copied from Developer Console here before publishing this README. Do not shorten or edit the URL in this file.

After installing the app, open a Jira issue and select the Release Risk Auditor panel. To try the agent, open Rovo Chat, browse agents, search for Release Risk Auditor, enable it if prompted, and ask it to audit an issue key.

## Development and deployment

Prerequisites: Node.js, Forge CLI, a logged-in Atlassian developer account, and a Jira Cloud site.

```bash
npm install
forge lint
forge deploy --non-interactive -e development
forge install --non-interactive --site your-site.atlassian.net --product jira --environment development
```

Replace `your-site.atlassian.net` with the target site. Use `forge install --help` if your CLI expects a different site URL format. After deployment, open a Jira issue and select the Release Risk Auditor panel. In Rovo Chat, choose the Release Risk Auditor agent and ask it to audit an issue key.

## Demo walkthrough

[Youtube]("https://youtu.be/U79krvyH2oE?si=pl4LWMunYdG0pFiw")