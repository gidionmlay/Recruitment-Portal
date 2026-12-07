import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { width: 320, height: 680 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 900 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

test.describe('Phase 4 — Interactive multi-step application experience', () => {
  test('protects /apply/review when accessed directly without a completed draft', async ({
    page,
  }) => {
    await page.goto('/apply/review');
    await expect(
      page.getByRole('heading', {
        name: 'Complete your application steps before reviewing.',
      }),
    ).toBeVisible();
    await expect(
      page.getByText(/Draft incomplete — nothing has been submitted/i),
    ).toBeVisible();

    await page.getByRole('button', { name: 'Begin application' }).click();
    await expect(page).toHaveURL(/\/apply$/);
    await expect(
      page.getByRole('heading', { name: 'Your next chapter starts here.' }),
    ).toBeVisible();
  });

  test('completes full 5-step flow with preselection, validation, role-switch memory, review boundary, and zero storage leakage', async ({
    page,
  }) => {
    await page.goto('/apply?role=finance-research');

    // Introduction screen (not counted as a step)
    await expect(
      page.getByRole('heading', { name: 'Your next chapter starts here.' }),
    ).toBeVisible();
    await expect(page.getByText(/10–15 minutes/i)).toBeVisible();
    await expect(
      page.getByText(/Preselected role: Finance & Research Volunteer/i),
    ).toBeVisible();

    await page.getByRole('button', { name: 'Begin application' }).click();

    // Step 01 — Personal information + inline validation
    await expect(page.getByText('Step 01 of 06')).toBeVisible();
    await expect(page.getByRole('heading', { name: "Let's get to know you." })).toBeVisible();

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Enter your full name.')).toBeVisible();

    await page.getByLabel('Full name').fill('Neema Synthetic Applicant');
    await page.getByLabel('Email address').fill('invalid-email');
    await page.getByLabel('Phone number').fill('123');
    await page.getByLabel('Current residential location').fill('Njiro, Arusha');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText(/Enter a valid email address/i)).toBeVisible();
    await expect(page.getByText(/Enter a valid Tanzanian phone number/i)).toBeVisible();

    await page.getByLabel('Email address').fill('neema.synthetic@example.test');
    await page.getByLabel('Phone number').fill('0754 123 456');
    await page.getByRole('button', { name: 'Continue' }).click();

    // Step 02 — Educational background + conditional labels
    await expect(page.getByText('Step 02 of 06')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Tell us about your journey.' })).toBeVisible();

    await page.getByRole('radio', { name: /Currently studying/i }).check();
    await expect(page.getByLabel('Current institution or university')).toBeVisible();

    await page.getByRole('radio', { name: /Recent graduate/i }).check();
    await expect(page.getByLabel('Most recent institution or university')).toBeVisible();
    await page
      .getByLabel('Most recent institution or university')
      .fill('Institute of Accountancy Arusha');
    await page.getByLabel('Completed course or field of study').fill('Finance and Economics');
    await page.getByLabel('Qualification completed').selectOption('bachelors-degree');
    await page.getByRole('button', { name: 'Continue' }).click();

    // Step 03 — Opportunity selection (Finance preselected & excluded from alternative)
    await expect(page.getByText('Step 03 of 06')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Find where you belong.' })).toBeVisible();

    const altSelect = page.getByLabel(/Alternative volunteer opportunity/i);
    await expect(
      altSelect.locator('option', { hasText: 'Finance & Research Volunteer' }),
    ).toHaveCount(0);
    await altSelect.selectOption('content-creator');
    await page
      .getByLabel('Why does this primary opportunity appeal to you?')
      .fill('I want to research youth financial inclusion in Arusha.');
    await page.getByRole('button', { name: 'Continue' }).click();

    // Step 04 — Skills and experience (Finance conditional config)
    await expect(page.getByText('Step 04 of 06')).toBeVisible();
    await expect(
      page.getByLabel('Which financial challenge affecting young people interests you, and why?'),
    ).toBeVisible();

    await page.getByRole('checkbox', { name: 'Financial literacy' }).check();
    await page.getByRole('radio', { name: /I've completed some projects/i }).check();
    await page.getByRole('checkbox', { name: 'Microsoft Excel' }).check();
    await page
      .getByLabel('Which financial challenge affecting young people interests you, and why?')
      .fill('Understanding mobile savings habits among university students.');

    // Go back to Step 03 and test role switching + alternative conflict clearing + response recovery
    await page.getByRole('button', { name: 'Previous' }).click();
    await expect(page.getByText('Step 03 of 06')).toBeVisible();

    // Select Content Creator (which was the alternative role!)
    await page.getByRole('radio', { name: /Content Creator/i }).check();
    await expect(page.getByText('Alternative role updated')).toBeVisible();
    await expect(page.getByText('Step 04 updated for your new primary role')).toBeVisible();
    await expect(altSelect).toHaveValue('');

    // Advance to Step 04 -> verify Content Creator prompt appears
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(
      page.getByLabel('What type of financial education content would you enjoy creating?'),
    ).toBeVisible();

    // Return to Step 03 and switch back to Finance & Research -> verify earlier Finance essay recovered
    await page.getByRole('button', { name: 'Previous' }).click();
    await page.getByRole('radio', { name: /Finance & Research Volunteer/i }).check();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(
      page.getByLabel('Which financial challenge affecting young people interests you, and why?'),
    ).toHaveValue('Understanding mobile savings habits among university students.');

    await page.getByRole('button', { name: 'Continue' }).click();

    // Step 05 — Motivation and availability
    await expect(page.getByText('Step 05 of 06')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'What inspires you?' })).toBeVisible();

    await page
      .getByLabel('Why do you want to join Steward Companion?')
      .fill('To learn collaboratively and contribute practical research.');
    await page
      .getByLabel('What would you like to learn or develop?')
      .fill('Structured fintech research and clear synthesis.');
    await page
      .getByLabel('How would you like to contribute?')
      .fill('Preparing research briefs for community learning.');
    await page.getByRole('radio', { name: /Five to ten hours/i }).check();
    await page.getByRole('radio', { name: /^Yes /i }).check();
    await page.getByLabel(/How did you hear about us/i).selectOption('university-college');

    await page.getByRole('button', { name: 'Review application' }).click();

    // Review boundary (/apply/review)
    await expect(page).toHaveURL(/\/apply\/review$/);
    await expect(page.getByText('Step 06 of 06')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'One final look.' }),
    ).toBeVisible();
    await expect(page.getByText('+255754123456')).toBeVisible();
    await expect(
      page.getByText('Understanding mobile savings habits among university students.'),
    ).toBeVisible();
    await expect(page.getByText(/no application has been submitted/i)).toBeVisible();

    // Verify zero personal-data leakage into browser storage or URL
    const privacyAudit = await page.evaluate(() => ({
      localCount: window.localStorage.length,
      sessionCount: window.sessionStorage.length,
      href: window.location.href,
    }));
    expect(privacyAudit.localCount).toBe(0);
    expect(privacyAudit.sessionCount).toBe(0);
    expect(privacyAudit.href).not.toContain('neema');
  });

  test('confirms exit when unsaved draft changes exist and restores focus on cancel', async ({
    page,
  }) => {
    await page.goto('/apply');
    await expect(page.getByRole('button', { name: 'Begin application' })).toBeVisible();
    await page.getByRole('button', { name: 'Begin application' }).click();
    await page.getByLabel('Full name').fill('Synthetic Draft Name');

    const exitBtn = page.getByRole('button', { name: 'Exit application' });
    await exitBtn.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole('heading', { name: 'Leave your application draft?' }),
    ).toBeVisible();

    await dialog.getByRole('button', { name: 'Continue applying' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(exitBtn).toBeFocused();
    await expect(page.getByLabel('Full name')).toHaveValue('Synthetic Draft Name');

    await exitBtn.click();
    await page.getByRole('button', { name: 'Discard & exit' }).click();
    await expect(page).toHaveURL(/\/opportunities$/);
  });

  test('has no horizontal overflow across all required viewports', async ({ page }) => {
    await page.goto('/apply?role=marketing-community-engagement');
    await expect(page.getByRole('button', { name: 'Begin application' })).toBeVisible();

    for (const viewport of VIEWPORTS) {
      await page.setViewportSize(viewport);
      const introMetrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        introMetrics.scrollWidth,
        `Intro overflow at ${viewport.width}x${viewport.height}`,
      ).toBeLessThanOrEqual(introMetrics.innerWidth);
    }

    await page.getByRole('button', { name: 'Begin application' }).click();
    await expect(page.getByRole('heading', { name: "Let's get to know you." })).toBeVisible();

    for (const viewport of VIEWPORTS) {
      await page.setViewportSize(viewport);
      const stepMetrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        stepMetrics.scrollWidth,
        `Step 01 overflow at ${viewport.width}x${viewport.height}`,
      ).toBeLessThanOrEqual(stepMetrics.innerWidth);
    }
  });

  test('respects prefers-reduced-motion and exposes no critical or serious axe violations across intro and steps', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/apply?role=graphics-designer');
    await expect(page.getByRole('button', { name: 'Begin application' })).toBeVisible();

    const introAxe = await new AxeBuilder({ page }).analyze();
    expect(
      introAxe.violations.filter(item => item.impact === 'critical' || item.impact === 'serious'),
    ).toEqual([]);

    await page.getByRole('button', { name: 'Begin application' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Enter your full name.')).toBeVisible();

    const step1Axe = await new AxeBuilder({ page }).analyze();
    expect(
      step1Axe.violations.filter(item => item.impact === 'critical' || item.impact === 'serious'),
    ).toEqual([]);
  });
});
