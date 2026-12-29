const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('A11Y-001: Homepage accessibility smoke test', async ({ page }) => {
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
    'Total accessibility violations:',
    accessibilityScan.violations.length
  );

  console.log(
    'Serious/Critical violations:',
    seriousViolations.length
  );

  console.log(
    'Accessibility findings:',
    JSON.stringify(accessibilityScan.violations, null, 2)
  );

  expect(seriousViolations).toEqual([]);
});
