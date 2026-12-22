import { test, expect } from "@playwright/test";

test(
  "Build B validates the demo bag, totals orders, and restores order history",
  async ({ page }) => {
    await page.goto("/midnight-arcade/build-b.html");

    await expect(page).toHaveTitle("Build B — Midnight Arcade");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "READY PLAYER ONE?",
    );
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "THE GAME JUST GOT A DRESS CODE.",
    );
    await expect(page.locator(".product-intro")).toContainText(
      "PRESS START. LET THE NOSTALGIA TAKE OVER.",
    );
    await expect(page.locator(".product-description")).toContainText(
      "Some things never go out of style.",
    );
    await expect(page.locator(".price")).toContainText("$28");
    await expect(page.locator('input[name="size"]')).toHaveCount(4);

    await page.getByRole("button", { name: /add to player bag/i }).click();
    await expect(page.locator("#size-error")).toBeVisible();
    await expect(page.locator("#bag-count")).toHaveText("0");

    await page.locator('input[name="size"][value="M"]').check();
    await page.locator("#quantity").fill("0");
    await page.getByRole("button", { name: /add to player bag/i }).click();
    await expect(page.locator("#bag-count")).toHaveText("0");
    expect(
      await page.locator("#quantity").evaluate((input) => input.validity.valid),
    ).toBe(false);

    await page.locator("#quantity").fill("2");
    await page.getByRole("button", { name: /add to player bag/i }).click();
    await expect(page.locator("#bag-count")).toHaveText("2");
    await expect(page.locator("#bag-items")).toContainText(
      "White T-shirt · Size M · Quantity 2",
    );
    await expect(page.locator("#checkout-total")).toHaveText("$56.00");

    await page.locator("#place-order").click();
    const status = await page.locator("#order-status").textContent();
    const reference = status?.match(/MA-[A-Z0-9]+/)?.[0];
    expect(reference).toBeTruthy();
    await expect(page.locator("#order-history-list")).toContainText(reference);
    await expect(page.locator("#order-history-list")).toContainText("$56.00");
    await expect(page.locator("#bag-count")).toHaveText("0");

    await page.reload();
    await expect(page.locator("#order-history-list")).toContainText(reference);
    await expect(page.locator("#order-history-list")).toContainText("$56.00");
  },
);

test(
  "Build B limits the entire demo bag to 20 shirts across sizes",
  async ({ page }) => {
    await page.goto("/midnight-arcade/build-b.html");

    await page.locator('input[name="size"][value="S"]').check();
    await page.locator("#quantity").fill("10");
    await page.getByRole("button", { name: /add to player bag/i }).click();
    await expect(page.locator("#bag-count")).toHaveText("10");

    await page.locator('input[name="size"][value="M"]').check();
    await page.locator("#quantity").fill("10");
    await page.getByRole("button", { name: /add to player bag/i }).click();
    await expect(page.locator("#bag-count")).toHaveText("20");

    await page.locator('input[name="size"][value="L"]').check();
    await page.locator("#quantity").fill("1");
    await page.getByRole("button", { name: /add to player bag/i }).click();
    await expect(page.locator("#bag-count")).toHaveText("20");
    expect(
      await page.locator("#quantity").evaluate((input) => input.validity.valid),
    ).toBe(false);
  },
);
