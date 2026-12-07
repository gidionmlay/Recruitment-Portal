import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import { APPROVED_OPPORTUNITY_SLUGS, mockOpportunities } from '../../mocks/opportunities';
import { ApplicationPage } from '../../pages/ApplicationPage';
import type { Opportunity } from '../../types/recruitment';
import { ApplicationProvider } from './ApplicationProvider';
import {
  opportunityStepSchema,
  personalStepSchema,
  validateCompleteApplicationDraft,
} from './application.schemas';
import type { ApplicationFlowState } from './application.types';
import { isValidApplicantPhone, normalizePhoneNumber } from './phone.utils';
import { roleQuestionsConfig } from './roleQuestions.config';

describe('Phase 4 telephone validation and normalization', () => {
  it('accepts and normalizes Tanzanian numbers across networks into E.164', () => {
    expect(isValidApplicantPhone('0712 345 678')).toBe(true);
    expect(normalizePhoneNumber('0712 345 678')).toBe('+255712345678');

    expect(isValidApplicantPhone('0688-111-222')).toBe(true);
    expect(normalizePhoneNumber('0688-111-222')).toBe('+255688111222');

    expect(isValidApplicantPhone('0622999888')).toBe(true);
    expect(normalizePhoneNumber('0622999888')).toBe('+255622999888');

    expect(isValidApplicantPhone('255 754 123 456')).toBe(true);
    expect(normalizePhoneNumber('255 754 123 456')).toBe('+255754123456');

    expect(isValidApplicantPhone('+255 784 000 111')).toBe(true);
    expect(normalizePhoneNumber('+255 784 000 111')).toBe('+255784000111');
  });

  it('rejects malformed or non-telephone inputs', () => {
    expect(isValidApplicantPhone('')).toBe(false);
    expect(isValidApplicantPhone('12345')).toBe(false);
    expect(isValidApplicantPhone('+25571234')).toBe(false);
    expect(isValidApplicantPhone('abc-def-ghij')).toBe(false);
  });
});

describe('Phase 4 schemas, conditional role configs, and normalized payload', () => {
  it('defines role-specific skills, tools, and question prompts for all five approved slugs', () => {
    for (const slug of APPROVED_OPPORTUNITY_SLUGS) {
      const cfg = roleQuestionsConfig[slug];
      expect(cfg.suggestedSkills.length).toBeGreaterThanOrEqual(6);
      expect(cfg.suggestedTools.length).toBeGreaterThanOrEqual(4);
      expect(cfg.questionPrompt.length).toBeGreaterThan(15);
    }
  });

  it('supports realistic human names and rejects invalid emails or matching primary/alternative roles', () => {
    expect(
      personalStepSchema.safeParse({
        fullName: "Neema O'Connor-Mwakasege",
        email: 'neema.synthetic@example.test',
        phone: '0754 123 456',
        location: 'Njiro, Arusha',
      }).success,
    ).toBe(true);

    expect(
      personalStepSchema.safeParse({
        fullName: 'Neema Mwakasege',
        email: 'not-an-email',
        phone: '0754 123 456',
        location: 'Arusha',
      }).success,
    ).toBe(false);

    expect(
      opportunityStepSchema.safeParse({
        primaryRoleSlug: 'graphics-designer',
        alternativeRoleSlug: 'graphics-designer',
        primaryRoleReason: 'Synthetic reason.',
      }).success,
    ).toBe(false);
  });

  it('excludes inactive role answers from the final normalized payload when primary role switched', () => {
    const state: ApplicationFlowState = {
      hasStarted: true,
      currentStep: 5,
      personal: {
        fullName: 'Baraka Synthetic',
        email: 'baraka@example.test',
        phone: '0713 222 333',
        location: 'Sakina, Arusha',
      },
      education: {
        academicStatus: 'recent-graduate',
        institution: 'Institute of Accountancy Arusha',
        fieldOfStudy: 'Economics',
        educationLevel: 'bachelors-degree',
      },
      opportunity: {
        primaryRoleSlug: 'content-creator',
        alternativeRoleSlug: 'finance-research',
        primaryRoleReason: 'Love explaining financial ideas through clear writing.',
      },
      commonExperience: {
        experienceLevel: 'completed-projects',
        portfolioUrl: 'https://example.test/portfolio',
      },
      roleExperienceBySlug: {
        'finance-research': {
          selectedSkills: ['Financial analysis'],
          customSkills: [],
          selectedTools: ['Power BI'],
          customTools: [],
          noToolsExperience: false,
          roleQuestionAnswer: 'STALE FINANCE ANSWER THAT MUST NOT LEAK',
        },
        'content-creator': {
          selectedSkills: ['Storytelling', 'Copywriting'],
          customSkills: ['Swahili financial explainers'],
          selectedTools: [],
          customTools: [],
          noToolsExperience: true,
          roleQuestionAnswer: 'Short practical guides on student budgeting.',
        },
      },
      motivation: {
        whyJoin: 'Synthetic motivation.',
        learnDevelop: 'Synthetic learning goal.',
        contribute: 'Synthetic contribution.',
        weeklyAvailability: '5-to-10-hours',
        hybridAvailability: 'yes',
        referralSource: 'university-college',
      },
      appliedPreselectionSlug: null,
      userModifiedPrimaryRole: true,
    };

    const summary = validateCompleteApplicationDraft(state);
    expect(summary.isComplete).toBe(true);
    expect(summary.payload?.personal.phone).toBe('+255713222333');
    expect(summary.payload?.experience.roleQuestionId).toBe('content-creator');
    expect(summary.payload?.experience.roleQuestionAnswer).toBe(
      'Short practical guides on student budgeting.',
    );
    expect(JSON.stringify(summary.payload)).not.toContain('STALE FINANCE ANSWER');
    expect(summary.payload?.experience.tools).toEqual([]);
    expect(summary.payload?.experience.noToolsExperience).toBe(true);
  });
});

describe('ApplicationPage role preselection safeguards', () => {
  it('does not preselect a closed opportunity and informs the applicant calmly', () => {
    const withClosedFinance: Opportunity[] = mockOpportunities.map(role =>
      role.slug === 'finance-research' ? { ...role, availabilityStatus: 'closed' } : role,
    );

    render(
      <ApplicationProvider>
        <MemoryRouter initialEntries={['/apply?role=finance-research']}>
          <Routes>
            <Route
              path="/apply"
              element={<ApplicationPage opportunities={withClosedFinance} />}
            />
          </Routes>
        </MemoryRouter>
      </ApplicationProvider>,
    );

    expect(
      screen.getByText(/Finance & Research Volunteer is currently closed/i),
    ).toBeInTheDocument();
  });

  it('handles unknown or unapproved ?role= parameters safely without crashing', async () => {
    const user = userEvent.setup();
    render(
      <ApplicationProvider>
        <MemoryRouter initialEntries={['/apply?role=software-developer']}>
          <Routes>
            <Route path="/apply" element={<ApplicationPage />} />
          </Routes>
        </MemoryRouter>
      </ApplicationProvider>,
    );

    expect(
      screen.getByText(/Requested role link could not be preselected/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Begin application' }));
    expect(
      screen.getByRole('heading', { name: "Let's get to know you." }),
    ).toBeInTheDocument();
  });
});

