import { test, expect } from '@playwright/test';
import { MarathonPage } from '../pages/task2-marathon.page';

test.describe('Borobudur Marathon - Comprehensive Navigation Test', () => {
    let marathon: MarathonPage;

    // Setup: Dijalankan sebelum SETIAP test case
    test.beforeEach(async ({ page }) => {
        marathon = new MarathonPage(page);
        await marathon.goto();
    });

    // Group 1: Dropdown "The Race"
    test.describe('Menu: The Race', () => {
        test('Navigasi ke Prizes', async ({ page }) => {
            await marathon.hoverRaceMenu();
            await marathon.prizesLink.click();
            await expect(page).toHaveURL(/.*prizes-2025/);
        });

        test('Navigasi ke Race Category', async ({ page }) => {
            await marathon.hoverRaceMenu();
            await marathon.raceCategory.click();
            await expect(page).toHaveURL(/.*bank-jateng-borobudur-marathon-2025/);
        });

        test('Navigasi ke FAQ', async ({ page }) => {
            await marathon.hoverRaceMenu();
            await marathon.faq.click();
            await expect(page).toHaveURL(/.*faq/);
        });
    });

    // Group 2: Dropdown "Program & Guide"
    test.describe('Menu: Program & Guide', () => {
        test('Navigasi ke Bank Jateng Friendship Run', async ({ page }) => {
            await marathon.hoverProgram();
            await marathon.bankJateng.click();
            await expect(page).toHaveURL(/.*friendship-run-program/);
        });

        test('Navigasi ke Guide', async ({ page }) => {
            await marathon.hoverGuide();
            await marathon.guide.click();
        });

        test('Navigasi ke Accomodation', async ({ page }) => {
            await marathon.hoverGuide();
            await marathon.accommodation.click();
            await expect(page).toHaveURL(/.*accomodation/);
        });

        test('Navigasi ke Transportation', async ({ page }) => {
            await marathon.hoverGuide();
            await marathon.transport.click();
            await expect(page).toHaveURL(/.*transportation/);
        });

    });

    // Group 3: Footer & Media Links
    test.describe('Menu: Media & Info', () => {
        test('Navigasi ke Gallery', async ({ page }) => {
            await marathon.hoverMedia();
            await marathon.gallery.click();
            await expect(page).toHaveURL(/.*gallery/);
        });

        test('Navigasi ke Sponsors', async ({ page }) => {
            await marathon.hoverContact();
            await marathon.sponsors.click();
            await expect(page).toHaveURL(/.*sponsors/);
        });

         test('Navigasi ke Sponsors', async ({ page }) => {
            await marathon.hoverContact();
            await marathon.contactUs.click();
            await expect(page).toHaveURL(/.*scontact/);
        });

    });

    test.describe('Bug Documentation - Reported Issues', () => {
    test('BUG: Sign-in form tidak muncul saat ikon profil diklik', async ({ page }) => {
        const marathon = new MarathonPage(page);
        await marathon.goto();
        test.fail(true, 'Bug: Halaman login cuma nampilin logo, form input tidak muncul.');
        await marathon.siginIcon.click();
        await expect(marathon.loginForm).toBeVisible({ timeout: 5000 });
    });

});
});