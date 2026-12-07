import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import {
  completeApplication,
  enableSimulation,
  acknowledge,
} from './helpers/application';

const widths = [320, 375, 390, 768, 1024, 1440, 1920];
test.describe('Phase 5 review and confirmation', () => {
  test.setTimeout(60000);
  test('edits every section, cancels without loss and revalidates role-dependent answers', async ({
    page,
  }) => {
    test.setTimeout(120000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await completeApplication(page);
    for (const title of [
      'personal information',
      'educational background',
      'opportunity selection',
      'skills and experience',
      'motivation and availability',
    ]) {
      await page
        .getByRole('button', { name: `Edit ${title}`, exact: true })
        .click();
      await expect(
        page.getByRole('button', { name: 'Save changes' }),
      ).toBeVisible();
      await page.getByRole('button', { name: 'Save changes' }).click();
      await expect(
        page.getByRole('heading', { name: 'One final look.' }),
      ).toBeVisible();
    }
    await page
      .getByRole('button', { name: 'Edit personal information' })
      .click();
    await page.getByLabel('Full name').fill('Discard This Change');
    await page.getByRole('button', { name: 'Cancel edits' }).click();
    await expect(
      page.getByText('Neema Synthetic Applicant', { exact: true }),
    ).toBeVisible();
    await expect(page.getByText('Discard This Change')).toHaveCount(0);
    await page
      .getByRole('button', { name: 'Edit personal information' })
      .click();
    await page.getByLabel('Full name').fill('Updated Synthetic Applicant');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(
      page.getByText('Updated Synthetic Applicant', { exact: true }),
    ).toBeVisible();
    await page
      .getByRole('button', { name: 'Edit opportunity selection' })
      .click();
    await page.getByRole('radio', { name: /Content Creator/ }).check();
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(
      page.getByLabel(
        'What type of financial education content would you enjoy creating?',
      ),
    ).toBeVisible();
    await expect(
      page.getByLabel(
        'What type of financial education content would you enjoy creating?',
      ),
    ).toHaveValue('');
    await page.getByRole('button', { name: 'Cancel edits' }).click();
    await expect(
      page.getByText('Finance & Research Volunteer', { exact: true }),
    ).toBeVisible();
    await page
      .getByRole('button', { name: 'Edit opportunity selection' })
      .click();
    await page.getByRole('radio', { name: /Content Creator/ }).check();
    await page.getByRole('button', { name: 'Save changes' }).click();
    await page
      .getByRole('checkbox', { name: 'Storytelling', exact: true })
      .check();
    await page.getByRole('checkbox', { name: 'Notion', exact: true }).check();
    await page
      .getByLabel(
        'What type of financial education content would you enjoy creating?',
      )
      .fill('Short guides on student budgets.');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(
      page.getByRole('heading', { name: 'One final look.' }),
    ).toBeVisible();
    await expect(
      page.getByText('Updated Synthetic Applicant', { exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText('Short guides on student budgets.'),
    ).toBeVisible();
    await expect(
      page.getByText(/I am interested in student savings/),
    ).toHaveCount(0);
  });
  test('validates declarations, handles pending acceptance, protects back and refresh, copies reference', async ({
    page,
    context,
  }) => {
    test.setTimeout(120000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await completeApplication(page);
    await expect(
      page.getByRole('button', { name: 'Submit application' }),
    ).toBeDisabled();
    await enableSimulation(page, 'delayed');
    await page.getByRole('button', { name: 'Submit application' }).click();
    await expect(page.getByRole('alert')).toContainText(
      'A few details need your attention',
    );
    await expect(page.locator('#declaration-privacy')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    const notice = page.getByRole('link', {
      name: /Read the privacy notice status/,
    });
    const popupPromise = page.waitForEvent('popup');
    await notice.click();
    const popup = await popupPromise;
    await expect(
      popup.getByRole('heading', { name: 'Privacy, in plain language.' }),
    ).toBeVisible({ timeout: 15000 });
    await popup.close();
    await acknowledge(page);
    await page.getByRole('button', { name: 'Submit application' }).click();
    await expect(
      page.getByRole('button', { name: 'Submitting application...' }),
    ).toBeDisabled();
    await expect(
      page.getByRole('button', { name: 'Edit personal information' }),
    ).toBeDisabled();
    await expect(page.getByRole('status')).toContainText(
      'Submitting application...',
    );
    await expect(page).toHaveURL(/\/application\/success$/);
    await expect(
      page.getByRole('heading', { name: 'A meaningful first step.' }),
    ).toBeFocused();
    await expect(
      page.getByText('Development demonstration — no application was sent'),
    ).toBeVisible();
    await expect(
      page.getByText('Simulated receipt — not submitted'),
    ).toBeVisible();
    await expect(page.getByText('neema@example.test')).toHaveCount(0);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'Copy demo reference' }).click();
    await expect(page.getByRole('status')).toContainText('Reference copied.');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(
      /^DEMO-/,
    );
    expect(
      await page.evaluate(() => [localStorage.length, sessionStorage.length]),
    ).toEqual([0, 0]);
    await page.goBack();
    await expect(
      page.getByRole('button', { name: 'Submit application' }),
    ).toHaveCount(0);
    await page.goto('/application/success');
    await expect(
      page.getByRole('heading', {
        name: 'No receipt is available in this tab.',
      }),
    ).toBeVisible();
  });
  for (const [scenario, message] of [
    ['validation-error', 'A few details need your attention'],
    ['network-error', 'The application was not sent'],
    ['uncertain', 'We could not confirm your submission'],
    ['recruitment-closed', 'Recruitment is closed for this opportunity'],
    ['rejected', 'The application was not accepted'],
    ['unexpected', 'We could not confirm your submission'],
  ])
    test(`recovers honestly from ${scenario}`, async ({ page }) => {
      await completeApplication(page);
      await enableSimulation(page, scenario);
      await acknowledge(page);
      await page.getByRole('button', { name: 'Submit application' }).click();
      await expect(page.getByText(message!, { exact: true })).toBeVisible();
      await expect(
        page.getByText('Neema Synthetic Applicant', { exact: true }),
      ).toBeVisible();
      if (scenario === 'uncertain' || scenario === 'unexpected') {
        await expect(
          page.getByRole('button', { name: 'Submit application' }),
        ).toBeDisabled();
        await page.goBack();
        await expect(page).toHaveURL(/\/apply\/review$/);
        await expect(
          page.getByRole('button', { name: 'Submit application' }),
        ).toBeDisabled();
      }
      if (scenario === 'validation-error') {
        await page
          .getByRole('button', { name: 'Step 01: Please review email.' })
          .click();
        await expect(page.getByRole('alert')).toContainText(
          'Please review email.',
        );
        await expect(page.getByLabel('Email address')).toHaveValue(
          'neema@example.test',
        );
      }
      if (scenario === 'recruitment-closed') {
        await expect(
          page.getByRole('button', { name: 'Submit application' }),
        ).toBeDisabled();
        await page
          .getByRole('button', { name: 'Edit personal information' })
          .click();
        await page.getByRole('button', { name: 'Save changes' }).click();
        await expect(
          page.getByRole('button', { name: 'Submit application' }),
        ).toBeDisabled();
      }
    });
  test('review and confirmation support keyboard, reduced motion, axe and 320–1920px layouts', async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await completeApplication(page, true);
    await expect(
      page.getByRole('heading', { name: 'One final look.' }),
    ).toBeFocused();
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `review width ${width}`,
      ).toBe(true);
    }
    await page
      .getByRole('button', { name: 'Edit motivation and availability' })
      .click();
    await page
      .getByLabel('Why do you want to join Steward Companion?')
      .fill(
        'I want to learn alongside curious people and help make everyday financial knowledge more accessible to young people in Arusha.',
      );
    await page.getByRole('button', { name: 'Save changes' }).click();
    await page
      .getByRole('button', { name: 'Edit skills and experience' })
      .click();
    await page
      .getByLabel(/Portfolio or work sample URL/)
      .fill('https://example.test/portfolio');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await page.setViewportSize({
      width: testInfo.project.name === 'chromium' ? 1440 : 390,
      height: 900,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({
      path: `design/05-review-confirmation/${testInfo.project.name}-review.png`,
      fullPage: true,
    });
    await enableSimulation(page);
    await page.locator('#declaration-voluntary').focus();
    await page.keyboard.press('Space');
    await expect(page.locator('#declaration-voluntary')).toBeChecked();
    await page.keyboard.press('Tab');
    await expect(page.locator('#declaration-accurate')).toBeFocused();
    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await page.getByRole('button', { name: 'Submit application' }).click();
    await expect(
      page.getByRole('heading', { name: 'A meaningful first step.' }),
    ).toBeVisible();
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `confirmation width ${width}`,
      ).toBe(true);
    }
    await page.setViewportSize({
      width: testInfo.project.name === 'chromium' ? 1440 : 390,
      height: 900,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({
      path: `design/05-review-confirmation/${testInfo.project.name}-confirmation.png`,
      fullPage: true,
    });
    await page.reload();
    await expect(
      page.getByRole('heading', {
        name: 'No receipt is available in this tab.',
      }),
    ).toBeVisible();
  });
});
