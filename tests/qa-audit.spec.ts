import {
  completeApplication,
  acknowledge,
  enableSimulation,
} from './helpers/application';
import { APPROVED_OPPORTUNITY_SLUGS } from '../src/mocks/opportunities';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';

const widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const routes = [
  '/',
  '/opportunities',
  '/opportunities/marketing-community-engagement',
  '/opportunities/finance-research',
  '/opportunities/graphics-designer',
  '/opportunities/content-creator',
  '/opportunities/videographer',
  '/apply',
  '/apply/review',
  '/application/success',
  '/privacy',
  '/missing-qa-route',
];
const slugRoutes = routes.filter((route) =>
  route.startsWith('/opportunities/'),
);

test.describe('Phase 6 route and responsive audit', () => {
  test('direct access, refresh, safe states and full width matrix', async ({
    page,
  }) => {
    test.setTimeout(180000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 768 ? 640 : 900 });
      const routeSet =
        width === 320 || width === 1440
          ? routes
          : ['/', '/opportunities', '/apply'];
      for (const route of routeSet) {
        await page.goto(route);
        await expect(
          page.locator('main h1').first(),
          `heading ${route} at ${width}`,
        ).toBeVisible();
        const m = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          viewport: innerWidth,
          h1: document.querySelectorAll('main h1').length,
        }));
        expect(m.scroll, `overflow ${route} at ${width}`).toBeLessThanOrEqual(
          m.viewport,
        );
        expect(m.h1, `h1 ${route} at ${width}`).toBe(1);
        if (route === '/application/success')
          await expect(
            page.getByRole('heading', {
              name: 'No receipt is available in this tab.',
            }),
          ).toBeVisible();
        if (route === '/apply/review')
          await expect(
            page.getByRole('heading', {
              name: 'Complete your application steps before reviewing.',
            }),
          ).toBeVisible();
      }
    }
    for (const route of slugRoutes) {
      await page.goto(route);
      await page.reload();
      await expect(page.locator('main h1')).toHaveCount(1);
    }
  });

  for (const slug of APPROVED_OPPORTUNITY_SLUGS) {
    test(`completes ${slug} application with active conditional answers`, async ({
      page,
    }) => {
      test.setTimeout(60000);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await completeApplication(page, false, slug);
      await expect(
        page.getByRole('heading', { name: 'One final look.' }),
      ).toBeVisible();
      await expect(
        page.getByText('I am interested in student savings.'),
      ).toBeVisible();
      await enableSimulation(page);
      await acknowledge(page);
      await page.getByRole('button', { name: 'Submit application' }).click();
      await expect(page).toHaveURL(/\/application\/success$/);
      await expect(
        page.getByText('Simulated receipt — not submitted'),
      ).toBeVisible();
    });
  }

  test('invalid and unsupported preselection never creates a valid role', async ({
    page,
  }) => {
    await page.goto('/apply?role=unknown-qa-role');
    await expect(
      page.getByRole('heading', { name: 'Your next chapter starts here.' }),
    ).toBeVisible();
    await expect(
      page.getByText(/could not|unavailable|not found|invalid/i).first(),
    ).toBeVisible();
    await page.getByRole('button', { name: 'Begin application' }).click();
    await expect(
      page.getByRole('heading', { name: "Let's get to know you." }),
    ).toBeVisible();
  });
  test('automated accessibility on public and guarded routes', async ({
    page,
  }) => {
    test.setTimeout(120000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const route of [
      '/',
      '/opportunities',
      ...slugRoutes,
      '/apply',
      '/apply/review',
      '/application/success',
      '/privacy',
      '/missing-qa-route',
    ]) {
      await page.goto(route);
      await expect(page.locator('main h1')).toBeVisible();
      const scan = await new AxeBuilder({ page }).analyze();
      expect(
        scan.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.length,
        })),
        `axe ${route}`,
      ).toEqual([]);
    }
  });

  test('captures representative public pages at desktop and mobile widths', async ({
    page,
  }) => {
    test.setTimeout(120000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const [label, width] of [
      ['mobile', 390],
      ['desktop', 1440],
    ] as const) {
      await page.setViewportSize({ width, height: 900 });
      for (const [name, route] of [
        ['home', '/'],
        ['opportunities', '/opportunities'],
        ['role', '/opportunities/finance-research'],
        ['apply', '/apply'],
        ['review-guard', '/apply/review'],
        ['confirmation-guard', '/application/success'],
        ['privacy', '/privacy'],
        ['fallback', '/missing-qa-route'],
      ] as const) {
        await page.goto(route);
        await expect(page.locator('main h1')).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        for (const photo of await page.locator('main img').all()) {
          await photo.scrollIntoViewIfNeeded();
          await expect(photo).toHaveJSProperty('complete', true);
          await expect
            .poll(() =>
              photo.evaluate((img) => (img as HTMLImageElement).naturalWidth),
            )
            .toBeGreaterThan(0);
        }
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({
          path: `design/06-quality-assurance/${label}-${name}.png`,
          fullPage: true,
        });
      }
    }
  });

  test('records local laboratory navigation metrics', async ({
    page,
  }, testInfo) => {
    await page.addInitScript(() => {
      const w = window as Window & { qaLcp?: number; qaCls?: number };
      w.qaLcp = 0;
      w.qaCls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) w.qaLcp = e.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as (PerformanceEntry & {
          hadRecentInput?: boolean;
          value?: number;
        })[])
          if (!e.hadRecentInput) w.qaCls = (w.qaCls ?? 0) + (e.value ?? 0);
      }).observe({ type: 'layout-shift', buffered: true });
    });
    const readings = [];
    for (const route of [
      '/',
      '/opportunities',
      '/opportunities/finance-research',
      '/apply',
      '/apply/review',
      '/application/success',
    ]) {
      await page.goto(route);
      await expect(page.locator('main h1')).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(700); // observation window for LCP/CLS only; not an application state assertion
      readings.push(
        await page.evaluate(() => {
          const w = window as Window & { qaLcp?: number; qaCls?: number };
          const n = performance.getEntriesByType(
            'navigation',
          )[0] as PerformanceNavigationTiming;
          return {
            route: location.pathname,
            domContentLoadedMs: Math.round(n.domContentLoadedEventEnd),
            loadMs: Math.round(n.loadEventEnd),
            lcpMs: Math.round(w.qaLcp ?? 0),
            cls: Number((w.qaCls ?? 0).toFixed(4)),
            resources: performance.getEntriesByType('resource').length,
          };
        }),
      );
    }
    mkdirSync('design/06-quality-assurance/metrics', { recursive: true });
    writeFileSync(
      `design/06-quality-assurance/metrics/${process.env.QA_PHASE || 'final'}-${testInfo.project.name}.json`,
      JSON.stringify(
        {
          date: new Date().toISOString(),
          engine: 'Chromium',
          project: testInfo.project.name,
          emulatedDevice: testInfo.project.name.includes('mobile'),
          network: 'local Vite server, no throttling',
          readings,
        },
        null,
        2,
      ),
    );
  });
});
