# ブラック企業からの脱出

25歳・入社3年目の「俺」が、ブラック企業から抜け出すノベルゲームです。社訓の唱和、残業代110円、戻ってこない部長。選択を重ねて、脱出を目指します。

**遊ぶ: https://black-escape.vercel.app**

![トップページ](docs/images/top.jpg)

| ゲーム画面 | 結末 | スマホ |
|---|---|---|
| ![最初の場面と3つの選択肢](docs/images/scene.jpg) | ![バッドエンドの画面](docs/images/ending.jpg) | ![スマホのトップページ](docs/images/top-mobile.jpg) |

## 特徴

- 🚪 最初の場面を切り抜けると、「転職」「弁護士」「労働組合」の3つのルートに分かれる。長さはルートごとに違う
- 🌳 グッドエンドは各ルートに1つ。ほかはたくさんのバッドエンド（数と分岐図は [STORY_FLOW.md](STORY_FLOW.md)）
- 🤔 正解は一見ふざけた選択肢のことも。手がかりは本文の中にある
- ↩️ 1つ前の選択に戻れる。場面によっては、バッドエンドから「さっきの場面からやり直す」もできる
- 💡 一度失敗すると、選択肢が変わる場面がある
- 🏆 見つけたエンディングの数を記録し、結末を X でシェアできる
- 💾 途中経過は自動で保存。読んだことのある文は、文字送りなしですぐ読める
- 🎛️ ゲーム中のメニューから音量や文字速度を変えたり、タイトルへ戻ったりできる
- 📱 スマホでも PC でも遊べる

## セットアップ

Node.js は CI と同じ 26 系を使います。

### 依存関係のインストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてゲームをプレイできます。

## 開発用コマンド

### ビルド

```bash
npm run build
npm start
```

### E2Eテスト

```bash
# 初回だけ、テスト用のブラウザを入れる
npx playwright install

# ヘッドレスモードでテスト実行
npm run test:e2e

# UIモードでテスト実行
npm run test:e2e:ui

# ブラウザを表示してテスト実行
npm run test:e2e:headed
```

### ストーリーフローチャート

ルートごとに本文を通して読むときは `npm run story:script` を実行し、できた `story-script.html` をブラウザで開きます。場面には「転3」のような番号が付きます（番号は、場面を増やすと変わります）。

ストーリーの全体像は `STORY_FLOW.md` で見られます。`npm run story:build` でストーリーと一緒に作り直され、古いままだと CI が失敗します。以下の情報が含まれます：

- 📊 **統計情報**: 総シーン数、到達可能シーン数、エンディング数
- 📝 **エンディング一覧**: グッドエンド/バッドエンドの完全リスト
- 🌳 **Mermaidフローチャート**: 全シーンと選択肢の視覚的な図
  - 🟦 青色: スタートシーン
  - 🟢 緑色: グッドエンド
  - 🔴 赤色: バッドエンド
  - ◇ ひし形: 分岐点

生成されたフローチャートはGitHubやVS Codeで直接表示できます。

## プロジェクト構成

```
black-escape/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── page.tsx      # トップページ
│   │   ├── novel/        # ゲーム画面
│   │   ├── settings/     # 設定画面
│   │   ├── api/og/       # シェア用の画像
│   │   └── story-visualizer/  # ストーリーマップ（開発環境のみ）
│   ├── components/       # Reactコンポーネント
│   ├── lib/              # 進行の保存、選択肢の出し分けなど
│   └── data/
│       ├── story.ts      # ストーリーデータ（自動生成）
│       └── endings.ts    # エンディング情報（自動生成）
├── public/               # 背景画像と BGM
├── story/                # ストーリー本体（YAML）
├── e2e/                  # E2Eテスト（内容は各ファイルの先頭に記載）
├── scripts/              # ストーリーの生成・分岐図・台本
├── docs/images/          # この README の画像
└── STORY_FLOW.md         # 自動生成されたフローチャート
```

## ストーリーデータの編集

ストーリーは `story/` の YAML で管理しています。`src/data/story.ts` と `src/data/endings.ts` は YAML から自動生成されるので、直接編集しないでください。

| ファイル | 内容 |
|---|---|
| `README.md` | 会社・人物の設定と書き方の決まり |
| `daily.yaml` | 冒頭（社訓と部長・残業パン）。ここで3つのルートに分かれる |
| `job.yaml` | 転職ルート（求人を探す〜退職の日） |
| `union.yaml` | 労基（組合）ルート。社訓を守り抜いて脱出する |
| `lawyer.yaml` | 弁護士ルート |
| `_scenes.yaml` | 背景と BGM の組み合わせ |

```yaml
scene_id:
  title: 場面の見出し # 台本に出る
  scene: office # _scenes.yaml の名前
  text: |
    シーンのテキスト。

    改行はそのまま画面に反映されます。
  choices:
    - text: 選択肢1
      next: next_scene_1
    - text: 選択肢2
      next: next_scene_2
```

前に通った場面によって選択肢を変えるときは、選択肢に条件を付けます。同じ文の選択肢を2つ書いて、行き先だけを変えることもできます。

```yaml
  choices:
    - text: 選択肢1
      next: next_scene_1
      if_passed: earlier_scene # この場面を通ってきたときだけ出る
    - text: 選択肢1
      next: next_scene_2
      unless_passed: earlier_scene # この場面を通ってきたときは出ない
```

`npm run story:build` が、どの道でも選択肢が残ることと、前の選択だけでグッドエンドに行けなくならないことを確かめます。

エンディングは、`choices` の代わりに `ending` を書きます。本文の末尾の「【バッドエンド：…】」は自動で付きます。

```yaml
ending_id:
  scene: bad_end
  text: |
    結末のテキスト。
  ending:
    type: bad # good か bad
    name: エンド名
    emoji: 💥
    page_title: シェアされたページの題名
    share_text: |
      X に投稿される文。
    hashtags: [タグ1, タグ2]
    # シェアから来た人のタイトル画面に出る文
    visitor_title: 誰かが…してしまいました
    visitor_subtitle: ひとこと
    visitor_color: red
```

通ってきた場面を結末の文に映すときは、本文の入れたい所に `{通ってきた道}` だけの段落を置き、`traces` に文を並べます。

```yaml
  text: |
    結末のテキスト。

    {通ってきた道}

    続きのテキスト。
  traces:
    - if_passed: earlier_scene # この場面を通ってきたときだけ出る
      unless_passed: another_scene # 省ける。この場面も通ってきたときは出ない
      text: 通ってきた人にだけ見せる文。
```

当てはまるものが多いときは、上から順に3つまで出ます。`npm run story:build` が、どの道でも1つは出ることと、どの文にも出る道があることを確かめます。

来た道によって場面の文を変えるときは、本文に `{来た道}` だけの段落を置き、`arrival` に文を並べます。普通の場面でもエンディングでも使えます。

```yaml
  text: |
    場面のテキスト。

    {来た道}

    続きのテキスト。
  arrival:
    - if_passed: earlier_scene # この場面を通ってきたとき
      text: 通ってきた人にだけ見せる文。
    - text: それ以外の人に見せる文。 # if_passed を省けるのは最後の1つだけ
```

上から見て、最初に当てはまる1つだけが出ます。`npm run story:build` が、どの道でも必ず1つ出ることと、どの文にも出る道があることを確かめます。

結末の締めを来た道によって変えるときは、本文に `{締め}` だけの段落を置き、`closing` に文を並べます。書き方と選ばれ方は `arrival` と同じで、エンディングでだけ使えます。目印は `{来た道}`、`{通ってきた道}`、`{締め}` の順に書いてください。

ページの説明文は `share_text` から作られます。変えたいときだけ `description` を足してください。

シーンはどのファイルに書いても、別のファイルから `next` でつなげます。

編集したら次を実行し、YAML と、生成された `src/data/story.ts`・`src/data/endings.ts`・`STORY_FLOW.md` を一緒にコミットしてください。

```bash
npm run story:build
```

項目の書き間違い、ID の重複、存在しない行き先、たどり着けないシーンがあると、ファイル名と行番号を出して止まります。`npm run dev` と `npm run build` の前にも自動で実行され、CI でも確認します。

## テスト

- **ストーリーの検査**（`npm run story:check`）: 存在しない行き先、たどり着けないシーン、項目の書き間違い、生成ファイルと分岐図の古さを調べます。選択肢が1つだけのシーンは警告を出します
- **E2E テスト**（`npm run test:e2e`）: 画面を実際に動かして確かめます。詳しくは [e2e/README.md](e2e/README.md)

どちらも CI で実行します。

## 技術スタック

- **Next.js 16** - Reactフレームワーク
- **TypeScript** - 型安全性
- **Tailwind CSS** - スタイリング
- **Playwright** - E2Eテスト
- **Mermaid** - フローチャート生成

## デプロイ

本番は Vercel です。`claude/**` と `dependabot/**` のブランチは、プレビューを作らない設定にしています（`vercel.json`）。別の URL で公開するときは、環境変数 `NEXT_PUBLIC_SITE_URL` を指定してください。

## ライセンス

MIT
