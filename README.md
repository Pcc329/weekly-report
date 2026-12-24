# III 產業資料庫專案報告中心

這是以 GitHub Pages 發布的純靜態網站，彙整週報、工作記事、文件與公開檔案。
不需要框架、套件安裝或建置工具。

## 頁面

- `index.html`：本週、文件庫、檔案入口與歷史封存。
- `weekly.html`：本週週報與週報封存選單。
- `statusUpdate.html`：待追蹤檢視、搜尋與每日工作記事。
- `files.html`：檔案搜尋、類型篩選與下載。
- `team.html`：小隊任務看板。
- `reader.html`：Markdown 文件閱讀器。

## 資料來源

- `status.md`：待追蹤事項與每日工作記事；`tracking.js` 共用解析與顯示。
- `report.md`：本週週報；`report/`、`status/` 保存既有封存。
- `files/files.json`：檔案索引；`ideas.md` 保存想法池。

## 待追蹤寫法

表格欄位依序是：項目、分類、執行人、等誰、更新日、狀態。
分組用 `### P0`、`### P1 需要決策`、`### P1 進行中`、`### P1 可結案`、`### P2`。
狀態只寫「現況 → 下一步」（80 字內），經過寫在每日日誌。
更新日用 `YYYY-MM-DD`；等誰寫卡在誰拍板，沒有就寫「—」。
P0 沒有項目時寫「目前沒有。」；想法移到 `ideas.md`。
日誌以 `# YYYY-MM-DD` 開頭，依日期接在檔案底部。

## 每週五例行

1. 整理本週成果至 `report.md`，將當週週報與工作記事另存到封存資料夾。
2. 檢查待追蹤表，更新現況、等誰與更新日。
3. 確認可結案項目移到 `status/待追蹤事項_已完成.md`，附結案日。
4. 週會報告素材放 Drive「週報/院內限定」，在 `files/files.json` 加一筆 `series: "週會報告素材"`（`visibility: "internal"`、`drive_url`），檔案專區會顯示在「週會報告素材」區塊；其他專屬區塊（如 Landscape 點交會議）在 `files.html` 的 `SERIES` 設定。
5. 長期提醒改放行事曆，想法改放 `ideas.md`。
6. 執行 `node tests/tracking.test.js`，以 `python -m http.server` 檢查三頁。

## 檔案專區規則

來源是 Google Drive「週報」資料夾，只有「可公開」子資料夾的檔案會複製進 repo。
其餘只放 Drive 連結，設 `visibility: "internal"` 與 `drive_url`，不填 `path`。
公開檔案填 `visibility: "public"`、`path`、實際 `size_bytes`；路徑限 `files/` 或 `assets/`，不可含 `..`。
日期不明填 `null`；簡報有 PDF 預覽時可填 `preview_pdf`；既有附件保留原路徑。
