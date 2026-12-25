# 開発者向けガイド

## Project structure

- `src/App.vue`: ページ全体の構成と各セクションの配置
- `src/components/sections/`: ページの大きなセクション
- `src/components/cards/`: デモや特徴を表示するカード
- `src/components/chips/`: 小さなラベル表示
- `src/components/modals/`: メディア表示などのモーダル
- `src/components/SectionWrapper.vue`: セクション共通のレイアウト
- `src/utils/`: アセットパス解決などの共通処理
- `src/main.ts`: VueアプリとCSSのエントリポイント
- `src/style.css`: Tailwind CSSとグローバルスタイル
- `public/images/`: 現行ページで使う画像やメディア
- `public/past_images/`: 過去の研究紹介メディア

## 変更ルール

1. 既存のページ構成を保ち、ページのセクションは`src/components/sections/`に置く。
2. 複数のセクションで使う表示部品は適切な`src/components/`配下に置く。
3. アセットのURLは`useResolveAssetPath`を使い、GitHub Pagesのbase pathに対応させる。
4. 移行方針がない限り、既存の公開URLとメディアURLを維持する。
5. `vite.config.js`は通常のbuild時publicコピーを止め、`public/favicon.ico`、`public/images/**/*`、旧`/images/demos_2024/...` URL維持に必要な`public/past_images/demos_2024/**/*`だけを出力する。その他の`public/past_images/`は保管用でbuild成果物には含めない。

### スタイル

- コンポーネントのスタイルはTailwind CSS v4のユーティリティクラスを基本とする。
- 全体に関わるCSSは`src/style.css`で管理し、既存のTailwind読み込みを維持する。
- Vueコンポーネントは既存の`<script setup lang="ts">`とComposition APIの書き方に合わせる。

## ブランチ

- `master`を統合・デプロイ用ブランチとする。
- 作業ブランチには`feature/`接頭辞を付ける（例: `feature/update-demo-section`）。
- `master`へ直接pushせず、作業ブランチからPull Requestを作成する。

## チェック

Pull Requestの前に次を実行する:

```sh
vp check
vp run typecheck
vp build
```

`vp check`はLint、フォーマット確認、通常の型チェックを行う。`vp run typecheck`はTypeScript content mapperを使ってVue SFC内の型を確認する。Lefthookはコミット時に変更ファイルをフォーマットする。

## デプロイ確認

- Pull RequestではCIが`vp check`、`vp run typecheck`、本番ビルドを実行する。
- GitHub Pagesは`.github/workflows/deploy.yml`からデプロイする。`master`へのpushで本番環境が更新される。
- Pagesの公開元はGitHub Actionsにする。
- デプロイ設定を変える場合は、既存のbase pathと`/images/...`のメディアURLが維持されることを確認する。
