import type { ApplicationFlowState } from '../application.types';
/** Synthetic test data. Never loaded by the application UI. */
export function syntheticDraft(): ApplicationFlowState {
  return {
    hasStarted: true,
    currentStep: 5,
    personal: {
      fullName: 'Neema Synthetic Applicant',
      email: 'neema@example.test',
      phone: '0754 123 456',
      location: 'Synthetic Arusha',
    },
    education: {
      academicStatus: 'recent-graduate',
      institution: 'Synthetic College',
      fieldOfStudy: 'Economics',
      educationLevel: 'bachelors-degree',
    },
    opportunity: {
      primaryRoleSlug: 'finance-research',
      alternativeRoleSlug: '',
      primaryRoleReason:
        'I want to make financial knowledge easier to understand.',
    },
    commonExperience: {
      experienceLevel: 'completed-projects',
      portfolioUrl: '',
    },
    roleExperienceBySlug: {
      'finance-research': {
        selectedSkills: ['Financial literacy'],
        customSkills: ['Interviewing'],
        selectedTools: ['Microsoft Excel'],
        customTools: [],
        noToolsExperience: false,
        roleQuestionAnswer:
          'I am interested in student savings.\nI would explore their everyday choices.',
      },
      'content-creator': {
        selectedSkills: ['Storytelling'],
        customSkills: [],
        selectedTools: ['Notion'],
        customTools: [],
        noToolsExperience: false,
        roleQuestionAnswer: 'INACTIVE RESPONSE MUST NOT APPEAR',
      },
    },
    motivation: {
      whyJoin: 'Learn together.',
      learnDevelop: 'Research and clear writing.',
      contribute: 'Prepare accessible learning materials.',
      weeklyAvailability: '5-to-10-hours',
      hybridAvailability: 'yes',
      referralSource: '',
    },
    appliedPreselectionSlug: null,
    userModifiedPrimaryRole: true,
  };
}
