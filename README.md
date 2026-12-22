# Release Risk Auditor

Release Risk Auditor helps software teams spot missing delivery context in Jira before a change moves toward release. It evaluates issue description quality, verification language, discussion activity, linked context, assignment, and priority, then shows a transparent readiness score with concrete reasons.

## How it works

- A native Jira issue panel fetches the current issue through a Forge resolver and displays the deterministic checklist.
- A one-click action reruns the checks and posts the score and flagged risks as a Jira comment.
- A Rovo agent calls the `Audit Issue Context` action and explains its structured results in conversation. The app does not call Forge LLM APIs.

The audit is a configurable heuristic, not a release approval. Comments and issue links are treated as signals of context, not proof of review or correctness.

## Install for judges

[Install Release Risk Auditor for Jira](https://shorturl.at/qMbUf)

After installing the app, open a Jira issue and select the Release Risk Auditor panel. To try the agent, open Rovo Chat, browse agents, search for Release Risk Auditor, enable it if prompted, and ask it to audit an issue key.

## Development and deployment

Prerequisites: Node.js 22 or 24, Forge CLI, a logged-in Atlassian developer account, and a Jira Cloud site.

```powershell
npm install
npm run lint
forge lint
forge deploy --non-interactive -e development
forge install --non-interactive --site your-site.atlassian.net --product jira --environment development
```

Replace `your-site.atlassian.net` with the target site. To deploy a production version, use `forge deploy --non-interactive -e production`. After deployment, open a Jira issue and select the Release Risk Auditor panel.

## Demo video

[Watch the Release Risk Auditor demo on YouTube](https://youtu.be/U79krvyH2oE)
