import { test, expect } from '@playwright/test';
import { DynamicPaginationTablePage } from '../pages/dynamicPaginationTable';

test.describe('Dynamic Pagination Table', () => {
  let tablePage: DynamicPaginationTablePage;

  test.beforeEach(async ({ page }) => {
    tablePage = new DynamicPaginationTablePage(page);
    await tablePage.openPaginationTablePage();
  });

  test('should display table rows on load', async () => {
    await expect(tablePage.tableRows).not.toHaveCount(0);
  });

  test('should navigate to next page in table pagination', async () => {
    const firstPageInfo = await tablePage.getPaginationInfoText();

    await tablePage.goToNextPage();

    const secondPageInfo = await tablePage.getPaginationInfoText();

    expect(secondPageInfo).not.toBe(firstPageInfo);
    expect(secondPageInfo).toContain('Showing 4 to 6 of 10 entries');
  });

  test('should navigate back to previous page after moving next', async () => {
    const firstPageInfo = await tablePage.getPaginationInfoText();

    await tablePage.goToNextPage();
    await expect(tablePage.previousButton).toBeEnabled();

    await tablePage.goToPreviousPage();

    const returnedPageInfo = await tablePage.getPaginationInfoText();
    expect(returnedPageInfo).toBe(firstPageInfo);
  });
});