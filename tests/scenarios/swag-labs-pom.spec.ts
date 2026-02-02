// tests/scenarios/swag-labs-pom.spec.ts
import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";

test("Swag Labs - complete checkout flow with random product (POM)", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await test.step("Login sebagai standard_user", async () => {
    const username = process.env.VALID_USERNAME;
    const password = process.env.VALID_PASSWORD;

    if (!username || !password) {
      throw new Error("VALID_USERNAME / PASSWORD belum diisi di .env");
    }

    await loginPage.goto();
    await loginPage.login(username, password);
  });

  let selectedProductName = "";

  await test.step("Tambah produk random ke keranjang", async () => {
    selectedProductName = await inventoryPage.addRandomProductToCart();
    console.log("Produk yang dipilih:", selectedProductName);
  });

  await test.step("Buka cart dan verifikasi produk", async () => {
    await inventoryPage.openCart();
    await cartPage.verifyOnCartPage();
    await cartPage.verifyProductInCart(selectedProductName);
  });

  await test.step("Isi form checkout dan selesaikan order", async () => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutForm("iz", "mi", "123");
    await checkoutPage.finishOrder();
    await checkoutPage.verifyOrderCompleted();
  });
});
