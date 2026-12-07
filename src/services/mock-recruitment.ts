import { applicationSchema } from '../schemas/application';
import { mockOpportunities } from '../mocks/opportunities';
import type { RecruitmentService } from '../types/recruitment';

export type MockScenario = 'simulated' | 'validation-error' | 'unavailable' | 'error';
export function createMockRecruitmentService(scenario: MockScenario = 'simulated', delayMs = 500): RecruitmentService {
  return {
    async listOpportunities() { return structuredClone(mockOpportunities); },
    async getOpportunity(slug) {
      if (scenario === 'error') {
        throw new Error('Simulated opportunity retrieval error.');
      }
      return structuredClone(mockOpportunities.find(role => role.slug === slug));
    },
    async getAvailability() {
      return { source: 'mock', status: scenario === 'unavailable' ? 'closed' : 'preview-only', message: '[Placeholder] Recruitment availability is unconfirmed.' };
    },
    async submitApplication(application) {
      // No fetch, logging, storage, or production success result. Payload stays in memory.
      await new Promise<void>(resolve => setTimeout(resolve, delayMs));
      const parsed = applicationSchema.safeParse(application);
      if (!parsed.success) return {
        kind: 'validation-error', message: 'Check the sample responses.',
        fields: Object.fromEntries(parsed.error.issues.map(issue => [issue.path.join('.'), issue.message])),
      };
      if (scenario === 'validation-error') return { kind: 'validation-error', message: '[Placeholder] Simulated field error.', fields: { email: 'Check the sample email address.' } };
      if (scenario === 'unavailable') return { kind: 'unavailable', message: '[Placeholder] Simulated closed recruitment. Nothing was sent.' };
      if (scenario === 'error') return { kind: 'error', message: '[Placeholder] Simulated connection error. Nothing was sent. Try the preview again.' };
      return { kind: 'simulated', reference: 'DEMO-NOT-SUBMITTED', message: 'Simulation complete. No application was sent or received.' };
    },
  };
}
