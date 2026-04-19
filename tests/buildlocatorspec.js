const { test, expect } = require("@playwright/test");

test("Built in locators", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );  const logo = await page.getByAltText("company-branding");
  await expect(logo).toBeVisible();
  //<img data-v-17f5fb62="" src="/web/images/ohrm_branding.png?v=1763650546848" alt="company-branding">
  await expect(logo).toBeVisible();
    await page.getByPlaceholder("Username").fill("Admin");
    //<input data-v-1f99f73c="" class="oxd-input oxd-input--active" name="username" placeholder="Username" autofocus="">
  await page.getByRole("button", { type: "submit" }).click();
  //<button data-v-10d463b7="" data-v-0af708be="" type="submit" class="oxd-button oxd-button--medium oxd-button--main orangehrm-login-button"><!----> Login <!----></button>
  });
