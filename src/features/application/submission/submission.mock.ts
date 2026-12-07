import { mapServerFields } from './submission.service';
import type {
  MockScenario,
  SubmissionResult,
  SubmissionService,
} from './submission.types';

/** Development only. No network, logs, storage, or actual recruitment receipt. */
export function createMockSubmissionService(
  scenario: MockScenario,
): SubmissionService {
  const accepted = new Map<string, SubmissionResult>();
  return {
    source: 'mock',
    async submit(request, key) {
      if (!import.meta.env.DEV)
        return { status: 'rejected', reason: 'unavailable' };
      if (accepted.has(key)) return accepted.get(key)!;
      if (scenario === 'delayed')
        await new Promise((resolve) => setTimeout(resolve, 1800));
      switch (scenario) {
        case 'validation-error':
          return {
            status: 'validation-error',
            issues: mapServerFields([
              'personal.email',
              'experience.roleQuestionAnswer',
            ]),
          };
        case 'network-error':
          return { status: 'rejected', reason: 'network-not-sent' };
        case 'uncertain':
          return { status: 'uncertain' };
        case 'recruitment-closed':
          return { status: 'recruitment-closed' };
        case 'rejected':
          return { status: 'rejected', reason: 'declined' };
        case 'unexpected':
          throw new Error('Synthetic transport exception');
        default: {
          const result: SubmissionResult = {
            status: 'accepted',
            receipt: {
              source: 'mock',
              reference: `DEMO-${key}`,
              receivedAt: new Date().toISOString(),
              primaryRoleSlug: request.application.opportunity.primaryRoleSlug,
              status: 'received',
            },
          };
          accepted.set(key, result);
          return result;
        }
      }
    },
  };
}
