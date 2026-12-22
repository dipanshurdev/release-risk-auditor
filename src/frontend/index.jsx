import React, { useCallback, useEffect, useState } from 'react';
import ForgeReconciler, { Button, Heading, Inline, Lozenge, SectionMessage, Spinner, Stack, Text } from '@forge/react';
import { invoke } from '@forge/bridge';

const statusAppearance = { READY: 'success', CAUTION: 'moved', HIGH_RISK: 'removed' };

// Bridge calls should not leave an issue panel in a permanent loading state.
// This timeout lets the user see a useful message if a Forge invocation stalls.
const invokeWithTimeout = (resolverName, timeoutMs = 20000) => Promise.race([
  invoke(resolverName),
  new Promise((_, reject) => {
    setTimeout(() => reject(new Error('The audit is taking too long. Refresh the issue and try again.')), timeoutMs);
  })
]);

const App = () => {
  const [audit, setAudit] = useState(null);
  const [busy, setBusy] = useState(true);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');
  const [posted, setPosted] = useState(false);

  const runAudit = useCallback(async () => {
    setBusy(true);
    setError('');
    setPosted(false);
    try {
      setAudit(await invokeWithTimeout('auditCurrentIssue'));
    } catch (err) {
      setError(err.message || 'The issue audit could not be completed.');
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => { runAudit(); }, [runAudit]);

  const postReport = async () => {
    setPosting(true);
    setError('');
    try {
      const result = await invoke('postAuditComment');
      setAudit(result.audit);
      setPosted(true);
    } catch (err) {
      setError(err.message || 'The audit comment could not be posted.');
    } finally {
      setPosting(false);
    }
  };

  return (
    <Stack space="space.200">
      <Heading as="h2">Release Risk Auditor</Heading>
      {busy ? <Inline space="space.100"><Spinner size="small" /><Text>Auditing Jira context…</Text></Inline> : null}
      {error ? <SectionMessage appearance="error"><Text>{error}</Text></SectionMessage> : null}
      {posted ? <SectionMessage appearance="success"><Text>Audit report posted to the Jira issue.</Text></SectionMessage> : null}
      {audit ? <>
        <Inline space="space.200" alignBlock="center">
          <Heading as="h3">Readiness Score: {audit.readinessScore}/100</Heading>
          <Lozenge appearance={statusAppearance[audit.status]}>{audit.status.replace('_', ' ')}</Lozenge>
        </Inline>
        <Text>{audit.summary}</Text>
        <Text>{audit.recommendation}</Text>
        {audit.checks.map((check) => (
          <Inline key={check.label} space="space.100" alignBlock="start">
            <Text>{check.passed ? '✓' : '!'}</Text>
            <Stack space="space.050"><Text>{check.label}</Text><Text>{check.detail}</Text></Stack>
          </Inline>
        ))}
        <Inline space="space.100">
          <Button appearance="primary" isDisabled={posting || busy} onClick={postReport}>{posting ? 'Posting…' : 'Post Audit Report to Jira'}</Button>
          <Button isDisabled={busy || posting} onClick={runAudit}>Re-run Audit</Button>
        </Inline>
        <Text>Open Rovo Chat → Release Risk Auditor to ask follow-up questions about this issue.</Text>
      </> : null}
    </Stack>
  );
};

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
