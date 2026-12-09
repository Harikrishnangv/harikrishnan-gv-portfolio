import { expect, test } from '@playwright/test';

test.describe('HGV Angular Portfolio E2E', () => {
  test('core user journeys: hero copy email, command center, work cards & architecture, capabilities, timeline, contact, and case study route', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', {
        name: /I engineer reliable Java & Spring Boot backend systems\./i,
      }),
    ).toBeVisible();
    await expect(page.getByText('Open to Java Backend Developer roles')).toBeVisible();

    // Hero Copy Email inline feedback
    await page.locator('#hero').getByRole('button', { name: 'Copy Email' }).click();
    await expect(page.locator('#hero').getByRole('button', { name: /Copied/i })).toBeVisible();

    // Mobile drawer + Command Center
    if (isMobile) {
      await page.getByRole('button', { name: /Open navigation menu/i }).click();
      await expect(page.getByRole('navigation', { name: /Mobile navigation/i })).toBeVisible();
      await page.getByRole('button', { name: /Close navigation menu/i }).click();
    }
    await page.getByRole('button', { name: 'Open search' }).click();

    const dialog = page.getByRole('dialog', { name: /HGV Command Center/i });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('searchbox').fill('Spring Boot');
    await expect(dialog.getByRole('option', { name: /^Healthcare CRM Platform/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Selected Work 2-column cards + expandable Architecture panel
    const workSection = page.locator('#work');
    await expect(
      workSection.getByRole('heading', {
        name: /Backend systems I've built for a US healthcare client/i,
      }),
    ).toBeVisible();
    const archToggle = workSection.getByRole('button', { name: /Architecture/i }).first();
    await archToggle.click();
    await expect(archToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(workSection.getByText('Spring Boot microservices')).toBeVisible();

    // Case study route direct visit & Architecture Explorer interaction
    await page.goto('/projects/healthcare-crm-platform');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Healthcare CRM Platform' }),
    ).toBeVisible();
    const authTab = page.getByRole('tab', { name: /Authentication/i });
    await authTab.click();
    await expect(authTab).toHaveAttribute('aria-selected', 'true');

    // Return home for contact + download check
    await page.goto('/');

    // Contact form validation
    const submitButton = page.getByRole('button', { name: /Send Message/i });
    await submitButton.scrollIntoViewIfNeeded();
    await submitButton.click();
    await expect(page.getByText(/Please enter at least 2 characters\./i)).toBeVisible();

    // Resume download trigger
    const downloadPromise = page.waitForEvent('download');
    await page
      .locator('#hero')
      .getByRole('button', { name: /Resume \(PDF\)/i })
      .click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('Resume_Harikrishnan_GV.pdf');
  });
});
