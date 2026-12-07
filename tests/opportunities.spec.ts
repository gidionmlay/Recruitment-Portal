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

const EXPECTED_ROLES = [
  {
    title: 'Marketing & Community Engagement Volunteer',
    slug: 'marketing-community-engagement',
  },
  {
    title: 'Finance & Research Volunteer',
    slug: 'finance-research',
  },
  {
    title: 'Graphics Designer',
    slug: 'graphics-designer',
  },
  {
    title: 'Content Creator',
    slug: 'content-creator',
  },
  {
    title: 'Videographer',
    slug: 'videographer',
  },
];

test.describe('Phase 2 — Volunteer opportunities experience', () => {
  test('renders editorial structure, five roles, visible voluntary notice, and breadcrumb semantics', async ({
    page,
  }) => {
    await page.goto('/opportunities');

    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Different talents. Shared ambitions.');

    // Breadcrumb
    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(breadcrumb.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(breadcrumb.getByText('Opportunities')).toHaveAttribute('aria-current', 'page');

    // Program conditions & unhidden voluntary/unpaid statement
    const conditions = page.getByRole('region', { name: 'Program conditions' });
    await expect(conditions.getByText('Arusha, Tanzania', { exact: true })).toBeVisible();
    await expect(conditions.getByText('Three months', { exact: true })).toBeVisible();
    await expect(conditions.getByText('Hybrid', { exact: true })).toBeVisible();
    await expect(
      conditions.getByText('Flexible weekly commitment', { exact: true }),
    ).toBeVisible();
    await expect(conditions.getByText(/voluntary and unpaid/i)).toBeVisible();

    // All 5 roles visible by default
    const list = page.getByRole('list', { name: 'Volunteer opportunity listings' });
    await expect(list.locator('> li')).toHaveCount(5);
    for (const role of EXPECTED_ROLES) {
      await expect(list.getByRole('heading', { name: role.title })).toBeVisible();
    }
  });

  test('filters categories, updates live result counts, syncs URL query, and supports browser history', async ({
    page,
  }) => {
    await page.goto('/opportunities');

    const filterGroup = page.getByRole('group', {
      name: 'Filter volunteer opportunities by interest area',
    });
    const list = page.getByRole('list', { name: 'Volunteer opportunity listings' });
    const status = page.getByRole('status');
    await expect(status).toContainText('Showing all 5 volunteer opportunities');

    // Marketing (1 role)
    await filterGroup.getByRole('button', { name: /Marketing/i }).click();
    await expect(page).toHaveURL(/\/opportunities\?category=marketing$/);
    await expect(status).toContainText('Showing 1 of 5 opportunities in Marketing');
    await expect(list.locator('> li')).toHaveCount(1);
    await expect(
      list.getByRole('heading', { name: 'Marketing & Community Engagement Volunteer' }),
    ).toBeVisible();

    // Finance & Research (1 role)
    await filterGroup.getByRole('button', { name: /Finance & Research/i }).click();
    await expect(page).toHaveURL(/\/opportunities\?category=finance-research$/);
    await expect(status).toContainText('Showing 1 of 5 opportunities in Finance & Research');
    await expect(list.locator('> li')).toHaveCount(1);
    await expect(
      list.getByRole('heading', { name: 'Finance & Research Volunteer' }),
    ).toBeVisible();

    // Creative & Media (3 roles)
    await filterGroup.getByRole('button', { name: /Creative & Media/i }).click();
    await expect(page).toHaveURL(/\/opportunities\?category=creative-media$/);
    await expect(status).toContainText('Showing 3 of 5 opportunities in Creative & Media');
    await expect(list.locator('> li')).toHaveCount(3);
    await expect(list.getByRole('heading', { name: 'Graphics Designer' })).toBeVisible();
    await expect(list.getByRole('heading', { name: 'Content Creator' })).toBeVisible();
    await expect(list.getByRole('heading', { name: 'Videographer' })).toBeVisible();

    // Browser Back & Forward
    await page.goBack();
    await expect(page).toHaveURL(/category=finance-research$/);
    await expect(list.locator('> li')).toHaveCount(1);
    await page.goForward();
    await expect(page).toHaveURL(/category=creative-media$/);
    await expect(list.locator('> li')).toHaveCount(3);

    // Restore All opportunities
    await filterGroup.getByRole('button', { name: /All opportunities/i }).click();
    await expect(page).toHaveURL(/\/opportunities$/);
    await expect(list.locator('> li')).toHaveCount(5);
  });

  test('recovers safely from invalid category query parameters', async ({ page }) => {
    await page.goto('/opportunities?category=invalid-department');
    const filterGroup = page.getByRole('group', {
      name: 'Filter volunteer opportunities by interest area',
    });
    const allBtn = filterGroup.getByRole('button', { name: /All opportunities/i });
    await expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByRole('list', { name: 'Volunteer opportunity listings' }).locator('> li'),
    ).toHaveCount(5);
  });

  test('expands and collapses inline role previews via keyboard and clears invalid state when filtered', async ({
    page,
  }) => {
    await page.goto('/opportunities');

    const filterGroup = page.getByRole('group', {
      name: 'Filter volunteer opportunities by interest area',
    });
    const previewBtn = page.getByRole('button', {
      name: /(Role|Close) preview for Marketing & Community Engagement Volunteer/i,
    });
    await previewBtn.focus();
    await page.keyboard.press('Enter');
    await expect(previewBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText('Brand awareness')).toBeVisible();

    // Switching to Creative & Media hides Marketing and clears stale expanded state
    await filterGroup.getByRole('button', { name: /Creative & Media/i }).click();
    await expect(page.getByText('Brand awareness')).toHaveCount(0);

    // Returning to All opportunities does not leave Marketing unexpectedly expanded
    await filterGroup.getByRole('button', { name: /All opportunities/i }).click();
    await expect(previewBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('navigates to stable role slugs, preserves filter on return, and supports shared nav & apply CTA', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/opportunities?category=creative-media');

    // Shared desktop nav indicates Opportunities as current page
    const mainNav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(mainNav.getByRole('link', { name: 'Opportunities' })).toHaveAttribute(
      'aria-current',
      'page',
    );

    // Navigate to role details and return while preserving category filter
    await page
      .getByRole('link', { name: /View role details for Videographer/i })
      .click();
    await expect(page).toHaveURL(/\/opportunities\/videographer$/);
    await page
      .getByRole('navigation', { name: 'Breadcrumb' })
      .getByRole('link', { name: 'Opportunities' })
      .click();
    await expect(page).toHaveURL(/\/opportunities\?category=creative-media$/);

    // Home section link from /opportunities navigates cleanly to /#about
    await mainNav.getByRole('link', { name: 'About the program' }).click();
    await expect(page).toHaveURL(/\/#about$/);

    // Final CTA on /opportunities navigates to /apply
    await page.goto('/opportunities');
    await page.getByRole('link', { name: 'Start your application' }).click();
    await expect(page).toHaveURL(/\/apply$/);
  });

  test('has no horizontal overflow across all required viewports', async ({ page }) => {
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize(viewport);
      await page.goto('/opportunities');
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

  test('respects prefers-reduced-motion and exposes no critical or serious axe violations (default and expanded)', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/opportunities');

    // Expand one preview so expanded DOM is also scanned by axe-core
    await page
      .getByRole('button', { name: /Role preview for Finance & Research Volunteer/i })
      .click();
    await expect(page.getByText('Financial inclusion')).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.filter(item => item.impact === 'critical' || item.impact === 'serious'),
    ).toEqual([]);
  });
});
