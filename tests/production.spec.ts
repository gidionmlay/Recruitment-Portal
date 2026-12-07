import { expect, test } from '@playwright/test';
import { completeApplication } from './helpers/application';
test('production build does not expose the development showcase', async ({
  page,
}) => {
  await page.goto('/design-system');
  await expect(
    page
      .getByText(/foundation preview|no applications are being received/i)
      .first(),
  ).toHaveCount(0);
});

test('production confirmation never manufactures a receipt', async ({
  page,
}) => {
  await page.goto('/application/success?reference=FAKE');
  await expect(
    page.getByRole('heading', { name: 'No receipt is available in this tab.' }),
  ).toBeVisible();
  await expect(page.getByText('FAKE', { exact: true })).toHaveCount(0);
});

test('production review disables live submission and has no simulation controls', async ({
  page,
}) => {
  await completeApplication(page);
  await expect(
    page.getByRole('button', { name: 'Submit application' }),
  ).toBeDisabled();
  await expect(
    page.getByText('Development simulation · synthetic data only'),
  ).toHaveCount(0);
  await expect(page.locator('#declaration-privacy')).toBeDisabled();
  await expect(
    page.getByText(/Live application submission is unavailable/),
  ).toBeVisible();
});
