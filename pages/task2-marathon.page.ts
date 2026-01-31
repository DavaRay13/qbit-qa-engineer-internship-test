import { Page, Locator } from '@playwright/test';

export class MarathonPage {
    // --- Section: Locators ---
    readonly home: Locator;
    readonly raceMenu: Locator;
    readonly raceCategory: Locator;
    readonly faq: Locator;
    readonly prizesLink: Locator;
    readonly courseMap: Locator;
    readonly program: Locator;
    readonly guide: Locator;
    readonly accommodation: Locator;
    readonly transport: Locator;
    readonly homestay: Locator;
    readonly bankJateng: Locator;
    readonly gallery: Locator;
    readonly sponsors: Locator;
    readonly contact: Locator;
    readonly contactUs: Locator;
    readonly media: Locator;
    readonly siginIcon: Locator;
    readonly loginForm: Locator;

    constructor(private readonly page: Page) {
        this.home = page.getByRole('link', { name: 'Home' });
        this.program = page.getByRole('link', { name: 'Program' });
        this.raceMenu = page.getByRole('link', { name: 'The Race', exact: true });
        this.raceCategory = page.getByRole('link', { name: 'Race Category' });
        this.prizesLink = page.getByRole('link', { name: 'Prizes' });
        this.bankJateng = page.getByRole('link', { name: 'Bank Jateng Friendship Run' });
        this.accommodation = page.getByRole('link', { name: 'Accomodation' });
        this.guide = page.getByRole('link', { name: 'Guide', exact: true });
        this.transport = page.getByRole('link', { name: 'Transportation' });
        this.contact = page.getByRole('link', { name: 'Contact' });
        this.sponsors = page.getByRole('link', { name: 'Sponsors' });
        this.contactUs = page.getByRole('link', { name: 'Contact Us' });
        this.homestay = page.getByRole('link', { name: 'Homestay' });
        this.media = page.getByRole('link', { name: 'Media' });
        this.gallery = page.getByRole('link', { name: 'Gallery' });
        this.faq = page.getByRole('link', { name: 'FAQ' });
        this.courseMap = page.getByRole('link', { name: 'CourseMap' });
        this.siginIcon = page.getByRole('link').filter({ hasText: /^$/ }).nth(3); // SESUAIKAN DENGAN HASIL INSPECT LU
        this.loginForm = page.locator('form#login-form'); // Form yang "hilang" itu
        
    }

    // --- Section: Actions ---
    async goto() {
        await this.page.goto('https://borobudurmarathon.com/', { waitUntil: 'domcontentloaded' });
    }

    async hoverRaceMenu() {
        await this.raceMenu.hover();
        await this.raceCategory.waitFor({ state: 'visible' });
        await this.prizesLink.waitFor({ state: 'visible' });
    }

    async hoverProgram() {
        await this.program.hover();
        await this.bankJateng.waitFor({ state: 'visible' });
    }
    
    async hoverGuide() {
        await this.guide.hover()
        await this.accommodation.waitFor({ state: 'visible' });
        await this.transport.waitFor({ state: 'visible' });
    }

    async hoverMedia() {
        await this.media.hover()
        await this.gallery.waitFor({ state: 'visible' });
}

    async hoverContact() {
        await this.contact.hover()
        await this.sponsors.waitFor({ state: 'visible' });
        await this.contactUs.waitFor({ state: 'visible' });
}

}