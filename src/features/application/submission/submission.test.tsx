import { act, renderHook, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ApplicationProvider } from '../ApplicationProvider';
import { useApplicationFlow } from '../application.context';
import { ApplicationReview } from '../../../components/application/review/ApplicationReview';
import { validateCompleteApplicationDraft } from '../application.schemas';
import { mockOpportunities } from '../../../mocks/opportunities';
import { createMockSubmissionService } from './submission.mock';
import { syntheticDraft } from './submission.fixture';
import {
  mapServerFields,
  productionSubmissionService,
  validateSubmission,
} from './submission.service';
import type {
  MockScenario,
  SubmissionResult,
  SubmissionService,
} from './submission.types';
import { useApplicationSubmission } from './useApplicationSubmission';

const declarations = { voluntary: true, accurate: true, privacy: true };
function request() {
  const validation = validateSubmission(syntheticDraft(), declarations, 'DEMO');
  if (!validation.success) throw new Error('Invalid synthetic fixture');
  return validation.request;
}
describe('Consolidated Phase 5 validation', () => {
  it('collects all invalid steps and declarations and strips inactive/UI data', () => {
    const draft = syntheticDraft();
    const normalized = request();
    expect(normalized.application.personal.phone).toBe('+255754123456');
    expect(JSON.stringify(normalized)).not.toMatch(
      /INACTIVE|currentStep|roleExperienceBySlug/,
    );
    draft.personal.email = 'invalid';
    draft.education.institution = '';
    draft.motivation.whyJoin = '';
    const result = validateSubmission(
      draft,
      { voluntary: false, accurate: false, privacy: false },
      '',
    );
    expect(result.success).toBe(false);
    if (!result.success)
      expect(new Set(result.issues.map((i) => i.step))).toEqual(
        new Set([1, 2, 5, 6]),
      );
  });
  it('rejects same roles, unavailable roles, stale role suggestions and missing active answers', () => {
    const draft = syntheticDraft();
    draft.opportunity.alternativeRoleSlug = 'finance-research';
    expect(validateSubmission(draft, declarations, 'DEMO').success).toBe(false);
    draft.opportunity.alternativeRoleSlug = '';
    const role = mockOpportunities.find((r) => r.slug === 'finance-research')!;
    const status = role.availabilityStatus;
    try {
      role.availabilityStatus = 'closed';
      expect(validateSubmission(draft, declarations, 'DEMO').success).toBe(
        false,
      );
    } finally {
      role.availabilityStatus = status;
    }
    draft.roleExperienceBySlug['finance-research']!.selectedSkills = [
      'Camera operation',
    ];
    expect(validateSubmission(draft, declarations, 'DEMO').success).toBe(false);
    delete draft.roleExperienceBySlug['finance-research'];
    expect(validateCompleteApplicationDraft(draft).firstInvalidStep).toBe(4);
  });
  it('maps only known server fields and never echoes raw messages', () => {
    expect(
      mapServerFields([
        'personal.email',
        'experience.roleQuestionAnswer',
        'private.internal',
      ]),
    ).toEqual([
      { field: 'personal.email', message: 'Please review email.', step: 1 },
      {
        field: 'experience.roleQuestionAnswer',
        message: 'Please review role question answer.',
        step: 4,
      },
      {
        field: 'application',
        message:
          'The service could not validate the application. Please review your responses.',
        step: 6,
      },
    ]);
  });
  it('renders every normalized response with optional fallback and multiline text', () => {
    render(
      <ApplicationReview
        payload={request().application}
        onEdit={() => {}}
        disabled={false}
      />,
    );
    expect(screen.getAllByRole('button', { name: /^Edit / })).toHaveLength(5);
    expect(screen.getAllByText('Not provided')).toHaveLength(3);
    expect(screen.queryByText(/INACTIVE/)).not.toBeInTheDocument();
    expect(
      screen.getByText(/I am interested in student savings/).textContent,
    ).toContain('\n');
    expect(
      screen.getByText('Financial literacy · Interviewing'),
    ).toBeInTheDocument();
  });
});
describe('Typed service scenarios', () => {
  it.each<[MockScenario, string]>([
    ['accepted', 'accepted'],
    ['delayed', 'accepted'],
    ['validation-error', 'validation-error'],
    ['network-error', 'rejected'],
    ['uncertain', 'uncertain'],
    ['recruitment-closed', 'recruitment-closed'],
    ['rejected', 'rejected'],
  ])('%s returns %s', async (scenario, expected) => {
    const result = await createMockSubmissionService(scenario).submit(
      request(),
      'synthetic-key',
    );
    expect(result.status).toBe(expected);
    if (result.status === 'accepted')
      expect(result.receipt.reference).toBe('DEMO-synthetic-key');
  });
  it('production remains unavailable and mock acceptance is idempotent', async () => {
    expect(await productionSubmissionService.submit(request(), 'key')).toEqual({
      status: 'rejected',
      reason: 'unavailable',
    });
    const service = createMockSubmissionService('accepted');
    expect(await service.submit(request(), 'key')).toEqual(
      await service.submit(request(), 'key'),
    );
  });
});
describe('Submission lifecycle', () => {
  it('prevents duplicates while pending and locks acceptance, clearing the draft once', async () => {
    let resolve!: (result: SubmissionResult) => void;
    const submit = vi.fn(
      () =>
        new Promise<SubmissionResult>((r) => {
          resolve = r;
        }),
    );
    const onAccepted = vi.fn();
    const { result } = renderHook(() =>
      useApplicationSubmission(syntheticDraft(), onAccepted),
    );
    act(() => result.current.setDeclarations(declarations));
    let pending!: Promise<void>;
    act(() => {
      pending = result.current.submit({ source: 'mock', submit });
      void result.current.submit({ source: 'mock', submit });
    });
    expect(result.current.state.status).toBe('submitting');
    expect(submit).toHaveBeenCalledTimes(1);
    await act(async () => {
      resolve({
        status: 'accepted',
        receipt: {
          source: 'mock',
          reference: 'DEMO-test',
          receivedAt: new Date().toISOString(),
          primaryRoleSlug: 'finance-research',
          status: 'received',
        },
      });
      await pending;
    });
    expect(result.current.state.status).toBe('accepted');
    expect(onAccepted).toHaveBeenCalledTimes(1);
    expect(result.current.declarations.accurate).toBe(false);
    await act(() => result.current.submit({ source: 'mock', submit }));
    expect(submit).toHaveBeenCalledTimes(1);
  });
  it('reuses a key for confirmed failure retries, and changes it with the payload', async () => {
    const submit = vi.fn<SubmissionService['submit']>(async () => ({
      status: 'rejected',
      reason: 'network-not-sent',
    }));
    const draft = syntheticDraft();
    const { result, rerender } = renderHook(
      ({ value }) => useApplicationSubmission(value, () => {}),
      { initialProps: { value: draft } },
    );
    act(() => result.current.setDeclarations(declarations));
    await act(() => result.current.submit({ source: 'mock', submit }));
    await act(() => result.current.submit({ source: 'mock', submit }));
    expect(submit.mock.calls[0]![1]).toBe(submit.mock.calls[1]![1]);
    rerender({
      value: {
        ...draft,
        personal: { ...draft.personal, location: 'Another synthetic location' },
      },
    });
    await act(() => result.current.submit({ source: 'mock', submit }));
    expect(submit.mock.calls[2]![1]).not.toBe(submit.mock.calls[1]![1]);
  });
  it.each(['uncertain', 'throw', 'invalid-receipt'] as const)(
    'locks %s and never retries or clears draft',
    async (scenario) => {
      const submit = vi.fn<SubmissionService['submit']>(async () => {
        if (scenario === 'throw') throw new Error('internal details');
        if (scenario === 'invalid-receipt')
          return {
            status: 'accepted',
            receipt: {
              source: 'mock',
              reference: '',
              receivedAt: 'bad-date',
              primaryRoleSlug: 'finance-research',
              status: 'received',
            },
          };
        return { status: 'uncertain' };
      });
      const onAccepted = vi.fn();
      const { result } = renderHook(() =>
        useApplicationSubmission(syntheticDraft(), onAccepted),
      );
      act(() => result.current.setDeclarations(declarations));
      await act(() => result.current.submit({ source: 'mock', submit }));
      expect(result.current.state.status).toBe('uncertain');
      act(() => result.current.reset());
      await act(() => result.current.submit({ source: 'mock', submit }));
      expect(submit).toHaveBeenCalledTimes(1);
      expect(onAccepted).not.toHaveBeenCalled();
    },
  );
  it('validates before calling a service', async () => {
    const submit = vi.fn();
    const { result } = renderHook(() =>
      useApplicationSubmission(syntheticDraft(), () => {}),
    );
    await act(() => result.current.submit({ source: 'mock', submit }));
    expect(result.current.state.status).toBe('validation-error');
    expect(submit).not.toHaveBeenCalled();
  });
  it('restores a whole review edit transaction, then removes all sensitive state after acceptance', async () => {
    const { result } = renderHook(useApplicationFlow, {
      wrapper: ApplicationProvider,
    });
    const draft = syntheticDraft();
    act(() => {
      result.current.updatePersonal(draft.personal);
      result.current.updateEducation(draft.education);
      result.current.updateOpportunity(draft.opportunity);
      result.current.updateExperience(
        'finance-research',
        draft.commonExperience,
        draft.roleExperienceBySlug['finance-research']!,
      );
      result.current.updateMotivation(draft.motivation);
    });
    act(() => result.current.beginReviewEdit(3));
    act(() =>
      result.current.updateOpportunity({
        ...draft.opportunity,
        primaryRoleSlug: 'videographer',
      }),
    );
    act(() => result.current.cancelReviewEdit());
    expect(result.current.state.opportunity.primaryRoleSlug).toBe(
      'finance-research',
    );
    expect(result.current.state.personal).toEqual(draft.personal);
    act(() => result.current.submission.setDeclarations(declarations));
    await act(() =>
      result.current.submission.submit(createMockSubmissionService('accepted')),
    );
    expect(result.current.submission.state.status).toBe('accepted');
    expect(result.current.state.personal.email).toBe('');
    expect(result.current.state.roleExperienceBySlug).toEqual({});
    expect(result.current.hasUnsavedChanges).toBe(false);
    expect(result.current.isReviewEditing).toBe(false);
  });
});
