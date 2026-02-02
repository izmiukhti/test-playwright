import { Page, Locator, expect } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartItem: Locator;
  readonly cartItemNames: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItem = page.locator(".cart_item");
    this.cartItemNames = page.locator(".inventory_item_name");
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
  }

  async verifyOnCartPage() {
    await expect(this.page).toHaveURL(/.*cart.html/);
    await expect(this.cartItem).toBeVisible();
  }

  async verifyProductInCart(productName: string) {
    await expect(this.cartItemNames).toContainText(productName);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
