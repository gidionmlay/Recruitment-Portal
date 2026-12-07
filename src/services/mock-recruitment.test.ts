import { describe, expect, it, vi } from 'vitest';
import { applicationSchema } from '../schemas/application';
import { syntheticApplication } from '../mocks/fixture';
import { createMockRecruitmentService } from './mock-recruitment';

describe('application boundary', () => {
  it('accepts the synthetic fixture and rejects matching primary and alternative roles', () => {
    expect(applicationSchema.safeParse(syntheticApplication).success).toBe(true);
    const invalid = applicationSchema.safeParse({ ...syntheticApplication, alternativeRole: syntheticApplication.primaryRole });
    expect(invalid.success).toBe(false);
  });

  it('returns a visibly simulated reference without making network calls', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const result = await createMockRecruitmentService('simulated', 0).submitApplication(syntheticApplication);
    expect(result).toMatchObject({ kind: 'simulated', reference: 'DEMO-NOT-SUBMITTED' });
    expect(result.message).toContain('No application was sent');
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it.each(['validation-error', 'unavailable', 'error'] as const)('keeps %s distinct from success', async scenario => {
    const result = await createMockRecruitmentService(scenario, 0).submitApplication(syntheticApplication);
    expect(result.kind).toBe(scenario);
  });

  it('lists exactly the five supplied positions', async () => {
    const roles = await createMockRecruitmentService().listOpportunities();
    expect(roles.map(role => role.title)).toEqual([
      'Marketing & Community Engagement Volunteer', 'Finance & Research Volunteer',
      'Graphics Designer', 'Content Creator', 'Videographer',
    ]);
    expect(roles.every(role => role.source === 'mock')).toBe(true);
  });
});
