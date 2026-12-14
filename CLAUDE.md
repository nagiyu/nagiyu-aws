# CLAUDE.md

## 運用ルール

運用ルール・skill・agent・docs は [nagiyu-platform](https://github.com/nagiyu/nagiyu-platform) にある。
このリポジトリだけでセッションが始まったら、nagiyu-platform を add_repo で足して、その CLAUDE.md を読むこと。

## このリポジトリ固有のこと

- `@nagiyu/aws` を出す。中身は nagiyu-platform の `libs/aws` から移したもので、0.2.0 までは nagiyu-platform から publish していた
- `docs/` の文書は frontmatter の `sources` と `sources_hash` に出典を持つ。PR では `docs-sources` の検査が、`sources` のコードが変わったのに `sources_hash` が古いままだと落ちる。`sources` のコードを変えたら、文書の本文が今のコードと合っているかを確かめ、push の前に手元でハッシュを計算して `sources_hash` に書く (nagiyu-platform の `docs/platform/rules/docs.md` の「検査」)。PR のコメントに出る値は、検査が落ちたときの確かめに使う
- `docs/testing.md` は `package.json` を出典に持つので、版を上げるだけの変更でも検査が落ちる。版を上げる作業ブランチ (版の integration へ向けたもの) で版を上げたら、同じブランチで `testing.md` の `sources_hash` も手元で計算して直す
- `@nagiyu/common` は npm に公開済みの版を使う。公開済みの版が `engines` で `node >=26` を求めるため、手元の Node が 26 より古いと、npm は engines の合う古い版を選ぶ。依存を入れ直すときは Node 26 を使う
