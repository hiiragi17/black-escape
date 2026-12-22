# ブラック企業からの脱出

インタラクティブなノベルゲーム。プレイヤーはブラック企業で働く主人公として、様々な選択を通じて自分の運命を切り開いていきます。

## 特徴

- 🎮 **113のシーン**と**31のエンディング**
- 🌳 **3つのグッドエンド**と**28のバッドエンド**
- 💼 転職、労働組合結成、弁護士相談など、多様なルート
- 🎨 タイピングアニメーションによる没入感のある体験
- 📱 モバイル対応のレスポンシブデザイン

## セットアップ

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
# ヘッドレスモードでテスト実行
npm run test:e2e

# UIモードでテスト実行
npm run test:e2e:ui

# ブラウザを表示してテスト実行
npm run test:e2e:headed
```

### ストーリーフローチャート生成

ストーリーの全体像を可視化したフローチャートを生成できます：

```bash
npm run story:chart
```

生成されたフローチャートは `STORY_FLOW.md` に保存され、以下の情報が含まれます：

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
│   │   └── settings/     # 設定画面
│   ├── components/       # Reactコンポーネント
│   │   ├── Scene.tsx     # シーン表示コンポーネント
│   │   ├── Background.tsx
│   │   └── Bgm.tsx
│   └── data/
│       ├── story.ts      # ストーリーデータ（自動生成）
│       └── endings.ts    # エンディング情報（自動生成）
├── story/                # ストーリー本体（YAML）
├── e2e/                  # E2Eテスト
│   ├── scene-layout.spec.ts
│   ├── story-flow.spec.ts
│   ├── text-speed.spec.ts
│   └── story-integrity.spec.ts
├── scripts/              # 開発用スクリプト
│   ├── build-story.ts
│   └── generate-story-chart.ts
└── STORY_FLOW.md         # 自動生成されたフローチャート
```

## ストーリーデータの編集

ストーリーは `story/` の YAML で管理しています。`src/data/story.ts` と `src/data/endings.ts` は YAML から自動生成されるので、直接編集しないでください。

| ファイル | 内容 |
|---|---|
| `daily.yaml` | 日常の選択（スタート〜転職を考える・残業を続ける） |
| `boss.yaml` | 部長の無茶振り・後輩との転職ルート |
| `union.yaml` | 労働組合ルート |
| `report.yaml` | 労働基準監督署・証拠集めルート |
| `lawyer.yaml` | 弁護士ルート |
| `_scenes.yaml` | 背景と BGM の組み合わせ |

```yaml
scene_id:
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

ページの説明文は `share_text` から作られます。変えたいときだけ `description` を足してください。

シーンはどのファイルに書いても、別のファイルから `next` でつなげます。

編集したら次を実行し、YAML と、生成された `src/data/story.ts`・`src/data/endings.ts` を一緒にコミットしてください。

```bash
npm run story:build
```

項目の書き間違い、ID の重複、存在しない行き先、たどり着けないシーンがあると、ファイル名と行番号を出して止まります。`npm run dev` と `npm run build` の前にも自動で実行され、CI でも確認します。

## テスト

このプロジェクトには包括的なE2Eテストが含まれています：

- **story-flow.spec.ts**: UI動作のテスト
- **scene-layout.spec.ts**: 長い本文が画面内で読めるかのテスト（スマホ幅を含む）
- **text-speed.spec.ts**: 文字送りのスキップと文字速度のテスト
- **story-integrity.spec.ts**: ストーリーデータの整合性チェック
  - 存在しないシーンへの参照がないか
  - 到達不可能なシーンがないか
  - すべてのエンディングが存在するか

## 技術スタック

- **Next.js 15** - Reactフレームワーク
- **TypeScript** - 型安全性
- **Tailwind CSS** - スタイリング
- **Playwright** - E2Eテスト
- **Mermaid** - フローチャート生成

## ライセンス

MIT
