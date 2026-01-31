import { Page, Locator } from '@playwright/test';

export class POSPage {
    readonly totalAmount: Locator;
    readonly discountBtn: Locator;
    readonly cashField: Locator;
    readonly qrisField: Locator;
    readonly submitPayment: Locator;

    constructor(private readonly page: Page) {
        this.totalAmount = page.locator('#cart-total');
        this.discountBtn = page.locator('#apply-promo');
        this.cashField = page.locator('#input-cash');
        this.qrisField = page.locator('#input-qris');
        this.submitPayment = page.locator('#btn-pay');
    }

    async processSplitPayment(total: number) {
        const cashPart = total * 0.4;
        const qrisPart = total * 0.6;
        await this.cashField.fill(cashPart.toString());
        await this.qrisField.fill(qrisPart.toString());
        await this.submitPayment.click();
    }
}