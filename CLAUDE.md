# CLAUDE.md

## 運用ルール

運用ルール・skill・agent・docs は [nagiyu-platform](https://github.com/nagiyu/nagiyu-platform) にある。
このリポジトリだけでセッションが始まったら、nagiyu-platform を add_repo で足して、その CLAUDE.md を読むこと。

## このリポジトリ固有のこと

- `@nagiyu/aws` を出す。中身は nagiyu-platform の `libs/aws` から移したもので、0.2.0 までは nagiyu-platform から publish していた
- `docs/` の文書は frontmatter の `sources` に出典を持つが、nagiyu-platform のような `sources_hash` の検査はない。`sources` に含まれるコードを変えたら、文書の本文が今のコードと合っているかを自分で確かめる
- `@nagiyu/common` は npm に公開済みの版を使う。公開済みの版が `engines` で `node >=26` を求めるため、手元の Node が 26 より古いと、npm は engines の合う古い版を選ぶ。依存を入れ直すときは Node 26 を使う
