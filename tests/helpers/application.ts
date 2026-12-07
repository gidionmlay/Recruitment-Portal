import { roleQuestionsConfig } from '../../src/features/application/roleQuestions.config';
import type { ApprovedOpportunitySlug } from '../../src/mocks/opportunities';
import { expect, type Page } from '@playwright/test';
export async function completeApplication(
  page: Page,
  longAnswer = false,
  roleSlug: ApprovedOpportunitySlug = 'finance-research',
) {
  const role = roleQuestionsConfig[roleSlug];
  await page.goto(`/apply?role=${roleSlug}`);
  await page.getByRole('button', { name: 'Begin application' }).click();
  await page.getByLabel('Full name').fill('Neema Synthetic Applicant');
  await page.getByLabel('Email address').fill('neema@example.test');
  await page.getByLabel('Phone number').fill('0754 123 456');
  await page
    .getByLabel('Current residential location')
    .fill('Synthetic Arusha');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: /Recent graduate/i }).check();
  await page
    .getByLabel('Most recent institution or university')
    .fill('Synthetic College');
  await page.getByLabel('Completed course or field of study').fill('Economics');
  await page
    .getByLabel('Qualification completed')
    .selectOption('bachelors-degree');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page
    .getByLabel('Why does this primary opportunity appeal to you?')
    .fill('I want to make financial knowledge easier to understand.');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page
    .getByRole('checkbox', { name: role.suggestedSkills[0], exact: true })
    .check();
  await page
    .getByRole('radio', { name: /I've completed some projects/ })
    .check();
  await page
    .getByRole('checkbox', { name: role.suggestedTools[0], exact: true })
    .check();
  await page
    .getByLabel(role.questionPrompt)
    .fill(
      'I am interested in student savings.\nI would explore their everyday choices.',
    );
  if (longAnswer)
    await page
      .getByLabel(/Portfolio or work sample URL/)
      .fill(`https://example.test/${'portfolio'.repeat(45)}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page
    .getByLabel('Why do you want to join Steward Companion?')
    .fill(longAnswer ? 'Learn together.\n'.repeat(80) : 'Learn together.');
  await page
    .getByLabel('What would you like to learn or develop?')
    .fill('Research and clear writing.');
  await page
    .getByLabel('How would you like to contribute?')
    .fill('Prepare accessible learning materials.');
  await page.getByRole('radio', { name: /Five to ten hours/ }).check();
  await page.getByRole('radio', { name: /^Yes / }).check();
  await page.getByRole('button', { name: 'Review application' }).click();
  await expect(
    page.getByRole('heading', { name: 'One final look.' }),
  ).toBeVisible();
}
export async function enableSimulation(page: Page, scenario = 'accepted') {
  await page
    .getByText('Development simulation · synthetic data only', { exact: true })
    .click();
  await page
    .getByLabel('Enable simulation using synthetic information')
    .check();
  await page
    .getByRole('combobox', { name: 'Mock response', exact: true })
    .selectOption(scenario);
}
export async function acknowledge(page: Page) {
  for (const key of ['voluntary', 'accurate', 'privacy'])
    await page.locator(`#declaration-${key}`).check();
}
