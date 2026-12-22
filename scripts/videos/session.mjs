// Signs in to a running installation and chooses the demo company of a language.
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { words } from "./scenes.mjs";

const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_PATH || "playwright",
);
const origin = process.env.WORKSPACE_URL || "https://nabs.localhost";

export const launch = () =>
  chromium.launch({
    executablePath: process.env.CHROME_PATH,
    args: ["--no-sandbox", "--no-proxy-server", "--hide-scrollbars"],
  });

export async function signIn(browser, lang, options) {
  const text = words[lang];
  const password = await readFile(process.env.WORKSPACE_PASSWORD_FILE, "utf8");
  const context = await browser.newContext({
    locale: text.locale,
    timezoneId: "Europe/Berlin",
    ignoreHTTPSErrors: true,
    bypassCSP: true,
    ...options,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  // Records open only with the company in the address.
  let scope = "";
  const open = async (path) => {
    await page.goto(origin + path + scope);
    await page.locator("main").waitFor();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);
  };
  await page.goto(origin);
  await page.locator("#username").fill(process.env.WORKSPACE_USER);
  await page.locator("#password").fill(password.trim());
  await page.locator("#kc-login, button[type=submit]").first().click();
  await page.waitForURL((url) => !url.pathname.startsWith("/realms/"));
  const company = page.getByRole("button", {
    name: /Mandant und Organisation|Company and organization/,
  });
  await company.click();
  await page
    .locator("[role=menuitem], [role=menuitemradio], [role=option]")
    .filter({ hasText: text.company })
    .first()
    .click();
  await company.filter({ hasText: text.company }).waitFor();
  await page.waitForTimeout(1500);
  await page.waitForLoadState("networkidle");
  await page.locator('main a[href*="tenant="]').first().waitFor();
  const { searchParams } = new URL(
    await page.locator('main a[href*="tenant="]').first().getAttribute("href"),
    origin,
  );
  scope = `?tenant=${searchParams.get("tenant")}&organization=${searchParams.get("organization")}`;
  return { page, context, open };
}
