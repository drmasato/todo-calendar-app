# Todo Calendar App 🗓️ ✅

Todo Calendar Appは、カレンダーとTODOリストをシームレスに連携させたモダンなタスク管理Webアプリケーションです。直感的なUIで日々のタスクを管理できるだけでなく、裏側でSupabaseと繋がっており、デバイス間の完全同期や、ChatGPTからの「音声・自然言語によるタスク自動登録」にも対応しています。

## ✨ 主な機能 (Features)

1. **インタラクティブなカレンダーUI**
   - 特定の日付をクリックして、その日のタスク一覧をスピーディに確認・登録可能。
   - カレンダー上にタスクの有無（未完了/完了）を示すドットインジケーターを表示。
2. **リアルタイムなクラウド同期 (Supabase)**
   - パソコンのブラウザとスマートフォンで、タスクが数秒以内にリアルタイム同期されます。
3. **ChatGPT × 自動タスク登録**
   - OpenAPIスキーマを用いた「カスタムGPT (GPTs)」と連携可能。
   - 「明日の15時にスーパーで買い物」と口頭やテキストでGPTに伝えるだけで、自動的にAPI経由でデータベース（カレンダー）にタスクが書き込まれます。
   - アプリ側で柔軟な日付フォーマット吸収（`/` と `-` の自動変換）を実装済みのため、AIの気まぐれな出力ゆれにも強固に対応。

## 🛠️ 技術スタック (Tech Stack)

* **Frontend**: React 18, TypeScript, Vite
* **Styling**: Tailwind CSS v4, clsx, tailwind-merge
* **UI Components/Icons**: `lucide-react`, `react-day-picker` (v9)
* **Form & Validation**: `react-hook-form`, `zod`
* **Date Manipulation**: `date-fns`
* **Backend / Database**: Supabase (PostgreSQL)

## 🚀 起動方法 (Getting Started)

### 1. 依存パッケージのインストール
```bash
npm install
```

### 2. 環境変数の設定
プロジェクトルートに `.env.local` などの名前でファイルを作成し、Supabaseの認証情報を入力します。
```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

### 3. アプリの開発サーバー起動
```bash
# パソコンのみで確認する場合
npm run dev

# 同じWi-Fiに繋がったスマホからもアクセスしたい場合
npm run dev -- --host
```
ターミナルに表示される `http://localhost:5173/` などをブラウザで開いてご利用ください。

## 🤖 ChatGPT (GPTs) との連携設定

Supabaseのテーブル設定が完了していれば、ChatGPTの「GPTs作成画面（Actions）」に以下のOpenAPIスキーマを登録し、認証をAPI Key（`apikey` ヘッダーに `anon_key` を指定）にするだけでAI連携が完了します。

詳細な連携方法はプロジェクト外の資料 (`gpt_integration_guide.md`) をご参照ください。
