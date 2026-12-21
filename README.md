# Gemini AI 文本重點分析器

這是一個純前端（HTML / CSS / JavaScript）的 AI 文本分析工具，專為部署於 **GitHub Pages** 而設計。

## 檔案結構說明
- `index.html`：網頁結構入口，負責引入 CSS 與 JS，並定義輸入框與按鈕的 `id`。
- `style.css`：網頁視覺樣式與排版設計。
- `script.js`：互動邏輯核心，負責讀取 `localStorage` 金鑰並呼叫 Gemini API。

## GitHub Pages 快速上線步驟
1. 將本資料夾解壓縮後的所有檔案上傳至你的 GitHub Repository 根目錄。
2. 進入專案上方的 **Settings** > 左側選單 **Pages**。
3. 在 **Branch** 選擇 `main`，資料夾維持 `/ (root)`，點擊 **Save**。
4. 等待約 1～2 分鐘，頁面頂端會顯示專屬網址，即可透過電腦或手機瀏覽器開啟使用。
