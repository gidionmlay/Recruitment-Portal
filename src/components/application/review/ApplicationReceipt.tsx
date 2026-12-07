import { useState } from 'react';
import { Copy } from 'lucide-react';
import { Button } from '../../ui/Button';
import { mockOpportunities } from '../../../mocks/opportunities';
import type { AcceptedReceipt } from '../../../features/application/submission/submission.types';

export function ApplicationReceipt({ receipt }: { receipt: AcceptedReceipt }) {
  const [copyStatus, setCopyStatus] = useState('');
  return (
    <section className="application-receipt" aria-labelledby="receipt-heading">
      <h2 id="receipt-heading">
        {receipt.source === 'mock'
          ? 'Your demonstration receipt'
          : 'Your application receipt'}
      </h2>
      <dl>
        <div>
          <dt>
            {receipt.source === 'mock'
              ? 'Demo reference'
              : 'Application reference'}
          </dt>
          <dd className="receipt-reference">{receipt.reference}</dd>
        </div>
        <div>
          <dt>Primary opportunity</dt>
          <dd>
            {
              mockOpportunities.find((r) => r.slug === receipt.primaryRoleSlug)
                ?.title
            }
          </dd>
        </div>
        <div>
          <dt>
            {receipt.source === 'mock' ? 'Simulation date' : 'Submission date'}
          </dt>
          <dd>
            <time dateTime={receipt.receivedAt}>
              {new Intl.DateTimeFormat('en-GB', {
                dateStyle: 'long',
                timeStyle: 'short',
                timeZone: 'Africa/Dar_es_Salaam',
              }).format(new Date(receipt.receivedAt))}{' '}
              (EAT)
            </time>
          </dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            {receipt.source === 'mock'
              ? 'Simulated receipt — not submitted'
              : 'Received — awaiting review'}
          </dd>
        </div>
      </dl>
      {receipt.reference &&
        typeof navigator.clipboard?.writeText === 'function' && (
          <Button
            variant="quiet"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(receipt.reference);
                setCopyStatus('Reference copied.');
              } catch {
                setCopyStatus(
                  'Could not copy automatically. Select and copy the reference above.',
                );
              }
            }}
          >
            <Copy aria-hidden="true" />
            Copy {receipt.source === 'mock' ? 'demo ' : ''}reference
          </Button>
        )}
      <p role="status" className="ap-hint">
        {copyStatus}
      </p>
    </section>
  );
}
