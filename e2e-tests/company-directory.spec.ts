import { expect, test } from "@playwright/test";

test("browse the company directory and find legal contact details", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Silent Horde LLC", exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "Silent Horde LLC seal" })).toHaveJSProperty("naturalWidth", 839);
  await expect(page.getByRole("banner")).toHaveCount(0);

  await page.getByRole("link", { name: /Enter the Horde/i }).click();
  await expect(page).toHaveURL(/#series$/);
  const directory = page.getByRole("region", { name: "Company directory" });
  const solutions = directory.getByRole("link", { name: "Silent Horde Solutions", exact: true });
  const media = directory.getByRole("link", { name: "Silent Horde Media", exact: true });
  const publishing = directory.getByRole("link", { name: "Silent Horde Publishing", exact: true });
  await expect(solutions).toHaveAttribute("href", "https://silenthordesolutions.com");
  await expect(media).toHaveAttribute("href", "https://silenthordemedia.com");
  await expect(publishing).toHaveAttribute("href", "https://silenthordepublishing.com");
  await expect(solutions).toHaveAccessibleDescription("Consulting, tools, and operational systems.");
  await expect(media).toHaveAccessibleDescription("Digital studio, audio, visuals, and creative production.");
  await expect(publishing).toHaveAccessibleDescription("Independent imprint for dark fantasy, poetry, and nonfiction.");
  await expect(directory.getByRole("link")).toHaveCount(3);

  const footer = page.getByRole("contentinfo", { name: "Company Details" });
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.getByText(/Managing Member/i)).toHaveCount(0);
  await expect(footer.getByText("Location: Youngstown, Ohio, USA")).toBeVisible();
  await expect(footer.getByRole("link", { name: "contact@silenthorde.com" })).toHaveAttribute("href", "mailto:contact@silenthorde.com");
  await expect(footer.getByRole("link", { name: "330-548-6063" })).toHaveAttribute("href", "tel:+13305486063");
});
