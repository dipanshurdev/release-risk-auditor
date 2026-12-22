import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
import { auditIssue } from '../rovo';

const resolver = new Resolver();

// The issue key comes from trusted Forge module context, so callers cannot
// accidentally audit a different issue by changing frontend arguments.
resolver.define('auditCurrentIssue', async ({ context }) => {
  const issueKey = context?.extension?.issue?.key;
  console.log('Release Risk Auditor: auditCurrentIssue invoked', { hasIssueKey: Boolean(issueKey) });
  if (!issueKey) throw new Error('Could not determine the current Jira issue.');
  const result = await auditIssue({ issueKey });
  console.log('Release Risk Auditor: audit completed', { issueKey: result.issueKey, status: result.status });
  return result;
});

// Re-run the deterministic checks immediately before posting, so the report
// reflects the latest Jira state rather than stale frontend data.
resolver.define('postAuditComment', async ({ context }) => {
  const issueKey = context?.extension?.issue?.key;
  if (!issueKey) throw new Error('Could not determine the current Jira issue.');
  const audit = await auditIssue({ issueKey });
  const riskItems = audit.risks.length
    ? audit.risks.map((risk) => ({ type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: risk }] }] }))
    : [{ type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'No risks flagged.' }] }] }];
  const content = [
    { type: 'paragraph', content: [{ type: 'text', text: `Release Risk Audit: ${audit.readinessScore}/100 — ${audit.status}`, marks: [{ type: 'strong' }] }] },
    { type: 'paragraph', content: [{ type: 'text', text: audit.recommendation }] },
    { type: 'bulletList', content: riskItems }
  ];
  const response = await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}/comment`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ body: { type: 'doc', version: 1, content } })
  });
  if (!response.ok) throw new Error(`Jira could not post the audit comment (${response.status}).`);
  return { posted: true, audit };
});

export const handler = resolver.getDefinitions();
