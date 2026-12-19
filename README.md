# 數理原力學院（Math Core Academy）— 108 課綱數學底層邏輯素養探險

專為台灣 **國小三年級、四年級、五年級、六年級、國中一年級** 設計的純前端數學底層邏輯鑑別與沉浸式素養遊戲。對應 108 課綱五大底層數學思維，共收錄 **2,500 題生活素養題**（5 年級 × 5 大底層邏輯 × 每類 100 題），全程無須後端伺服器，可直接部署至 **GitHub Pages** 或 **Netlify** 免費遊玩。

## 📂 專案五檔結構

```text
math-core-academy/
├── index.html     # 網頁主骨架（大廳、鑑別賽、500題進度牆、診斷雷達圖）
├── style.css      # 響應式樣式表、素養情境卡與視覺主題
├── questions.js   # 獨立 2,500 題 108 課綱素養題庫引擎與 SVG 視覺圖解生成器
├── app.js         # 遊戲邏輯、二階段「用自己的話解釋」鑑別、Web Audio 音效與 localStorage 存檔
└── README.md      # 專案說明與 GitHub Pages 部署指南
```

## 🧠 五大數學底層邏輯 × 五年級世界觀

1. **單位量對齊（什麼是「1」？）**：單位換算、分數與小數數線、等值通分與負數基準點。
2. **乘法與比例思維**：從加法差額躍遷到倍數、比率、雙重折扣、比例尺與正反比。
3. **規則與代數壓縮（R → A/F）**：兩步驟併式、分配律拆解重組、圖形規律與一元一次方程式。
4. **維度與歸約幾何**：周長／面積／體積維度辨析、平行四邊形與梯形切補歸約、立體體積表面積。
5. **多重表徵翻譯**：文字素養情境 ↔ SVG 線段圖、數線、表格、統計圖 ↔ 數學算式。

## 🚀 3 步驟部署到 GitHub Pages（免費線上網址）

1. **建立儲存庫**：登入 GitHub → 點擊右上角 `+` → `New repository` → 輸入專案名稱（例如 `math-core-academy`），權限選 **Public**，點擊 `Create repository`。
2. **上傳 5 個檔案**：點擊 `uploading an existing file`，將解壓縮後的 `index.html`、`style.css`、`questions.js`、`app.js`、`README.md` **全部 5 個檔案（不要包外層資料夾）** 拖曳上傳至最外層根目錄，點擊 `Commit changes`。
3. **開啟 GitHub Pages**：前往 `Settings` → 左側 `Pages` → 在 `Branch` 選擇 `main`（`/ (root)`）並點擊 `Save`，等待約 1 分鐘即可取得免費線上遊玩網址：`https://<你的帳號>.github.io/math-core-academy/`。

## 🛠️ 日後擴充或微調題目

所有題目情境、選項陷阱與 SVG 圖解皆集中在 **`questions.js`** 中；未來若想修改情境文字或微調難度，只需在 GitHub 網頁直接編輯 `questions.js` 並按下 `Commit changes`，約 1 分鐘後網頁即會自動更新。
