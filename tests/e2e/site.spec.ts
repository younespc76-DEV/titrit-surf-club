import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import path from "path";

const SCREENSHOT_DIR = path.resolve(process.cwd(), "docs", "screenshots");

test.describe("TITRIT SURF CLUB — End-to-End, Responsive, RTL & Accessibility QA", () => {
  test("Desktop homepage renders all sections, 0 broken images, 0 overflow, captures screenshot", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desktop", "Desktop-only suite");

    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/", { waitUntil: "networkidle" });
    // Allow session intro animation (~1.85s) to complete naturally
    await page.waitForTimeout(2300);

    await expect(page.getByRole("heading", { level: 1 })).toContainText(/follow your star\./i);
    await expect(page.getByText(/wake up by the atlantic\./i)).toBeVisible();
    await expect(page.getByText(/every wave is a new beginning\./i)).toBeVisible();
    await expect(page.getByText(/find your perfect escape\./i)).toBeVisible();
    await expect(page.getByText(/the atlantic is calling\./i)).toBeVisible();
    await expect(page.getByText(/your next adventure starts here\./i)).toBeVisible();

    // Verify no horizontal overflow at 1440px
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    );
    expect(overflow).toBe(false);

    // Verify zero broken images across loaded DOM
    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.src)
    );
    expect(brokenImages).toEqual([]);

    // Capture full-page, hero, 3D surfboard, Explore Map, and Sunset CTA desktop screenshots
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "01-desktop-homepage-hero.png") });
    const surfboardHeading = page.getByText(/crafted for atlantic lines\./i);
    await surfboardHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "11-homepage-3d-surfboard.png") });

    const exploreHeading = page.getByText(/the atlantic is calling\./i);
    await exploreHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "12-homepage-explore-map.png") });

    const ctaHeading = page.getByText(/your next adventure starts here\./i);
    await ctaHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "13-homepage-final-cta.png") });

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "01-desktop-homepage-full.png"),
      fullPage: true,
    });

    // Accessibility check via axe-core (WCAG 2.2 AA ruleset)
    const axeResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .exclude("canvas")
      .analyze();
    expect(axeResults.violations.filter((v) => v.impact === "critical")).toEqual([]);

    // Filter out benign WebGL software renderer notices if any
    const criticalErrors = consoleErrors.filter(
      (e) => !e.toLowerCase().includes("webgl") && !e.toLowerCase().includes("three")
    );
    expect(criticalErrors).toEqual([]);
  });

  test("All key secondary pages render cleanly and capture QA screenshots", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desktop", "Desktop-only suite");

    const routes: { path: string; shot: string; text: string }[] = [
      { path: "/stay", shot: "03-accommodation-page.png", text: "Shared Dormitories" },
      { path: "/surf", shot: "04-surf-page.png", text: "Every wave is a new beginning." },
      { path: "/packages", shot: "05-packages-page.png", text: "Surf & Stay" },
      { path: "/gallery", shot: "06-gallery-page.png", text: "Light, salt, and warm earth." },
      { path: "/booking", shot: "07-booking-interface.png", text: "Share your dream Atlantic stay." },
      { path: "/contact", shot: "08-contact-page.png", text: "Start a conversation." },
      { path: "/ar", shot: "09-arabic-rtl-homepage.png", text: "اتبع نجمتك." },
      { path: "/en/admin", shot: "10-admin-dashboard.png", text: "Administrator Sign In" },
    ];

    for (const r of routes) {
      await page.goto(r.path, { waitUntil: "networkidle" });
      if (r.path === "/ar") {
        await page.waitForTimeout(2300);
        const dir = await page.evaluate(() => document.documentElement.dir);
        expect(dir).toBe("rtl");
      }
      await expect(page.getByText(r.text).first()).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
      );
      expect(overflow, `Horizontal overflow on ${r.path}`).toBe(false);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, r.shot) });
    }
  });

  test("Interactive 8-step reservation interest wizard works end-to-end", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desktop", "Desktop-only suite");

    await page.goto("/booking", { waitUntil: "networkidle" });
    // Step 1 -> Step 2
    await page.getByRole("button", { name: /next/i }).click();
    // Step 2 -> Step 3
    await page.getByRole("button", { name: /next/i }).click();
    // Step 3 -> Step 4
    await page.getByRole("button", { name: /next/i }).click();
    // Step 4 -> Step 5
    await page.getByRole("button", { name: /next/i }).click();
    // Step 5 -> Step 6
    await page.getByRole("button", { name: /next/i }).click();
    // Fill Step 6 guest details
    await page.locator("#guest-name").fill("Nadia Amrani");
    await page.locator("#guest-email").fill("nadia@example.com");
    await page.locator("#guest-phone").fill("+212612345678");
    await page.locator("#guest-country").fill("Morocco");
    await page.getByRole("button", { name: /next/i }).click();
    // Step 7 Summary -> Step 8 Submit
    await expect(page.getByText("Nadia Amrani")).toBeVisible();
    await page.getByRole("button", { name: /submit reservation interest/i }).click();
    await expect(page.getByText(/INT-/)).toBeVisible();
  });

  test("French locale, custom 404, and reduced-motion mode work properly", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desktop", "Desktop-only suite");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/fr", { waitUntil: "networkidle" });
    await expect(page.getByText("Une échappée atlantique à l'âme amazighe.")).toBeVisible();

    const notFoundRes = await page.goto("/this-route-does-not-exist-404", {
      waitUntil: "networkidle",
    });
    expect(notFoundRes?.status()).toBe(404);
    await expect(page.getByText("Lost beyond the reef.")).toBeVisible();
  });

  test("Mobile homepage (390px) & responsive widths (320px, 768px, 1280px, 1920px) have zero overflow", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-mobile", "Mobile suite");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/follow your star\./i);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "02-mobile-homepage.png") });

    // Open mobile menu
    await page.getByRole("button", { name: /open navigation menu/i }).click();
    await expect(page.getByRole("dialog", { name: /mobile navigation/i })).toBeVisible();
    await page.getByRole("button", { name: /close navigation menu/i }).click();

    // Verify zero horizontal overflow across key responsive breakpoints
    for (const width of [320, 375, 430, 768, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
      );
      expect(overflow, `Overflow detected at ${width}px`).toBe(false);
    }
  });
});
