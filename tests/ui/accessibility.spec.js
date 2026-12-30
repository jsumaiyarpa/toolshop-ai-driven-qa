const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('A11Y-001: Homepage accessibility smoke test', async ({ page, browserName }) => {
  test.fail(
    browserName === 'firefox' || browserName === 'webkit',
    'BUG-013: Serious list-structure violation observed in Firefox and WebKit.'
  );

  await page.goto('/');

  const accessibilityScan = await new AxeBuilder({ page })
    .disableRules(['label-content-name-mismatch'])
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  const seriousViolations = accessibilityScan.violations.filter(
    violation =>
      violation.impact === 'critical' ||
      violation.impact === 'serious'
  );

  console.log(
    'Accessibility findings:',
    JSON.stringify(accessibilityScan.violations, null, 2)
  );

  expect(seriousViolations).toEqual([]);
});
