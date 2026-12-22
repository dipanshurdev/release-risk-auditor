# Release Risk Auditor

Release Risk Auditor helps software teams spot missing delivery context in Jira before a change moves toward release. It evaluates issue description quality, verification language, discussion activity, linked context, assignment, and priority, then shows a transparent readiness score with concrete reasons.

## How it works

- A native Jira issue panel fetches the current issue through a Forge resolver and displays the deterministic checklist.
- A one-click write-back action reruns the checks and posts the score and flagged risks as a Jira comment.
- A Rovo agent calls the `Audit Issue Context` action and explains its structured results in conversation. No Forge LLM API is used or billed by this app.

The audit is a configurable heuristic, not a release approval. Comments and issue links are treated as signals of context, not proof of review or correctness.

## Development and deployment

Prerequisites: Node.js, Forge CLI, a logged-in Atlassian developer account, and a Jira Cloud site.

```bash
npm install
forge lint
forge deploy --non-interactive --e development
forge install --non-interactive --site your-site.atlassian.net --product jira --environment development
```

Replace `your-site.atlassian.net` with the target site. Use `forge install --help` if your CLI expects a different site URL format. After deployment, open a Jira issue and select the Release Risk Auditor panel. In Rovo Chat, choose the Release Risk Auditor agent and ask it to audit an issue key.

## Demo walkthrough

1. Open `DEMO-1`, a deliberately incomplete issue with sparse description, no verification plan, no assignee, and no linked context. Show the low score and each failed check.
2. Ask the Rovo agent to audit `DEMO-1` and explain the specific fixes to make.
3. Post the audit report from the issue panel and show the Jira comment.
4. Open `DEMO-2`, prepared with a useful description, test/verification steps, an assignee, discussion, and a relevant issue link. Show its stronger readiness result.

The demo issue keys are examples; create equivalent issues on the installed Jira site before presenting.
