# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — 一般常識クイズアプリ。HTML/CSS/JavaScript のみで構成されたフロントエンド完結型アプリ。

## 技術スタック

- HTML5
- CSS3
- Vanilla JavaScript（フレームワーク・ライブラリなし）
- ビルドツール・パッケージマネージャーなし

## 開発・実行方法

ビルド不要。ブラウザで直接 `index.html` を開くだけで動作する。

```bash
# macOS でブラウザを開く
open index.html
```

ローカルサーバーが必要な場合（fetch 等を使う場合）:

```bash
# Python 3
python3 -m http.server 8080

# Node.js がある場合
npx serve .
```
