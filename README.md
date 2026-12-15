# 毎日マーク

TOEICを毎日解くための、スマホ向けのアプリ（PWA）。マークシートを塗るように、解いた分が埋まっていく。
https://ivu115.github.io/mainichi-mark/

問題、正解、解説はすべてClaudeが作ったもので、公式の問題は載せていない。TOEICはETSの登録商標で、このアプリはETSやIIBCとは関係ない。

## ファイル
| ファイル | 中身 |
|---|---|
| `questions/` | 問題の原稿（単語、Part 5、長文） |
| `build.mjs` | 原稿から `questions.js` を作る |
| `logic.js` | 出題、復習、記録を合わせる計算 |
| `app.js` / `style.css` / `sw.js` | 画面、同期、オフライン対応 |
| `test.mjs` | `logic.js` のテスト |

## 問題を足すとき
1. `questions/` の各ファイルの**末尾に**足す。途中に入れたり消したりすると問題番号がずれ、過去の記録と合わなくなる。正解は必ず先頭に書く。単語は140語ずつ足す（誤答を同じ140語の組から選ぶため）
2. `node build.mjs` で組み立て、`node build.mjs --blind` の一覧を答えを見ずに解き、原稿の正解と照らし合わせる。単語の誤答は `node build.mjs --vocab` で見直す
3. `node --test test.mjs`
4. `app.js` の `APP_VERSION` と `sw.js` の `CACHE` を同じ版に上げて push する

## 出題のしかた
- 1日に、単語10問、Part 5を10問、長文2題（Part 6とPart 7を1題ずつ）
- 問題には2つの難しさがある。1は750点前後、2は800点台向け（`lv: 2`。単語とPart 5は141問目から）。新しい単語とPart 5の7割は2から出し、長文は2を先に出す
- 間違えた問題は1日後、3日後、7日後にもう一度出る。1日に混ざるのは単語4問、Part 5が4問、長文2問までで、残りはその日の分を終えると解ける
- 記録は端末に保存し、非公開リポジトリの `log/日付.json` に同期する

## 出題形式の出典
- [TOEIC Listening & Reading Test 問題形式（IIBC公式）](https://www.iibc-global.org/toeic/test/lr/about/format.html)：リーディングは75分で100問（Part 5 30問、Part 6 16問、Part 7 54問）。2026-12-16に確認
