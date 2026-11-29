# nagiyu-aws

`@nagiyu/aws` は、nagiyu のサービスが使う、AWS SDK を包んだ共通の関数とクラスのパッケージ。

運用ルール・skill・agent・docs の正本は [nagiyu-platform](https://github.com/nagiyu/nagiyu-platform) にある。

## 入口

| specifier | 中身 |
|---|---|
| `@nagiyu/aws` | AWS クライアント、DynamoDB のリポジトリ (EntityStore・EntityMapper・ページネーション・バッチ・回数カウンター・InMemory 版)、S3、Batch、Lambda (定期実行の骨格)、Secrets Manager を使う暗号化、エラーイベントの報告、auth のユーザーの読み取り |

ESM (`import`) と CommonJS (`require`) の両方で読める。

契約テスト向けの DynamoDB Local の補助 (`src/testing/`) は `exports` に載せていない。使う側は、パッケージの中の `dist/cjs/testing/index.js` を jest の `moduleNameMapper` で指して読む。

各機能の振る舞いは [`docs/`](./docs/) にある。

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

## 作った直後にやること

<!-- やり終えたら、この節は消す -->

### npmjs.com の設定

このパッケージは nagiyu-platform から npmjs.com へ公開済みなので、初回のトークンは要らない。

1. npmjs.com の `@nagiyu/aws` の Settings → Trusted Publisher に、GitHub Actions として次を追加で登録する (nagiyu-platform 向けの登録は残る)
   - Organization or user: `nagiyu`
   - Repository: `nagiyu-aws`
   - Workflow filename: `publish.yml`
   - allowed actions に `npm publish` を付ける。付けないと publish が 403 になる
2. 登録から 2 日以内に、最初の publish を成功させる。成功しないと登録が失効する

## ブランチとリリース

- 既定のブランチは `develop`。作業ブランチから `develop` へ PR で入れる
- リリースするときは、`develop` から `release/vX.Y.Z` を切って `package.json` の `version` を上げ (`npm version X.Y.Z --no-git-tag-version` で `package-lock.json` もそろう)、`master` へ PR を出す
- `master` に入ると、その版が未公開なら npmjs.com へ publish される。公開済みなら何もしない
- 依存には、ほかのパッケージの公開済みの版だけを使う
- 考え方は nagiyu-platform の [ブランチの規約](https://github.com/nagiyu/nagiyu-platform/blob/develop/docs/platform/rules/branching.md) と同じ

## ライセンス

MIT と Apache-2.0 のどちらかを選んで使える (`MIT OR Apache-2.0`)。

- [MIT License](./MIT_LICENSE)
- [Apache License 2.0](./Apache_LICENSE)
