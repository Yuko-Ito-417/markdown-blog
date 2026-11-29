# 幻想諸国案内

架空の国家を旅する観光ブログです。
各国の文化や歴史、観光地などをMarkdown形式の記事で紹介します。

## 機能

- 記事一覧・記事詳細の表示
- 記事タイトル・本文の検索
- タグによる記事の絞り込み
- コメントの投稿・表示

## 使用技術

- Next.js 16.3.4
- React 19.2.8
- TypeScript
- Tailwind CSS 4
- gray-matter
- remark
- remark-html
- ESLint
- Prettier

## 開発環境の起動方法

### 1. パッケージのインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで以下のURLにアクセスしてください。

http://localhost:3000

### その他のコマンド

| コマンド                | 内容                        |
| ----------------------- | --------------------------- |
| `npm run build`        | 本番用ビルド                 |
| `npm run start`        | 本番用サーバーの起動          |
| `npm run lint`         | ESLintによるコードチェック     |
| `npm run format`       | Prettierによるコードの自動整形 |
| `npm run format:check` | Prettierによるコードの書式チェック |


## ディレクトリ構成

```text
markdown-blog/
├── app/
│   ├── api/
│   │   └── posts/
│   │       └── [slug]/
│   │           └── comments/
│   │               └── route.ts
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   └── PostList.tsx
│   ├── posts/
│   │   └── [slug]/
│   │       ├── article-content.css
│   │       ├── CommentSection.tsx
│   │       └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── content/
│   └── 記事のMarkdownファイル
├── lib/
│   └── posts.ts
├── public/
│   └── images/
├── package.json
└── README.md
```

### 主なファイル・フォルダの役割

| ファイル・フォルダ                    | 役割                                                 |
| ------------------------------------- | ---------------------------------------------------- |
| `app/page.tsx`                        | トップページ                                         |
| `app/posts/[slug]/page.tsx`           | 記事詳細ページ                                       |
| `app/components/`                     | ヘッダー・フッター・記事一覧などの共通コンポーネント |
| `app/posts/[slug]/CommentSection.tsx` | コメント投稿・表示                                   |
| `app/api/`                            | コメント投稿用API                                    |
| `content/`                            | 記事のMarkdownファイル                               |
| `lib/posts.ts`                        | Markdownファイルの読み込み・記事データの取得         |
| `public/images/`                      | 記事のサムネイル画像など                             |
| `app/globals.css`                     | サイト全体のスタイル                                 |

## 記事の追加方法

新しい記事を追加する場合は、`content` フォルダ内にMarkdownファイル（`.md`）を作成します。

### 1. Markdownファイルの作成

例：`sample.md`

### 2. 記事情報の記述

ファイルの先頭に、以下の形式で記事情報を記述します。

```yaml
---
title: "記事のタイトル"
date: "2026-11-14"
thumbnail: "/images/sample.png"
tags:
  - 自然
  - 文化
---
```

各項目の内容は以下のとおりです。

| 項目        | 内容                 |
| ----------- | -------------------- |
| `title`     | 記事のタイトル        |
| `date`      | 記事の日付            |
| `thumbnail` | サムネイル画像のパス   |
| `tags`      | 記事に設定するタグ     |



### 3. 記事本文の記述

Front Matterの後に、Markdown形式で本文を記述します。

```markdown
## 見出し

記事本文を記述します。

**太字**などのMarkdown記法も使用できます。
```

### 4. 画像の追加

画像は `public/images/` フォルダに配置します。

Front Matterの `thumbnail` には、以下のように画像のパスを指定してください。

```yaml
thumbnail: "/images/sample.png"
```

以上で記事の追加は完了です。

## 補足事項

コメント機能は、投稿内容をMarkdownファイルに直接保存する仕組みです。

そのため、ローカル環境での動作を想定しています。Vercelなどのサーバーレス環境では、ファイルへの書き込みが永続化されないため、コメントを継続して保存するにはデータベースなどの外部保存先が必要です。
