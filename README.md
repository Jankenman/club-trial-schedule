# 仮入部検索システム

81 期生のためにエンジニア班で開発したシステムで，仮入部日程を検索・閲覧でます。

![仮入部検索システムのスクリーンショット](https://github.com/user-attachments/assets/84a728f2-0bc0-467a-b906-cd8a1c16ef2c)

## 特徴

- **Google Sheets 連携**: 仮入部予定の入力画面の開発を削減するため， Google Spreadsheets を活用。
- **キャッシュ機能**: Spreadsheets からのデータの取得に合計 45 秒ほどかかるため， PHP で 5 分毎にキャッシュを作成。フロントエンドからはこのキャッシュにアクセスする。
- **絞り込み機能**: 仮入部一覧画面で興味のある部活動のみに絞り込めるフィルター機能を実装。選んだ部活動を localstorage に保存し，次回アクセス時は同じの条件で表示。
- **詳細情報**: 各クラブの説明，Instagram リンク，集合場所・活動場所などの詳細情報を表示

## アーキテクチャ

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Google Sheets  │────▶│  Google Apps    │────▶│  PHP Cache      │
│  (データ入力)   │     │  Script (API)   │     │  (club-trial-   │
└─────────────────┘     └─────────────────┘     │  gas-cache.php) │
                                                └────────┬────────┘
                                                         │
                                                         ▼
                                                ┌─────────────────┐
                                                │  React Frontend │
                                                │  (Vite + React) │
                                                └─────────────────┘
```

### システム構成

- **フロントエンド**: React 19 + Vite + Tailwind CSS
- **バックエンド**: PHP (GAS データのキャッシュ用)
- **データソース**: Google Apps Script + Google Sheets
- **ルーティング**: React Router (HashRouter)

## プロジェクト構成

```
club-trial-schedule/
├── frontend/              # React フロントエンド
│   ├── src/
│   │   ├── components/    # 共通コンポーネント
│   │   ├── pages/         # ページコンポーネント
│   │   ├── hooks/         # カスタムフック
│   │   └── constants/     # 定数定義
│   ├── public/            # 静的ファイル
│   └── package.json
├── backend/               # PHP バックエンド
│   └── club-trial-gas-cache.php
├── gas/                   # Google Apps Script
│   └── code.js
└── README.md
```

## インストール・開発手順

### 前提条件

- Node.js 18+ 
- PHP 8.0+
- Google アカウント (Spreadsheets・GAS用)

### フロントエンドのセットアップ

```bash
cd frontend
npm install
npm run dev # 開発用
npm run build # ビルド
```

## 設定手順

### 1. スプレッドシートの準備

テンプレート用の Spreadsheet をコピーして使用してください:

[テンプレート用 Google Spreadsheet](https://docs.google.com/spreadsheets/d/1_8sFlHhYBQzo3WHNgAdDHCye9JQgxxQH8Nzti1igjlw/edit?usp=sharing)

### 2. スプレッドシート ID の設定

`./gas/code.js` 内の `SPREADSHEET_ID` 定数を予定入力用の Spreadsheet ファイルの ID に書き換えてください。

```javascript
const SPREADSHEET_ID = "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX";
```

### 3. GAS のデプロイ

1. Google Apps Script プロジェクトを作成
2. `./gas/code.js` の内容を貼り付け
3. 「デプロイ」→「新しいデプロイ」→「ウェブアプリ」を選択
4. アクセス権: 「全員」
5. デプロイ後の URL を `gas_url` に設定

### 4. GAS URL の設定

`./backend/club-trial-gas-cache.php` 内の `gas_url` 変数を GAS の API URL に変更してください.

```php
$gas_url = "https://script.google.com/macros/s/XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/exec";
```

### 5. API URL の設定

`./frontend/src/main.jsx` 内の `API_URL` 定数を適切な API URL に変更してください.

```javascript
const API_URL = "https://api.example.com/club-trial-gas-cache.json";
```

### 6. Google Analytics の設定

`./frontend/index.html` 内の 2 か所にある `G-XXXXXXXXXX` を適切な Google Analytics gtag に書き換えてください.



## デプロイ手順

### バックエンドのデプロイ

1. `./backend/club-trial-gas-cache.php` をサーバーにアップロード
2. cron などで定期的に実行されるように設定（例: 5分毎）

```bash
# cron 設定例 (5分毎に実行)
*/5 * * * * php /path/to/backend/club-trial-gas-cache.php
```

### フロントエンドのデプロイ

```bash
cd frontend
npm run build
```

`dist/` ディレクトリの内容をウェブサーバーにアップロードしてください.


## データフロー

1. **データ入力**: Google Sheets で各クラブの仮入部日程を入力
2. **GAS 連携**: GAS が Sheets からデータを取得し，JSON として出力
3. **キャッシュ更新**: PHP スクリプトが GAS API を呼び出し，JSON をキャッシュファイルに保存
4. **フロントエンド表示**: React アプリがキャッシュファイルからデータを取得し表示
