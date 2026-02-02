import { Page, Locator, expect } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly inventoryList: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryList = page.locator(".inventory_list");
    this.inventoryItems = page.locator(".inventory_item");
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async verifyOnInventoryPage() {
    await expect(this.inventoryList).toBeVisible();
  }

  async addRandomProductToCart(): Promise<string> {
    const count = await this.inventoryItems.count();
    if (count === 0) {
      throw new Error("Tidak ada produk di inventory.");
    }

    const randomIndex = Math.floor(Math.random() * count);
    const randomItem = this.inventoryItems.nth(randomIndex);

    const productName = await randomItem
      .locator(".inventory_item_name")
      .innerText();

    // tombol Add to cart ada di dalam item yang sama
    await randomItem.getByRole("button", { name: "Add to cart" }).click();

    await expect(this.cartBadge).toHaveText("1");

    return productName;
  }

  async openCart() {
    await this.cartLink.click();
  }
}
