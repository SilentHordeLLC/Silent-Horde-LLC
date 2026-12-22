import { expect, test } from "@playwright/test";

test("keep the mobile announcement clear of content and remember dismissal", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");

  const announcement = page.getByRole("complementary", { name: "Site announcement" });
  await expect(announcement).toContainText("Under Construction — This site is actively being updated. Some features, pages, and content are still in progress.");

  const main = page.getByRole("main");
  await expect.poll(async () => {
    const banner = await announcement.boundingBox();
    const content = await main.boundingBox();
    return !!banner && !!content && content.y >= banner.y + banner.height;
  }).toBe(true);

  await page.getByRole("link", { name: /Enter the Horde/i }).click();
  await expect(page).toHaveURL(/#series$/);
  const directory = page.getByRole("region", { name: "Company directory" });
  await expect.poll(async () => {
    const banner = await announcement.boundingBox();
    const content = await directory.boundingBox();
    return !!banner && !!content && banner.y === 0 && content.y >= banner.height;
  }).toBe(true);

  await announcement.getByRole("button", { name: "Dismiss announcement" }).click();
  await expect(announcement).toBeHidden();
  await page.reload();
  await expect(announcement).toBeHidden();
});
