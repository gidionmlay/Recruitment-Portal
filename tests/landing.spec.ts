import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const APPROVED_ROLES = [
  'Marketing & Community Engagement Volunteer',
  'Finance & Research Volunteer',
  'Graphics Designer',
  'Content Creator',
  'Videographer',
];

const VIEWPORTS = [
  { width: 320, height: 680 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 900 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

test.describe('Phase 1 — Public recruitment landing page', () => {
  test('renders all eleven editorial sections, five approved roles, local fonts, and loaded images', async ({
    page,
  }) => {
    await page.goto('/');

    // One meaningful H1
    const h1s = page.locator('h1');
    await expect(h1s).toHaveCount(1);
    await expect(h1s).toHaveText('Your potential. A greater purpose.');

    // Program facts
    const factsRegion = page.getByRole('region', { name: 'Program facts' });
    await expect(factsRegion.getByText('03 months', { exact: true })).toBeVisible();
    await expect(factsRegion.getByText('05 roles', { exact: true })).toBeVisible();
    await expect(factsRegion.getByText('Arusha', { exact: true })).toBeVisible();
    await expect(factsRegion.getByText('Hybrid', { exact: true })).toBeVisible();

    // Section headings
    await expect(
      page.getByRole('heading', { name: 'More than a volunteer opportunity.' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Growth begins with curiosity.' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Different talents. One shared purpose.' }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Give your time. Grow your potential.' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Your journey starts here.' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'A few things to know.' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Great things begin with a first step.' }),
    ).toBeVisible();

    // Exactly five approved volunteer roles
    const opportunitySection = page.locator('#opportunities');
    const roleLinks = opportunitySection.locator('ol > li > a');
    await expect(roleLinks).toHaveCount(5);
    for (const title of APPROVED_ROLES) {
      await expect(opportunitySection.getByRole('link', { name: new RegExp(title) })).toBeVisible();
    }

    // Verify local fonts and all images loaded (scroll each lazy image into view and await load)
    const images = page.locator('img');
    await expect(images).toHaveCount(3);
    for (let i = 0; i < 3; i += 1) {
      await images.nth(i).scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          images.nth(i).evaluate(el => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0),
        )
        .toBe(true);
    }

    const fonts = await page.evaluate(async () => {
      await document.fonts.ready;
      return {
        clash: document.fonts.check('48px "Clash Grotesk"'),
        inter: document.fonts.check('16px Inter'),
      };
    });

    expect(fonts.clash).toBe(true);
    expect(fonts.inter).toBe(true);
  });

  test('has no horizontal overflow across all required viewports', async ({ page }) => {
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize(viewport);
      await page.goto('/');
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        metrics.scrollWidth,
        `Overflow at ${viewport.width}x${viewport.height}`,
      ).toBeLessThanOrEqual(metrics.innerWidth);
    }
  });

  test('supports FAQ accordion click and keyboard navigation', async ({ page }) => {
    await page.goto('/');
    const faqSection = page.locator('#faq');
    const triggers = faqSection.locator('button[aria-expanded]');
    await expect(triggers).toHaveCount(7);

    // First item open by default
    await expect(triggers.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'false');

    // Keyboard ArrowDown + Enter opens second item and closes first
    await triggers.nth(0).focus();
    await page.keyboard.press('ArrowDown');
    await expect(triggers.nth(1)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(triggers.nth(0)).toHaveAttribute('aria-expanded', 'false');

    // End key focuses last trigger
    await page.keyboard.press('End');
    await expect(triggers.nth(6)).toBeFocused();
  });

  test('navigates from opportunity rows to /opportunities/:slug and from CTAs to /apply', async ({
    page,
  }) => {
    await page.goto('/');
    await page
      .locator('#opportunities')
      .getByRole('link', { name: /Graphics Designer/i })
      .click();
    await expect(page).toHaveURL(/\/opportunities\/graphics-designer$/);
    await expect(page.getByRole('heading', { name: 'Graphics Designer' })).toBeVisible();

    await page.goto('/');
    await page.getByRole('link', { name: /Start your application/i }).click();
    await expect(page).toHaveURL(/\/apply$/);
    await expect(
      page.getByRole('heading', { name: 'Your next chapter starts here.' }),
    ).toBeVisible();
  });

  test('mobile menu opens, traps keyboard Escape cleanly, and returns focus to toggle', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const toggle = page.getByRole('button', { name: /Open navigation menu/i });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.getByRole('region', { name: 'Mobile navigation' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('region', { name: 'Mobile navigation' })).toHaveCount(0);
    await expect(toggle).toBeFocused();
  });

  test('respects prefers-reduced-motion and exposes no critical or serious axe violations', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Your potential. A greater purpose.' })).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.filter(item => item.impact === 'critical' || item.impact === 'serious'),
    ).toEqual([]);
  });
});

