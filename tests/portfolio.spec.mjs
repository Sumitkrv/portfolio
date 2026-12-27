import { expect, test } from "@playwright/test";

const projects = [
  { slug: "watch-party", title: "Watch Party" },
  { slug: "ai-heart-disease-predictor", title: "AI Heart Disease Predictor" },
];

test("recruiter essentials and homepage section links", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  expect((await page.goto("/")).status()).toBe(200);
  const hero = page.getByRole("region", { name: "Sumit Kumar Verma" });
  await expect(hero.getByRole("heading", { level: 1 })).toHaveText(
    "Sumit Kumar Verma",
  );
  await expect(hero.getByText("Full-Stack Software Developer")).toBeVisible();
  await expect(hero.getByText(/NSUT, graduating in 2027/)).toBeVisible();
  await expect(
    hero.getByText(/TypeScript · React · Next\.js · Node\.js/),
  ).toBeVisible();
  await expect(hero.getByText("550+", { exact: true })).toBeVisible();
  await expect(hero.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Sumitkrv",
  );
  await expect(hero.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/sumit-kumar-verma-99450028b",
  );
  await expect(hero.getByRole("link", { name: "LeetCode" })).toHaveAttribute(
    "href",
    "https://leetcode.com/u/sumit_kumar9/",
  );
  await expect(hero.getByRole("link", { name: "Email" })).toHaveAttribute(
    "href",
    /^mailto:/,
  );

  const navigation = page.getByRole("navigation", {
    name: "Primary navigation",
  });
  const sections = [
    ["Projects", "projects"],
    ["Experience", "experience"],
    ["Skills", "skills"],
    ["About", "about"],
    ["Coding", "coding"],
    ["Contact", "contact"],
  ];
  for (const [label, id] of sections) {
    await navigation.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
  await expect(
    page.getByRole("heading", { name: "Staqo Software Pvt. Ltd." }),
  ).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test("project routes, project links and the 404 recovery route", async ({
  page,
}) => {
  await page.goto("/");
  for (const { slug, title } of projects) {
    await page
      .getByRole("link", { name: `View case study for ${title}` })
      .click();
    await expect(page).toHaveURL(new RegExp(`/projects/${slug}$`));
    expect((await page.reload()).status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: `${title} GitHub repository` }).first(),
    ).toHaveAttribute("href", /^https:\/\/github\.com\/Sumitkrv\//);
    if (slug === "watch-party") {
      await expect(
        page.getByRole("link", { name: "Watch Party live demo" }).first(),
      ).toHaveAttribute("href", "https://watch-party-app-iota.vercel.app/");
    }
    const contents = page.getByRole("navigation", {
      name: "Case study sections",
    });
    await contents
      .getByRole("link", { name: "Architecture", exact: true })
      .click();
    await expect(page).toHaveURL(/#architecture$/);
    await expect(page.locator("#architecture")).toBeInViewport();
    const cover = page.getByRole("main").locator("img").first();
    await expect(cover).toHaveAttribute("alt", /\S/);
    await expect
      .poll(() => cover.evaluate((image) => image.naturalWidth))
      .toBeGreaterThan(0);
    await page.getByRole("link", { name: "All projects", exact: true }).click();
    await expect(page).toHaveURL(/\/#projects$/);
  }

  expect((await page.goto("/projects/production-smoke-missing")).status()).toBe(
    404,
  );
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  const footerBottom = await page
    .getByRole("contentinfo")
    .evaluate(
      (footer) => footer.getBoundingClientRect().bottom - window.innerHeight,
    );
  expect(Math.abs(footerBottom)).toBeLessThan(1);
  await expect(
    page.locator('meta[name="robots"][content*="noindex"]').first(),
  ).toHaveCount(1);
  await page.getByRole("link", { name: "Back to the portfolio" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Sumit Kumar Verma",
  );
});

test("mobile menu focus, persistent theme, and resume view and download", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const theme = page.getByRole("button", { name: "Dark mode" });
  await expect(theme).toHaveAttribute("aria-pressed", "false");
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Navigation" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.press("Enter");
  await dialog
    .getByRole("link", { name: "Contact", exact: true })
    .press("Enter");
  await expect(dialog).toBeHidden();
  await expect(page.locator("#contact")).toBeFocused();

  await theme.click();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);

  const resume = page.getByRole("link", {
    name: "View résumé PDF",
    exact: true,
  });
  await expect(resume).toHaveAttribute("href", "/resume.pdf");
  const pdf = await request.get(await resume.getAttribute("href"));
  expect(pdf.ok()).toBe(true);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect(pdf.headers()["x-robots-tag"]).toBe("noindex");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  const download = page.waitForEvent("download");
  await page
    .getByRole("link", { name: "Download Resume", exact: true })
    .click();
  expect((await download).suggestedFilename()).toBe(
    "Sumit-Kumar-Verma-Resume.pdf",
  );
});

test("contact validation, draft creation, and email copy", async ({
  page,
  context,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#contact");
  const form = page.getByRole("form", { name: "Write an email draft" });
  const prepare = form.getByRole("button", { name: "Prepare email draft" });
  await prepare.click();
  const name = form.getByRole("textbox", { name: "Name", exact: true });
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await name.fill("Portfolio QA");
  await form.getByLabel("Email", { exact: true }).fill("qa@example.invalid");
  await form
    .getByLabel("Message", { exact: true })
    .fill("Local email draft smoke test.");
  await prepare.click();
  await expect(
    form.getByRole("link", { name: "Open email app" }),
  ).toHaveAttribute("href", /^mailto:.*body=.*Local%20email%20draft/);
  const contact = page.getByRole("region", { name: "Contact", exact: true });
  const address = (
    await contact.getByRole("link", { name: "Email me" }).getAttribute("href")
  ).slice(7);
  await contact.getByRole("button", { name: "Copy email address" }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(address);
  const unavailable = await request.post("/api/contact", { data: {} });
  expect(unavailable.status()).toBe(503);
});

test("mobile navigation focuses the destination after changing pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/watch-party");
  await expect(page.getByRole("button", { name: "Dark mode" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await page.getByRole("button", { name: "Open navigation" }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Navigation" });
  await dialog
    .getByRole("link", { name: "Contact", exact: true })
    .press("Enter");
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(dialog).toBeHidden();
  await expect(page.locator("#contact")).toBeFocused();
});

test("Back restores the homepage section, its scroll position and active link", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  const aboutLink = nav.getByRole("link", { name: "About", exact: true });
  await aboutLink.click();
  await expect(page).toHaveURL(/\/#about$/);
  await expect(aboutLink).toHaveAttribute("aria-current", "location");
  const offset = await page.evaluate(() => scrollY);
  await page
    .locator("#about")
    .getByRole("link", { name: "Watch Party" })
    .click();
  await expect(page).toHaveURL(/\/projects\/watch-party$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/#about$/);
  await expect(page.locator("#about-heading")).toBeInViewport();
  await expect(aboutLink).toHaveAttribute("aria-current", "location");
  await expect
    .poll(async () => Math.abs((await page.evaluate(() => scrollY)) - offset))
    .toBeLessThan(4);
});

test("the skip link moves keyboard focus to the main content", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Dark mode" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("delayed GitHub results keep the contact section stationary at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  let releaseResponse;
  const waiting = new Promise((resolve) => {
    releaseResponse = resolve;
  });
  await page.route("**/api/coding-activity", async (route) => {
    await waiting;
    await route.fulfill({
      json: {
        repositories: 3,
        events: [1, 2, 3].map((id) => ({
          id: String(id),
          action: "Pull request activity",
          repository: `test-repository-owner/a-long-repository-name-that-needs-ellipsis-at-mobile-widths-${id}`,
          date: "2026-12-26T12:00:00.000Z",
        })),
      },
    });
  });
  try {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.locator("#coding").scrollIntoViewIfNeeded();
    await expect(page.getByText("Loading GitHub activity…")).toBeVisible();
    const contactTop = () =>
      page
        .locator("#contact")
        .evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
    const before = await contactTop();
    releaseResponse();
    await expect(
      page.getByText("Pull request activity", { exact: true }),
    ).toHaveCount(3);
    expect(Math.abs((await contactTop()) - before)).toBeLessThan(1);
    await expect(
      page.getByRole("link", { name: "Code360 profile" }),
    ).toHaveAttribute(
      "href",
      "https://www.naukri.com/code360/profile/sumitkrv",
    );
  } finally {
    releaseResponse();
  }
});

test("coding activity has loading and failure states plus static evidence", async ({
  page,
}) => {
  let releaseResponse;
  const waiting = new Promise((resolve) => {
    releaseResponse = resolve;
  });
  await page.route("**/api/coding-activity", async (route) => {
    await waiting;
    await route.fulfill({ status: 503, json: { unavailable: true } });
  });
  try {
    await page.goto("/");
    const coding = page.getByRole("region", {
      name: "Coding activity",
      exact: true,
    });
    await coding.scrollIntoViewIfNeeded();
    await expect(coding.getByText("Loading GitHub activity…")).toBeVisible();
    releaseResponse();
    await expect(
      coding.getByText("The recent activity feed is currently unavailable."),
    ).toBeVisible();
    await expect(coding.getByText("550+", { exact: true })).toBeVisible();
    await expect(
      coding.getByRole("link", { name: "GitHub profile", exact: true }),
    ).toBeVisible();
  } finally {
    releaseResponse();
  }
});

test("a malformed successful GitHub response keeps the homepage usable", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/api/coding-activity", (route) =>
    route.fulfill({ json: { repositories: 4, events: "unexpected payload" } }),
  );
  await page.goto("/");
  const coding = page.getByRole("region", {
    name: "Coding activity",
    exact: true,
  });
  await coding.scrollIntoViewIfNeeded();
  await expect(
    coding.getByText("The recent activity feed is currently unavailable."),
  ).toBeVisible();
  await expect(coding.getByText("550+", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Sumit Kumar Verma",
  );
  expect(errors).toEqual([]);
});

test("metadata, sharing images, crawler controls and application icons", async ({
  page,
  request,
}) => {
  const canonicalOrigin = process.env.SMOKE_CANONICAL_ORIGIN;
  const paths = ["/", ...projects.map(({ slug }) => `/projects/${slug}`)];
  const titles = new Set();
  for (const pathname of paths) {
    const response = await page.goto(pathname);
    expect(response.headers()["x-content-type-options"]).toBe("nosniff");
    expect(response.headers()["x-frame-options"]).toBe("DENY");
    titles.add(await page.title());
    for (const tag of [
      'meta[name="description"]',
      'meta[property="og:title"]',
      'meta[name="twitter:card"]',
    ]) {
      await expect(page.locator(tag)).toHaveAttribute("content", /\S/);
    }
    const data = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    );
    const types = data["@graph"].map((item) => item["@type"]);
    expect(types).toContain(
      pathname === "/" ? "ProfilePage" : "SoftwareSourceCode",
    );

    if (canonicalOrigin) {
      const imagePath = pathname.replace(/^\/projects\//, "/share-image/");
      const expectedImage = pathname === "/" ? "/share-image" : imagePath;
      await expect(page.locator('link[rel="canonical"]')).toHaveJSProperty(
        "href",
        `${canonicalOrigin}${pathname}`,
      );
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        `${canonicalOrigin}${expectedImage}`,
      );
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
        "content",
        `${canonicalOrigin}${expectedImage}`,
      );
      await expect(
        page.locator('meta[property="og:image:alt"]'),
      ).toHaveAttribute("content", /\S/);
      expect(types).toContain(pathname === "/" ? "WebSite" : "BreadcrumbList");
    } else if ((await page.locator('link[rel="canonical"]').count()) === 0) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        /noindex/,
      );
    }
  }
  expect(titles.size).toBe(3);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
    "href",
    /^\/icon/,
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    "href",
    /^\/apple-icon/,
  );

  const assets = [
    ["/icon", 96, 96],
    ["/apple-icon", 180, 180],
    ["/share-image", 1200, 630],
    ...projects.map(({ slug }) => [`/share-image/${slug}`, 1200, 630]),
  ];
  for (const [pathname, width, height] of assets) {
    const image = await request.get(pathname);
    expect(image.ok()).toBe(true);
    expect(image.headers()["content-type"]).toContain("image/png");
    const png = await image.body();
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([
      width,
      height,
    ]);
  }
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /api/");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  if (canonicalOrigin) {
    expect(robots).toContain(`Sitemap: ${canonicalOrigin}/sitemap.xml`);
    for (const pathname of paths) {
      expect(sitemap).toContain(`<loc>${canonicalOrigin}${pathname}</loc>`);
    }
  } else if (!robots.includes("Sitemap:")) {
    expect(sitemap).not.toContain("<loc>");
  }
});
