import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('foundation preview has meaningful content, local fonts, and no horizontal overflow', async ({ page }) => {
 await page.goto('/design-system');
 await expect(page.getByRole('heading',{name:/A thoughtful place to begin/i})).toBeVisible();
 await expect(page.getByText('Inter, sans-serif')).toHaveCount(0);
 const dimensions=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,clash:document.fonts.check('32px "Clash Grotesk"'),inter:document.fonts.check('16px Inter')}));
 expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
 expect(dimensions.clash).toBe(true); expect(dimensions.inter).toBe(true);
});

test('primary routes work and application explicitly explains preview status', async ({ page }) => {
 await page.goto('/opportunities');
 for(const title of ['Marketing & Community Engagement Volunteer','Finance & Research Volunteer','Graphics Designer','Content Creator','Videographer']) await expect(page.getByRole('link',{name:new RegExp(title)})).toBeVisible();
 await page.goto('/apply');
 await expect(page.getByRole('heading',{name:'Your next chapter starts here.'})).toBeVisible();
 await expect(page.locator('#main-content').getByText(/memory only/i)).toBeVisible();
 await page.goto('/privacy');
 await expect(page.getByText(/not legal text/)).toBeVisible();
});

test('showcase exposes no serious axe violations', async ({ page }) => {
 await page.goto('/design-system');
 const results=await new AxeBuilder({page}).analyze();
 expect(results.violations.filter(item=>item.impact==='critical'||item.impact==='serious')).toEqual([]);
});

test('dialog opens and returns keyboard focus to its trigger', async ({ page }) => {
 await page.goto('/design-system');
 const trigger=page.getByRole('button',{name:'Open consent draft'});
 await trigger.focus(); await page.keyboard.press('Enter');
 await expect(page.getByRole('dialog')).toBeVisible();
 await page.getByRole('button',{name:'Close dialog'}).click();
 await expect(trigger).toBeFocused();
});
