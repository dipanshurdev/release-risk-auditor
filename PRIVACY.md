# Release Risk Auditor Privacy Notice

**Last updated:** December 22, 2026

Release Risk Auditor is a Jira app developed by Dipanshu Rawat. This notice explains how the app handles information when a Jira user runs an audit or uses its Rovo agent.

## Information processed

When an audit runs, the app reads the Jira issue key, summary, description, priority, status, assignee presence, labels, comment count, and linked issue count. Jira issue descriptions and comments may contain personal or confidential information entered by a site's users. The app uses these fields only to calculate and explain the release-readiness checks.

When a user asks the Release Risk Auditor Rovo agent to audit an issue, the issue key and resulting audit information are processed by Atlassian Forge and Rovo to perform the requested action and produce the response. Rovo processing is subject to the site's Atlassian configuration and terms.

## Storage and sharing

The app does not maintain its own database, persist issue data, or cache issue data for later use. It sends Jira requests through Atlassian Forge to the Jira site where it is installed. If a user selects **Post Audit Report to Jira**, the app creates a comment on that issue; the comment is stored and governed by that Jira site's settings.

The app writes limited diagnostic information, including the issue key and request status, to Forge logs to support operation and troubleshooting. Forge log handling and retention are governed by Atlassian's platform policies. The app does not send issue data to other third-party services.

## Access and choices

The app's Jira access is governed by the installation scopes and Jira permissions granted by the site. Users can avoid running an audit or posting a report. Site administrators can uninstall the app, and Jira users can manage audit comments using Jira's normal issue controls.

## Contact

For questions about this app or this notice, contact: **[replace with your support email]**.
