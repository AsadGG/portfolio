import { expect, test } from "@playwright/test";

test("the hero opens the project list and filters by engagement", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "View projects" }).click();
  const filters = page.getByRole("group", { name: "Filter projects" });
  await expect(filters).toBeInViewport();
  const cards = page.locator("#experience").getByRole("link");
  await expect(cards).toHaveCount(18);
  await filters.getByRole("button", { name: "2Cimple" }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards).toHaveAccessibleName("Open Nano");
  await filters.getByRole("button", { name: "Freelance" }).click();
  await expect(cards).toHaveCount(5);
  await filters.getByRole("button", { name: "All projects" }).click();
  await expect(cards).toHaveCount(18);
});

test("Experience lists Engagements in order with dates and location", async ({
  page,
}) => {
  await page.goto("/");

  const experience = page.locator("#experience");
  await expect(
    experience.getByRole("heading", { level: 2, name: "Experience" }),
  ).toBeVisible();
  await expect(experience.getByRole("heading", { level: 3 })).toHaveText([
    "UrApp Technologies",
    "2Cimple",
    "Freelance",
  ]);
  await expect(experience.getByText("Jan 2024 – Present")).toBeVisible();
  await expect(experience.getByText("Karachi, Pakistan")).toBeVisible();
});

test("Experience can retry its failed document while other sections remain available", async ({
  page,
}) => {
  let blocked = true;
  await page.route("**/content/engagements.json", async (route) => {
    if (!blocked) {
      await route.continue();
      return;
    }
    await route.fulfill({
      status: 503,
      contentType: "text/plain",
      body: "unavailable",
    });
  });

  await page.goto("/");
  const experience = page.locator("#experience");
  const about = page.locator('[data-section="about"]');
  const retry = experience.getByRole("button", { name: "Retry" });
  await expect(retry).toBeVisible();
  await expect(about.getByRole("button", { name: "Retry" })).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Skills" }).getByText("TypeScript"),
  ).toBeVisible();

  blocked = false;
  await retry.click();
  await expect(
    experience.getByRole("heading", { level: 2, name: "Experience" }),
  ).toBeVisible();
});

test("Experience shows ordered Project cards with Skill chips and Client names", async ({
  page,
}) => {
  await page.goto("/");

  const experience = page.locator("#experience");
  const urapp = experience
    .getByRole("heading", { level: 3, name: "UrApp Technologies" })
    .locator("xpath=ancestor::li[1]");
  await expect(urapp.getByRole("heading", { level: 4 })).toHaveText([
    "Sunday Market",
    "WedWise",
    "Private Crypto Mining Club (PCMC)",
    "Azaad",
    "Siddiq & Sons",
    "Sports Fan",
    "New Earth",
    "Fit and Fight",
    "MD AIDer",
    "ViraCore Browser",
    "UR Salon",
    "UR Laundry",
  ]);
  const cimple = experience
    .getByRole("heading", { level: 3, name: "2Cimple" })
    .locator("xpath=ancestor::li[1]");
  await expect(cimple.getByRole("heading", { level: 4 })).toHaveText(["Nano"]);
  await expect(urapp.getByText("React", { exact: true }).first()).toBeVisible();
  await expect(urapp.getByText("ky", { exact: true }).first()).toBeVisible();

  const freelance = experience
    .getByRole("heading", { level: 3, name: "Freelance" })
    .locator("xpath=ancestor::li[1]");
  await expect(freelance.getByRole("heading", { level: 4 })).toHaveText([
    "Gripsun Privilege Club",
    "DOWC",
    "BUTT-EMS",
    "Rameen Solar",
    "Inverex Loyalty",
  ]);
  await expect(
    freelance.getByRole("heading", {
      level: 4,
      name: "Gripsun Privilege Club",
    }),
  ).toBeVisible();
  await expect(
    freelance.getByText("Client: Gripsun", { exact: true }),
  ).toBeVisible();
});

test("Project cards show their first Image", async ({ page }) => {
  await page.goto("/");

  const experience = page.locator("#experience");
  const wedWiseCard = experience
    .getByRole("heading", { level: 4, name: "WedWise" })
    .locator("xpath=../..");
  await wedWiseCard.scrollIntoViewIfNeeded();
  const thumbnail = wedWiseCard.getByRole("img");
  await expect(thumbnail).toHaveAttribute(
    "alt",
    "WedWise Web app screen for Wedding Dashboard.",
  );
  await expect
    .poll(() =>
      thumbnail.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);

  const cryptoCard = experience
    .getByRole("heading", {
      level: 4,
      name: "Private Crypto Mining Club (PCMC)",
    })
    .locator("xpath=../..");
  await cryptoCard.scrollIntoViewIfNeeded();
  const pcmcThumbnail = cryptoCard.getByRole("img");
  await expect(pcmcThumbnail).toHaveAttribute(
    "alt",
    "Private Crypto Mining Club (PCMC) Customer app screen for PCMC Dashboard.",
  );
  await expect
    .poll(() =>
      pcmcThumbnail.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
});

test("Gripsun card combines Part Skills and uses its Web Console image", async ({
  page,
}) => {
  await page.goto("/");

  const experience = page.locator("#experience");
  const gripsunCard = experience
    .getByRole("heading", { level: 4, name: "Gripsun Privilege Club" })
    .locator("xpath=../..");
  const skills = gripsunCard.getByRole("list", {
    name: "Skills used in Gripsun Privilege Club",
  });

  await expect(skills.getByText("Fastify", { exact: true })).toBeVisible();
  await expect(skills.getByText("Playwright", { exact: true })).toBeVisible();
  await expect(skills.getByText("Expo", { exact: true })).toBeVisible();

  const thumbnail = gripsunCard.getByRole("img", {
    name: "Gripsun Privilege Club Web Console screen for Home.",
  });
  await thumbnail.scrollIntoViewIfNeeded();
  await expect(thumbnail).toHaveAttribute(
    "src",
    /images\/gripsun\/admin-console\/00-home\.webp$/,
  );
  await expect
    .poll(() =>
      thumbnail.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
});

test("Experience can retry a failed Project document without showing Retry elsewhere", async ({
  page,
}) => {
  let blocked = true;
  await page.route("**/content/projects.json", async (route) => {
    if (!blocked) {
      await route.continue();
      return;
    }
    await route.fulfill({
      status: 503,
      contentType: "text/plain",
      body: "unavailable",
    });
  });

  await page.goto("/");
  const experience = page.locator("#experience");
  const about = page.locator('[data-section="about"]');
  const retry = experience.getByRole("button", { name: "Retry" });
  await expect(retry).toBeVisible();
  await expect(about.getByRole("button", { name: "Retry" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Retry" })).toHaveCount(1);

  blocked = false;
  await retry.click();
  await expect(
    experience.getByRole("heading", { level: 2, name: "Experience" }),
  ).toBeVisible();
  await expect(
    experience.getByRole("heading", { level: 4, name: "WedWise" }),
  ).toBeVisible();
});
