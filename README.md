# learn-playwright

Playwright の学習用リポジトリ。

## セットアップ

```bash
# 依存パッケージのインストール
npm install

# Playwright のブラウザをダウンロード
npx playwright install
```

## リポジトリ構成

```
tests/
  github-search.ts              # GitHub検索のスクリプト（Playwright APIを直接使用）
  testcase/
    base/
      base-page.ts              # Page Object の基底クラス
    locators/
      main-page-locators.ts     # python.org トップページのロケーター定義
      search-results-page-locators.ts  # 検索結果ページのロケーター定義
    pages/
      main-page.ts              # python.org トップページの Page Object
      search-results-page.ts    # 検索結果ページの Page Object
    specs/
      python-org-search.spec.ts # python.org での検索テスト
playwright.config.ts            # Playwright の設定ファイル
```

## Page Object Model（POM）について

このリポジトリでは Page Object Model パターンを採用している。
POM はページごとにクラスを作り、要素の操作やロケーターをテストコードから分離するデザインパターン。

**メリット:**
- テストコードがシンプルになり、何をテストしているか読みやすくなる
- UI が変わったときにページクラスだけ修正すれば済む（テストコード側は変更不要）
- 複数のテストで同じページ操作を再利用できる

**このリポジトリでの構成:**

| レイヤー | 役割 | 例 |
|---|---|---|
| **base** | 全ページ共通の基底クラス。`Page` インスタンスを保持 | `BasePage` |
| **locators** | セレクター文字列を定数として定義 | `MainPageLocators.TEXT_BOT` |
| **pages** | ページごとの操作をメソッドとして提供 | `MainPage.inputTextBox()` |
| **specs** | テストケース本体。pages のメソッドを呼ぶだけ | `python-org-search.spec.ts` |

テストコード（spec）はページの内部構造を知らず、`mainPage.clickGoButton()` のような操作だけを呼び出す。
セレクターが変わっても locators を直せばテストはそのまま動く。

## テストの内容

### python-org-search（Page Object パターン）

python.org で「unittest」を検索し、結果が返ってくることを確認するテスト。
BasePage / Locators / Pages / Specs の構成で Page Object パターンを実践している。

### github-search（スクリプト形式）

GitHub で「playwright」を検索して結果ページへ遷移するスクリプト。
`npx playwright test` ではなく `npx ts-node tests/github-search.ts` で直接実行する形式。

## テストの実行

```bash
# テストを実行（headless）
npx playwright test

# UIモードで実行
npx playwright test --ui

# 特定のテストファイルを実行
npx playwright test tests/testcase/specs/python-org-search.spec.ts
```
