import { test, expect } from '@playwright/test';
import { POSPage } from '../pages/pos.page';

test.describe('Tugas 3 - Payment Logic Testing', () => {
    let pos: POSPage;

    test.beforeEach(async ({ page }) => {
        pos = new POSPage(page);
        await page.goto('https://pos-dummy.qbit.co.id'); // URL dummy sesuai instruksi
    });

    test('Verify Discount Logic for Total >= 100k', async () => {
        // Skenario belanja 120rb
        await expect(pos.totalAmount).toHaveText('120000');
        await pos.discountBtn.click();
        // Cek apakah diskon terhitung
        const discountedTotal = await pos.totalAmount.innerText();
        expect(Number(discountedTotal)).toBeLessThan(120000);
    });

    test('Verify Split Payment 40:60 Accuracy', async () => {
        const total = 1000000;
        await pos.processSplitPayment(total);
        await expect(pos.page.locator('#status')).toHaveText('Payment approved');
    });
});