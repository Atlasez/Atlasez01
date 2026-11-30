import { expect, test } from "@playwright/test";

test.describe("アトラス文字ツール", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("atlas/ja/tools/");
  });

  test("漢字カードの入力をプレビューして端末内に保存する", async ({ page }) => {
    await expect(
      page.locator(".atlas-nav").getByRole("link", { name: "文字ツール" }),
    ).toHaveAttribute("href", "/atlas/ja/tools/");
    const character = page.locator('[data-draft-key="kanji-character"]');
    await character.fill("龍");

    await expect(page.locator('[data-kanji-preview="character"]')).toHaveText(
      "龍",
    );
    await expect(page.locator('[data-save-status="kanji"]')).toContainText(
      "保存しました",
    );

    await page.reload();
    await expect(
      page.locator('[data-draft-key="kanji-character"]'),
    ).toHaveValue("龍");
    await expect(page.locator('[data-kanji-preview="character"]')).toHaveText(
      "龍",
    );
  });

  test("古文のルビと漢文の返り点を縦書きで確認する", async ({ page }) => {
    await page.locator('[data-tool-select="vertical"]').click();
    const source = page.locator("[data-vertical-source]");
    await source.fill("｜春《はる》はあけぼの。");

    await expect(
      page.locator("[data-vertical-preview-body] ruby rt"),
    ).toHaveText("はる");
    await expect(page.locator("[data-vertical-preview-body]")).toHaveCSS(
      "writing-mode",
      "vertical-rl",
    );

    await page
      .locator('[data-draft-key="vertical-kind"]')
      .selectOption("kanbun");
    await source.fill("子曰");
    await page.locator('[data-vertical-insert="レ"]').click();
    await expect(source).toHaveValue("子曰レ");
  });

  test("かなを6点点字へ変換し、選択した点からUnicodeマスを追加する", async ({
    page,
  }) => {
    await page.locator('[data-tool-select="braille"]').click();
    await page.locator("[data-braille-kana-source]").fill("あいうえお");
    await expect(page.locator("[data-braille-kana-output]")).toHaveValue(
      "⠁⠃⠉⠋⠊",
    );
    await expect(page.locator("[data-braille-kana-count]")).toHaveText("5マス");

    await page.locator('[data-braille-mode="raw"]').click();
    await page.locator('[data-dot-toggle="1"]').click();
    await page.locator('[data-dot-toggle="4"]').click();
    await page.locator("[data-append-braille-cell]").click();

    await expect(page.locator("[data-braille-raw-source]")).toHaveValue("⠉");
    await expect(page.locator("[data-braille-raw-count]")).toHaveText("1マス");
  });
});
