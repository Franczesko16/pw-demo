import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DynamicPaginationTablePage extends BasePage {

  readonly tableRows = this.page.locator('tbody tr');
  readonly nextButton = this.page.getByRole('link', { name: 'Next' });
  readonly previousButton = this.page.locator('#example_previous');
  readonly searchInput = this.page.getByPlaceholder('Search');
  readonly entriesSelect = this.page.locator('select[name="table_length"]');
  readonly paginationInfo = this.page.getByRole('status');
  


  constructor(page: Page) {
    super(page);
  }
  async openPaginationTablePage() {
    await this.open('/dynamic-pagination-table');
  }

  async getVisibleRowCount() {
    return this.tableRows.count();
  }

  async search(text: string) {
    await this.searchInput.fill(text);
  }

  async selectEntries(value: string) {
    await this.entriesSelect.selectOption(value);
  }

  async goToNextPage() {
    await this.nextButton.click();
  }

  async goToPreviousPage() {
    await this.previousButton.click({ force: true });
  }

  async getPaginationInfoText() {
    await expect(this.paginationInfo).toBeVisible();
    return (await this.paginationInfo.textContent()) ?? '';
  }

  async isNextDisabled() {
    return this.nextButton.getAttribute('class').then(c => c?.includes('disabled'));
  }
}