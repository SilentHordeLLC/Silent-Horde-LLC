import { expect, test } from "@playwright/test";

test("browse the company directory and find legal contact details", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Silent Horde LLC", exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "Silent Horde LLC seal" })).toHaveJSProperty("naturalWidth", 839);
  await expect(page.getByRole("banner")).toHaveCount(0);

  await page.getByRole("link", { name: "Explore the series" }).click();
  await expect(page).toHaveURL(/#series$/);
  const solutions = page.getByRole("article", { name: "Silent Horde Solutions" });
  const media = page.getByRole("article", { name: "Silent Horde Media" });
  const publishing = page.getByRole("article", { name: "Silent Horde Publishing" });
  await expect(solutions.getByRole("link", { name: "silenthordesolutions.com" })).toHaveAttribute("href", "https://silenthordesolutions.com");
  await expect(media.getByRole("link", { name: "silenthordemedia.com" })).toHaveAttribute("href", "https://silenthordemedia.com");
  await expect(media.getByRole("link", { name: "Binxwink" })).toHaveAttribute("href", "https://binxwink.com");
  await expect(media.getByRole("link", { name: "Rune Realm Photography" })).toHaveAttribute("href", "https://runerealmphotography.com");
  await expect(publishing.getByRole("link", { name: "silenthordepublishing.com" })).toHaveAttribute("href", "https://silenthordepublishing.com");
  await expect(publishing.getByRole("link", { name: "Elyse Corveau" })).toHaveAttribute("href", "https://elysecorveau.com");

  const footer = page.getByRole("contentinfo", { name: "Impressum" });
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.getByText(/Managing Member/i)).toHaveCount(0);
  await expect(footer.getByText("Location: Youngstown, Ohio, USA")).toBeVisible();
  await expect(footer.getByRole("link", { name: "contact@silenthorde.com" })).toHaveAttribute("href", "mailto:contact@silenthorde.com");
  await expect(footer.getByRole("link", { name: "330-548-6063" })).toHaveAttribute("href", "tel:+13305486063");
});
