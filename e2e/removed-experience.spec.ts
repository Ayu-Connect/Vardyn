import { expect, test } from '@playwright/test';

declare global { interface Window { __removalCameraCalls: number; } }

test('removed experience returns 404 and remaining pages expose no spatial or camera entry points', async ({page, request}) => {
  expect((await request.get('/experience')).status()).toBe(404);
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('/experience');
  for (const path of ['/', '/capabilities', '/labs', '/privacy', '/terms', '/contact']) {
    await page.goto(path);
    await expect(page.locator('a[href*="/experience"]')).toHaveCount(0);
    await expect(page.locator('canvas,video')).toHaveCount(0);
    await expect(page.getByText(/spatial|mediapipe|gesture/i)).toHaveCount(0);
  }
  const response=await request.get('/');
  expect(response.headers()['permissions-policy']).toContain('camera=()');
  expect(response.headers()['content-security-policy']).not.toMatch(/jsdelivr|googleapis|unsafe-eval/);
});

test('standard browsing never requests a camera or hand-tracking model', async ({page}) => {
  await page.addInitScript(() => {
    window.__removalCameraCalls = 0;
    Object.defineProperty(navigator.mediaDevices, 'getUserMedia', { value: () => {
      window.__removalCameraCalls += 1;
      return Promise.reject(new DOMException('Camera must not be requested', 'NotAllowedError'));
    }});
  });
  const externalModels:string[]=[];
  page.on('request',request=>{if(/mediapipe|jsdelivr|storage.googleapis/.test(request.url())) externalModels.push(request.url());});
  await page.goto('/');
  await expect(page.getByRole('img',{name:/Vardyn Core/})).toBeVisible();
  await page.getByRole('tab',{name:'Automate',exact:true}).click();
  await expect(page.getByRole('tabpanel')).toContainText('Intelligence');
  expect(await page.evaluate(() => window.__removalCameraCalls)).toBe(0);
  await page.goto('/labs');
  await page.getByRole('link',{name:'Explore the concept demonstrations'}).click();
  await expect(page).toHaveURL(/\/work$/);
  expect(await page.evaluate(() => window.__removalCameraCalls)).toBe(0);
  expect(externalModels).toEqual([]);
});
