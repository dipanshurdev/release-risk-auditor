import api, { route } from '@forge/api';

// ADF descriptions are trees. Walking text nodes avoids treating JSON syntax
// as meaningful ticket content and safely handles empty or malformed values.
function extractText(node) {
  if (!node || typeof node !== 'object') return '';
  const ownText = typeof node.text === 'string' ? node.text : '';
  const childText = Array.isArray(node.content)
    ? node.content.map(extractText).filter(Boolean).join(' ')
    : '';
  return [ownText, childText].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

function getPriorityRank(priorityName = '') {
  const normalized = priorityName.toLowerCase();
  // Jira sites commonly label the most urgent priority as Critical or Blocker.
  // Treat both as high priority so incomplete context is flagged consistently.
  return normalized.includes('blocker')
    || normalized.includes('critical')
    || normalized.includes('highest')
    || normalized === 'high';
}

export async function auditIssue({ issueKey }) {
  if (typeof issueKey !== 'string' || !/^[A-Z][A-Z0-9_]*-\d+$/i.test(issueKey.trim())) {
    throw new Error('A valid Jira issue key is required (for example, DEMO-1).');
  }

  const key = issueKey.trim().toUpperCase();
  try {
    console.log('Release Risk Auditor: requesting Jira issue', { issueKey: key });
    const response = await api.asApp().requestJira(
      route`/rest/api/3/issue/${key}?fields=summary,description,status,comment,issuelinks,priority,assignee,labels`
    );
    console.log('Release Risk Auditor: Jira issue response received', { issueKey: key, status: response.status });
    if (!response.ok) {
      throw new Error(`Jira returned ${response.status} while loading ${key}.`);
    }

    const issue = await response.json();
    const fields = issue.fields || {};
    const description = extractText(fields.description);
    const comments = fields.comment?.comments || [];
    const links = fields.issuelinks || [];
    const priorityName = fields.priority?.name || '';
    const checks = [];
    const risks = [];
    let score = 100;

    const descriptionPassed = description.length >= 40;
    checks.push({ label: 'Description and acceptance criteria', passed: descriptionPassed,
      detail: descriptionPassed ? 'Description has useful context.' : 'Add a clear description and acceptance criteria.' });
    if (!descriptionPassed) { risks.push('Missing or very short description / acceptance criteria.'); score -= 30; }

    const verificationPassed = /\b(test|qa|verify|verification|acceptance|staging)\b/i.test(description);
    checks.push({ label: 'Test plan and verification', passed: verificationPassed,
      detail: verificationPassed ? 'Description mentions a verification step.' : 'Add test, QA, verification, or staging steps.' });
    if (!verificationPassed) { risks.push('No explicit test plan or verification criteria found.'); score -= 25; }

    const reviewed = comments.length > 0;
    checks.push({ label: 'Review activity', passed: reviewed,
      detail: reviewed ? `${comments.length} comment(s) show discussion.` : 'No comments are present on this issue.' });
    if (!reviewed) { risks.push('Zero team review comments on this ticket.'); score -= 15; }

    const hasLinks = links.length > 0;
    checks.push({ label: 'Linked context', passed: hasLinks,
      detail: hasLinks ? `${links.length} issue link(s) provide context.` : 'No linked issues or dependencies are present.' });
    if (!hasLinks) { risks.push('No linked issues, dependencies, or specs.'); score -= 15; }

    const assigned = Boolean(fields.assignee);
    const prioritySafe = !getPriorityRank(priorityName) || (descriptionPassed && verificationPassed);
    const ownershipPassed = assigned && prioritySafe;
    checks.push({ label: 'Ownership and priority', passed: ownershipPassed,
      detail: !assigned ? 'Assign an owner.' : !prioritySafe ? 'High priority needs complete context and verification.' : `Assigned${priorityName ? `; priority is ${priorityName}` : ''}.` });
    if (!assigned) { risks.push('Issue has no assignee.'); score -= 10; }
    if (!prioritySafe) { risks.push('High-priority issue lacks complete context or verification.'); score -= 10; }

    const readinessScore = Math.max(0, score);
    const status = readinessScore >= 80 ? 'READY' : readinessScore >= 50 ? 'CAUTION' : 'HIGH_RISK';
    return {
      issueKey: key,
      summary: fields.summary || 'Untitled issue',
      readinessScore,
      status,
      checks,
      risks,
      recommendation: risks.length ? 'Resolve the flagged items before moving this issue to Release or Done.' : 'Ready to ship: context and verification look solid.'
    };
  } catch (error) {
    console.error(`Release Risk Auditor failed for ${key}:`, error);
    throw new Error(error.message || `Could not audit ${key}. Check Jira access and try again.`);
  }
}
