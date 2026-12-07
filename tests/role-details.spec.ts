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

const ROLES = [
  {
    slug: 'marketing-community-engagement',
    title: 'Marketing & Community Engagement Volunteer',
    purpose: 'Support brand awareness, outreach and community growth.',
    sampleResponsibility: 'Support marketing and awareness campaigns.',
    sampleContribution: 'Marketing plans',
  },
  {
    slug: 'finance-research',
    title: 'Finance & Research Volunteer',
    purpose:
      'Explore financial challenges and generate insights that support financial literacy, financial inclusion and fintech innovation.',
    sampleResponsibility: 'Research financial literacy and inclusion.',
    sampleContribution: 'Research briefs',
  },
  {
    slug: 'graphics-designer',
    title: 'Graphics Designer',
    purpose: 'Support visual communication and brand consistency.',
    sampleResponsibility: 'Design social media graphics.',
    sampleContribution: 'Campaign graphics',
  },
  {
    slug: 'content-creator',
    title: 'Content Creator',
    purpose:
      "Develop engaging and accessible content that communicates financial knowledge and Steward Companion's value.",
    sampleResponsibility: 'Research educational content topics.',
    sampleContribution: 'Content calendars',
  },
  {
    slug: 'videographer',
    title: 'Videographer',
    purpose:
      'Produce visual stories and video content that communicate educational initiatives and organizational activities.',
    sampleResponsibility: 'Plan and record video content.',
    sampleContribution: 'Event highlights',
  },
];

test.describe('Phase 3 — Dynamic volunteer role details experience', () => {
  test('resolves all five approved role slugs with accurate centralized content and one H1', async ({
    page,
  }) => {
    for (const role of ROLES) {
      await page.goto(`/opportunities/${role.slug}`);

      const h1 = page.locator('h1');
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText(role.title);

      await expect(page.getByText(role.purpose).first()).toBeVisible();
      await expect(page.getByText(role.sampleResponsibility, { exact: true })).toBeVisible();
      await expect(page.getByText(role.sampleContribution, { exact: true })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Opportunity at a glance' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'What happens next?' })).toBeVisible();

      // Related opportunities excludes current role (shows exact 4 other roles)
      const relatedList = page.getByRole('list', { name: 'Related volunteer opportunities' });
      await expect(relatedList.locator('> li')).toHaveCount(4);
      await expect(relatedList.getByRole('heading', { name: role.title })).toHaveCount(0);
    }
  });

  test('displays helpful not-found state for unknown or unapproved slugs without silent substitution', async ({
    page,
  }) => {
    for (const invalidSlug of ['software-developer', 'ui-ux-designer', 'marketing-community']) {
      await page.goto(`/opportunities/${invalidSlug}`);
      await expect(
        page.getByRole('heading', { name: 'We could not find that volunteer role.' }),
      ).toBeVisible();
      await expect(page.getByRole('link', { name: 'Explore open opportunities' })).toBeVisible();
    }
  });

  test('carries role slug into /apply?role={slug} and preserves Phase 2 filter state via breadcrumb', async ({
    page,
  }) => {
    await page.goto('/opportunities?category=creative-media');
    await page.getByRole('link', { name: /View role details for Graphics Designer/i }).click();
    await expect(page).toHaveURL(/\/opportunities\/graphics-designer$/);

    // Hop to related role and verify breadcrumb still preserves ?category=creative-media
    await page
      .getByRole('list', { name: 'Related volunteer opportunities' })
      .getByRole('link', { name: /View role details for Content Creator/i })
      .click();
    await expect(page).toHaveURL(/\/opportunities\/content-creator$/);

    await page
      .getByRole('navigation', { name: 'Breadcrumb' })
      .getByRole('link', { name: 'Opportunities' })
      .click();
    await expect(page).toHaveURL(/\/opportunities\?category=creative-media$/);

    // Verify /apply?role={slug} preselection contract
    await page.goto('/opportunities/finance-research');
    const applyLinks = page.getByRole('link', { name: 'Apply for this role' });
    await expect(applyLinks.first()).toBeVisible();
    const count = await applyLinks.count();
    expect(count).toBeGreaterThanOrEqual(2);
    for (let i = 0; i < count; i += 1) {
      await expect(applyLinks.nth(i)).toHaveAttribute('href', '/apply?role=finance-research');
    }

    await applyLinks.first().click();
    await expect(page).toHaveURL(/\/apply\?role=finance-research$/);
    await expect(
      page.getByText(/Preselected role: Finance & Research Volunteer/i),
    ).toBeVisible();
  });

  test('keeps desktop sidebar sticky on standard viewports and static on short viewport heights', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/opportunities/marketing-community-engagement');

    const desktopPosition = await page
      .locator('.rd-sidebar__sticky')
      .evaluate(el => getComputedStyle(el).position);
    expect(desktopPosition).toBe('sticky');

    // Short desktop height (< 680px) falls back to static so content is never clipped
    await page.setViewportSize({ width: 1280, height: 600 });
    const shortPosition = await page
      .locator('.rd-sidebar__sticky')
      .evaluate(el => getComputedStyle(el).position);
    expect(shortPosition).toBe('static');
  });

  test('shows contextual mobile application bar only after scrolling past hero CTA and hides at final CTA', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/opportunities/marketing-community-engagement');

    const mobileBar = page.getByRole('region', { name: 'Quick role application' });
    await expect(mobileBar).toHaveCount(0);

    // Scroll into main role responsibilities (past hero CTA, above final CTA)
    await page.getByRole('heading', { name: "What you'll do." }).scrollIntoViewIfNeeded();
    await expect(mobileBar).toBeVisible();
    await expect(mobileBar.getByRole('link', { name: 'Apply for this role' })).toHaveAttribute(
      'href',
      '/apply?role=marketing-community-engagement',
    );

    // Scroll to final CTA — contextual bar must hide to avoid duplicate actions
    await page
      .getByRole('heading', { name: 'Ready to make your contribution?' })
      .scrollIntoViewIfNeeded();
    await expect(mobileBar).toHaveCount(0);
  });

  test('has no horizontal overflow across all required viewports including longest role title', async ({
    page,
  }) => {
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize(viewport);
      await page.goto('/opportunities/marketing-community-engagement');
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        metrics.scrollWidth,
        `Overflow at ${viewport.width}x${viewport.height}`,
      ).toBeLessThanOrEqual(metrics.innerWidth);
    }

    // Also spot-check remaining 4 roles at 320px narrowest mobile width
    await page.setViewportSize({ width: 320, height: 680 });
    for (const role of ROLES.slice(1)) {
      await page.goto(`/opportunities/${role.slug}`);
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(metrics.scrollWidth, `320px overflow on ${role.slug}`).toBeLessThanOrEqual(
        metrics.innerWidth,
      );
    }
  });

  test('respects prefers-reduced-motion and exposes no critical or serious axe violations', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/opportunities/marketing-community-engagement');

    const roleScan = await new AxeBuilder({ page }).analyze();
    expect(
      roleScan.violations.filter(item => item.impact === 'critical' || item.impact === 'serious'),
    ).toEqual([]);

    await page.goto('/opportunities/unknown-role');
    const notFoundScan = await new AxeBuilder({ page }).analyze();
    expect(
      notFoundScan.violations.filter(
        item => item.impact === 'critical' || item.impact === 'serious',
      ),
    ).toEqual([]);
  });
});

