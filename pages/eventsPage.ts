import { Locator, Page } from '@playwright/test';

export class EventsPage {
  readonly page: Page;
  readonly search: Locator;
  readonly category: Locator;
  readonly city: Locator;
  readonly articles: Locator;
  readonly dilliDiwaliMela: Locator;
  readonly hollywoodMonsoonNight: Locator;
  readonly worldTechSummit: Locator;

  constructor(page: Page) {
    this.page = page;
    this.search = page.getByPlaceholder('Search events, venues…');
    this.category = page.getByRole('combobox').nth(0);
    this.city = page.getByRole('combobox').nth(1);
    this.articles = page.getByRole('article');
    this.dilliDiwaliMela = page.getByRole('link', { name: 'Dilli Diwali Mela' });
    this.hollywoodMonsoonNight = page.getByRole('link', { name: 'Hollywood Monsoon Night — Los Angeles' });
    this.worldTechSummit = page.getByRole('link', { name: 'World Tech Summit' });
  }

  async searchEvents(value: string) {
    await this.search.fill(value);
  }

  async selectCategory(value: string) {
    await this.category.selectOption(value);
  }

  async selectCity(value: string) {
    await this.city.selectOption(value);
  }
}
