import { useRef, useState } from 'react';
import {
  productionSubmissionService,
  receiptSchema,
  validateSubmission,
} from './submission.service';
import type {
  Declarations,
  Draft,
  MockScenario,
  SubmissionRequest,
  SubmissionService,
  SubmissionState,
} from './submission.types';

const emptyDeclarations = (): Declarations => ({
  voluntary: false,
  accurate: false,
  privacy: false,
});
export function useApplicationSubmission(draft: Draft, onAccepted: () => void) {
  const [state, setState] = useState<SubmissionState>({ status: 'idle' });
  const [declarations, setDeclarations] =
    useState<Declarations>(emptyDeclarations);
  const [scenario, setScenario] = useState<MockScenario>('accepted');
  const [demoEnabled, setDemoEnabled] = useState(false);
  const locked = useRef(false);
  const attempt = useRef<{
    fingerprint: string;
    key: string;
    request: SubmissionRequest;
  } | null>(null);
  const busy = state.status === 'validating' || state.status === 'submitting';
  const frozen =
    busy || state.status === 'uncertain' || state.status === 'accepted';

  async function submit(serviceOverride?: SubmissionService) {
    if (
      locked.current ||
      state.status === 'recruitment-closed' ||
      (!serviceOverride && (!import.meta.env.DEV || !demoEnabled))
    )
      return;
    locked.current = true;
    setState({ status: 'validating' });
    const validation = validateSubmission(
      draft,
      declarations,
      import.meta.env.DEV ? 'DEMO-NOTICE-UNAPPROVED' : '',
    );
    if (!validation.success) {
      setState({ status: 'validation-error', issues: validation.issues });
      locked.current = false;
      return;
    }
    const fingerprint = JSON.stringify(validation.request);
    if (attempt.current?.fingerprint !== fingerprint) {
      attempt.current = {
        fingerprint,
        key: crypto.randomUUID(),
        request: validation.request,
      };
    }
    setState({ status: 'submitting' });
    try {
      const service =
        serviceOverride ??
        (import.meta.env.DEV
          ? (await import('./submission.mock')).createMockSubmissionService(
              scenario,
            )
          : productionSubmissionService);
      // Production submission is deliberately unavailable, including injected adapters.
      if (!import.meta.env.DEV || service.source !== 'mock') {
        setState({ status: 'rejected', reason: 'unavailable' });
        locked.current = false;
        return;
      }
      const result = await service.submit(
        attempt.current.request,
        attempt.current.key,
      );
      if (result.status === 'accepted') {
        const receipt = receiptSchema.safeParse(result.receipt);
        if (
          !receipt.success ||
          receipt.data.source !== service.source ||
          receipt.data.primaryRoleSlug !==
            validation.request.application.opportunity.primaryRoleSlug
        ) {
          setState({ status: 'uncertain' });
          return;
        }
        setState({ status: 'accepted', receipt: receipt.data });
        attempt.current = null;
        setDeclarations(emptyDeclarations());
        onAccepted();
      } else {
        setState(result);
        locked.current = result.status === 'uncertain';
      }
    } catch {
      // A thrown transport error cannot establish that the server did not receive it.
      setState({ status: 'uncertain' });
    }
  }
  function reviewChanged(primaryRoleChanged = false) {
    if (locked.current) return;
    setDeclarations(emptyDeclarations());
    if (state.status !== 'recruitment-closed' || primaryRoleChanged)
      setState({ status: 'idle' });
  }
  function reset() {
    // Never unlock an in-flight or uncertain logical submission by navigating away.
    if (locked.current) return;
    attempt.current = null;
    setDeclarations(emptyDeclarations());
    setState({ status: 'idle' });
  }
  return {
    state,
    declarations,
    setDeclarations,
    scenario,
    setScenario,
    demoEnabled,
    setDemoEnabled,
    busy,
    frozen,
    submit,
    reset,
    reviewChanged,
  };
}
