# nagiyu-aws

`@nagiyu/aws` は、nagiyu のサービスが使う、AWS SDK を包んだ共通の関数とクラスのパッケージ。

運用ルール・skill・agent・docs の正本は [nagiyu-platform](https://github.com/nagiyu/nagiyu-platform) にある。

## 入口

| specifier | 中身 |
|---|---|
| `@nagiyu/aws` | AWS クライアント、DynamoDB のリポジトリ (EntityStore・EntityMapper・ページネーション・バッチ・回数カウンター・InMemory 版)、S3、Batch、Lambda (定期実行の骨格)、Secrets Manager を使う暗号化、エラーイベントの報告、auth のユーザーの読み取り |

ESM (`import`) と CommonJS (`require`) の両方で読める。

契約テスト向けの DynamoDB Local の補助 (`src/testing/`) は `exports` に載せていない。使う側は、パッケージの中の `dist/cjs/testing/index.js` を jest の `moduleNameMapper` で指して読む。

各機能の振る舞いは [`docs/`](./docs/) にあり、[docs のサイト](https://nagiyu.github.io/nagiyu-aws/) でも読める。

## 開発

```sh
npm ci
npm run build          # dist/src (ESM と型) と dist/cjs (CommonJS) を作る
npm run test:coverage  # カバレッジが 80% を下回ると失敗する
npm run lint
npm run format:check
npm run check:package  # pack した tarball を、使う側と同じ形で読めるかを確かめる
```

PR では `.github/workflows/check.yml` が同じ検査を流す。

## docs のサイト

`docs/` の文書を、VitePress のサイト (`docs-site/`) で、このリポジトリの GitHub Pages に公開する。公開先は `https://nagiyu.github.io/nagiyu-aws/`。形は nagiyu-package-template にそろえている。

- PR では、`.github/workflows/check.yml` の `docs-site` ジョブが、サイトの lint・整形・テスト・型・ビルドを確かめる。文書が `docs/layout.json` の配置に当たらないと、ビルドが落ちる
- `develop` への push で、`.github/workflows/docs-pages-deploy.yml` が公開する
- `docs-site/` は、ルートとは別の npm プロジェクトである。サイトの依存を、配るパッケージの依存と lockfile に混ぜないためである
- 手元で見るときは、`docs-site/` で `npm ci` と `npm run dev` を実行する

## ブランチとリリース

ブランチの扱いとリリースの進め方は、nagiyu-platform の [ブランチの規約](https://github.com/nagiyu/nagiyu-platform/blob/develop/docs/platform/rules/branching.md) と [リリースの規約](https://github.com/nagiyu/nagiyu-platform/blob/develop/docs/platform/rules/release.md) に従う。このリポジトリで違う点は次のとおり。

- 版は `package.json` の `version` に持つ。版の integration の上で、`npm version X.Y.Z --no-git-tag-version` で上げる (`package-lock.json` もそろう)
- `master` に入ると、その版が未公開なら npmjs.com へ publish される。公開済みなら何もしない
- dev 環境とロックを持たない。確認は、PR の検査 (`.github/workflows/check.yml`) で行う
- 依存には、ほかのパッケージの公開済みの版だけを使う

## ライセンス

MIT と Apache-2.0 のどちらかを選んで使える (`MIT OR Apache-2.0`)。

- [MIT License](./MIT_LICENSE)
- [Apache License 2.0](./Apache_LICENSE)
