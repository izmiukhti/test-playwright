import { test, expect } from "@playwright/test";

test("Swag Labs", async ({ page }) => {
  await test.step("Login sebagai standard_user", async () => {
    await page.goto("https://www.saucedemo.com");

    await page.getByRole("textbox", { name: "Username" }).fill("standard_user");
    await page.getByRole("textbox", { name: "Password" }).fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL(/.*inventory.html/);
  });

  // await test.step("Tambah 1 produk ke keranjang", async () => {
  //   await page.getByRole("button", { name: "Add to cart" }).first().click();
  //   await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  // });

  await test.step(
    "Tambah produk random ke keranjang lalu verify di cart",
    async () => {
      const buttons = page.getByRole("button", { name: "Add to cart" });
      const count = await buttons.count();

      const randomIndex = Math.floor(Math.random() * count);

      const productName = await page
        .locator(".inventory_item_name")
        .nth(randomIndex)
        .innerText();

      console.log("Produk yang dipilih:", productName);

      await buttons.nth(randomIndex).click();
      await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

      await page.locator('[data-test="shopping-cart-link"]').click();

      await expect(page.locator(".inventory_item_name")).toContainText(
        productName
      );
    }
  );

  await test.step("Buka cart dan mulai checkout", async () => {
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/.*cart.html/);

    await expect(page.locator(".cart_item")).toBeVisible();

    await page.getByRole("button", { name: "Checkout" }).click();
  });

  await test.step("Isi form checkout dan selesaikan order", async () => {
    await page.getByRole("textbox", { name: "First Name" }).fill("iz");
    await page.getByRole("textbox", { name: "Last Name" }).fill("mi");
    await page.getByRole("textbox", { name: "Zip/Postal Code" }).fill("123");
    await page.getByRole("button", { name: "Continue" }).click();

    await page.getByRole("button", { name: "Finish" }).click();

    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.getByText("Thank you for your order!")).toBeVisible();
  });
});
