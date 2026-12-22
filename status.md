## 待追蹤事項

寫法：狀態欄只寫「現況 → 下一步」（80 字內），經過寫在每日日誌；更新日用 YYYY-MM-DD；等誰寫卡在誰拍板（沒有就寫 —）。完成項目週五移到 `status/待追蹤事項_已完成.md`。想法池見 `ideas.md`。2026-12-18 以前的完整表格見 `status/待追蹤事項_快照_20261218.md`。

### P0

目前沒有。

### P1 需要決策

| 項目 | 分類 | 執行人 | 等誰 | 更新日 | 狀態 |
|---|---|---|---|---|---|
| 試營運路線（UI→IAM→計量→計價＋金流） | 專案管理 | PPC | 主任 | 2026-12-08 | 首頁 A 已上線；「Q1 院內試行」與「3 月對外銷售」兩版時程待主任定調 |
| 資服業者母體更新（主任交辦） | 專案管理 | PPC | 組長 | 2026-12-22 | SOP v0＋程式完成，每日約±10家異動已記錄；資服判定的 N 值待組長確認 |
| 方案上架狀態定義 | 資料品質 | PPC、崇惟 | PPC | 2026-12-21 | 「下架」改為只屬於平台；253筆來源未列出、13筆公司歇業的處理方式待決 |
| Promptfoo＋SBOM 先行研究（組長交辦） | 資安 | PPC、崇惟 | 組長 | 2026-12-16 | 待問組長四題後與崇惟同步 |
| Airtable token 外洩評估 | 資安 | PPC | 組長 | 2026-12-10 | token 全數刪除；是否向組長報告待決 |
| 旅宿業 SIG 方案地圖 | 外部協作 | PPC | 組長 | 2026-11-16 | 12/1 期限已過，待決定是否續做 |
| 帳號系統 IAM：關閉共用密碼 | 資安 | PPC | PPC | 2026-12-11 | 已上線、雙軌中；共用密碼尚未關閉，關閉日待定 |
| 週報站為公開 repo | 資安 | PPC | PPC | 2026-09-24 | 12/18 瘦身一併處理：細節改存 Project，頁面只留結論 |

### P1 進行中

| 項目 | 分類 | 執行人 | 等誰 | 更新日 | 狀態 |
|---|---|---|---|---|---|
| 首頁改版 A＋B＋C | 前端 | Codex | — | 2026-12-21 | C4、C4.1、C5 上線，C 系列收尾；剩 C4.2（AI 提示詞與 MCP 回覆的舊名） |
| 首頁統計改讀 JSON（PR #10） | 前端 | PPC、崇惟 | — | 2026-12-22 | Draft，合併測試通過；待 Preview 驗收 → merge。PR #12（region 設定入 repo）同為 Draft |
| PM 資料上傳 MVP | 後端 | PPC | PPC | 2026-12-22 | 實測版 DEMO 完成；D1～D7 決策待定 → P0 離線實驗（抽取格式 v1） |
| 資料海巡稽核制度 | 資料品質 | 崇惟 | — | 2026-12-18 | 週檢查暫停，移交崇惟自動化；月度稽核與四頁完整稽核一併移交 |
| 崇惟協作：資料庫權限 | 專案管理 | PPC | — | 2026-12-17 | 唯讀角色改為全表可讀，已驗證 |
| AI 故障未被偵測（無 CI） | 後端 | PPC | — | 2026-12-10 | 週五例行加查 AI 失敗筆數；模型換版評估 |
| .gitignore 排除 AI 代理資料夾 | 資安 | Codex | — | 2026-12-11 | 待補，並評估 commit 前金鑰掃描 |
| 首頁問答教學 PR-2／PR-3 | 前端 | Codex | — | 2026-12-08 | 資料來源頁載入前顯示舊數字，未排程 |
| 農業雲市集 AI 館 9 筆搬移 | 後端 | PPC | — | 2026-12-04 | 搬移 SQL 未執行，等資料來源頁 PR 部署當日 |
| 205 筆方案無 company_id | 資料品質 | PPC | — | 2026-12-21 | 12/21 盤點前台為 207 筆；SME AI 64 筆優先補，工業館 136 筆暫緩 |
| 商服專區憑證錯誤 | 資料品質 | PPC | — | 2026-11-23 | 待以一般瀏覽器確認是否為對方問題 |
| 測試寫死舊 commit hash | 測試 | Codex | — | 2026-11-23 | 2 檔載入失敗，兩支 API 的保護測試失效 |
| 全站流量限制 | 資安 | Codex | — | 2026-11-11 | 目標 12 月底；目前只有回饋頁有限流 |
| 新來源評估 | 資料品質 | PPC | — | 2026-11-10 | 追蹤 AI 領航計畫核定名單；其餘暫緩或不收 |

### P1 可結案

| 項目 | 分類 | 執行人 | 等誰 | 更新日 | 狀態 |
|---|---|---|---|---|---|
| 同仁帳號申請與核准 | 專案管理 | PPC | — | 2026-12-07 | 啟用 7 人、待核准 0，可結案 |
| 程式庫移至組織 repo | 專案管理 | PPC | — | 2026-12-11 | 新 repo 上線、舊 repo 已封存；剩文件連結更新 |
| 金鑰盤點收尾 | 資安 | PPC | — | 2026-12-11 | 已完成；下次輪替 2027-12-17 改放行事曆 |
| API 身分驗證（PR #156） | 資安 | PPC | — | 2026-11-25 | 已由 IAM 取代，IAM 收尾後結案 |
| 公開 repo 敏感資料清理 | 資安 | PPC | — | 2026-11-18 | 歷史重寫完成，剩收尾確認 |
| 四頁完整稽核（11/27 觸發） | 資料品質 | 崇惟 | — | 2026-12-18 | 已併入海巡移交，可結案 |

### P2

| 項目 | 分類 | 執行人 | 等誰 | 更新日 | 狀態 |
|---|---|---|---|---|---|
| 知識庫服務分類與競爭態勢為寫死資料 | 資料品質 | Codex | — | 2026-12-08 | 卡片筆數寫在程式內，與即時資料不一致；改讀 API 或下架待決 |
| 頁面瀏覽紀錄 | 後端 | PPC | — | 2026-12-08 | 目前只記動作不記瀏覽；是否加記待決 |
| 公司表與來源口徑問題 | 資料品質 | PPC | — | 2026-12-07 | 公司表混有導入企業與無引用公司，來源待查 |
| 收錄候選清單交 ETL 評估 | 後端 | PPC | — | 2026-11-23 | 新創嚴選 28、SME AI 4、工業館 394 個名稱待評估 |
| 備份 SKILL 改進 | 資安 | PPC | — | 2026-12-01 | 密碼改為提示輸入、不寫進指令；補歷史參考數字 |
| 待啟用帳號臨時密碼處理 | 資安 | PPC | — | 2026-12-01 | 臨時密碼當面告知，首次登入強制改密碼 |
| 公開角色讀取授權盤點（剩 B 組） | 資安 | PPC | — | 2026-11-24 | A 組已收回；B 組 4 張表、2 個 view 待處理 |
| 雲市集工業館完整稽核 | 資料品質 | 崇惟 | — | 2026-11-23 | 第二次三頁稽核完成；下次改用編號比對 |
| SME AI 279 筆方案無網址 | 資料品質 | PPC | — | 2026-11-23 | 官網卡片編號已取得；是否補網址待決 |
| 金流串接（kick-off①） | 專案管理 | PPC | — | 2026-12-07 | 收費改人工開單，線上金流延後；服務定位待主任定調 |
| 舊紀錄中的 commit hash | 文件 | PPC | — | 2026-11-24 | 測試已更新；文件維持現狀，需要時以標題＋日期對照 |
| Claude–Codex 協作模式優化 | 專案管理 | PPC | — | 2026-11-25 | Claude 在獨立環境重跑全部測試，結果一致才放行 |
| PR-1 後續小修 | 前端 | Codex | — | 2026-11-23 | 刪無呼叫端函式、手機副標改 12px |
| data_sources 狀態欄位過期 | 資料品質 | PPC | — | 2026-11-23 | 稽核 log 與此表的同步方式待決 |
| 平台盤點儀表板共用密碼 | 資安 | PPC | — | 2026-11-25 | 是否改用個人帳號待決 |
| 查詢文字是否連結使用者 | 資安 | PPC | — | 2026-11-25 | 目前不連結身分；要連結需先定可讀者與保存期限 |
| MCP 白名單併入帳號表 | 後端 | PPC | — | 2026-12-07 | 1 個 MCP 帳號無網站角色，身分待確認 |
| Supabase 公開註冊設定 | 資安 | PPC | — | 2026-12-01 | Dashboard 開關狀態待確認 |
| 帳號安全事件紀錄保存 | 資安 | PPC | — | 2026-11-26 | Auth 稽核紀錄未寫入資料庫，Free 方案只留約 1 天 |
| Session 版本號 | 資安 | PPC | — | 2026-11-26 | 改密碼不會登出其他裝置；設計方案待評估 |
| Codex 核准流程 | 專案管理 | PPC | — | 2026-11-26 | 專案資料夾改為 repo 路徑或改用雲端任務，待選 |
| Repo 內 Windows 使用者路徑 | 資安 | Codex | — | 2026-12-08 | 證據檔含使用者名稱，提交前需過濾 |
| 頭像延遲改善 | 前端 | Codex | — | 2026-11-27 | 已決定預留位置＋sessionStorage，待實作 |
| 未使用頁面清理 | 前端 | Codex | — | 2026-12-08 | diagnosis、strategy-guide、feedback 三頁判定為孤兒頁，待移除 |
| AI 搜尋自動套用類別 | 資料品質 | PPC | — | 2026-12-01 | 「ERP」被解析成生產物流；與 AI 搜尋解析修正一併評估 |
| 申請帳號 IP 限流與辦公室 NAT | 資安 | PPC | — | — | 辦公室共用對外 IP，多人同時申請時第 6 人會被擋 |
| 頁面載入約 5 秒 | 前端 | Codex | — | 2026-12-22 | 已達標：正式站 3 秒以內，12/22 結案，週五移至已完成 |
| 資料集展示頁與分級筆數上限 | 前端 | PPC | — | 2026-12-22 | DEMO 與提案完成；暫停，排在檔案上傳之後，筆數上限延至 Q2 |
| Airtable 備份收尾 | 資料品質 | PPC | — | 2026-12-21 | 排程已停用；最終備份待下載存檔（2027-03-06 自動刪除） |
| 共用密碼畫面舊名 | 前端 | Codex | — | — | 共用密碼關閉後不再出現，視情況不處理 |
| SQL Editor 含明文密碼的查詢紀錄 | 資安 | PPC | — | 2026-12-01 | 確認 snippet 已刪除 |
| 本機 repo 鎖檔 | 專案管理 | PPC | — | 2026-11-30 | 待 PPC 自行刪除鎖檔 |

# 2026-12-14

1. **移除三張退場表**（PPC決定，Claude執行，16:58）：`source_monitoring_checks`、`source_monitoring_targets`、`pm_survey_responses`。階段性任務、已不使用；資料已匯出留底；`public`剩30張表，主表筆數不變

<details>
<summary>詳細：來歷、SQL、確認與驗證、留底位置</summary>

- **對象與移除前筆數**：`public.source_monitoring_checks`（1）、`public.source_monitoring_targets`（4）、`public.pm_survey_responses`（0）
- **來歷**：`source_monitoring_*`為2026-08-19定期海巡試作（Colab notebook `source_monitor_smebiz_v1`），2026-08-20試跑一次後未再使用；`pm_survey_responses`為PM需求問卷回覆表，未收到資料
- **起因**：崇惟提出APP／ETL分區時列出8張待分類的表，其中這3張經確認為階段性任務，不進分區，直接退場
- **執行**：`DROP TABLE public.source_monitoring_checks;`→`DROP TABLE public.source_monitoring_targets;`→`DROP TABLE public.pm_survey_responses;`，未使用`CASCADE`；連同移除index 5個、RLS policy 11條（含`source_monitoring_*`的「allow anon read」2條）
- **移除前確認**（唯讀查詢）：`source_monitoring_checks.target_id`有foreign key指向`source_monitoring_targets(id)`（`ON DELETE CASCADE`），故先刪`checks`；無view依賴；`public` schema的function內文未提及；正式repo `dsi-data-lab/solution-finder-production`全文無這3張表（無建表migration、無程式碼），不補drop migration
- **移除後驗證**：3張表與其policy皆為0；`public`剩30張表；`solutions` 2,489、`companies` 1,104、`cases` 115，與移除前相同
- **留底**：`退場表匯出_20261214.zip`（3個CSV、由系統目錄重建的`structure.sql`、README；PPC保存，不放公開repo）；RLS policy只留名稱，`pm_survey_responses`的條件式含問卷通行碼，未匯出
- **Supabase端紀錄**：`log_statement=ddl`，3筆`DROP TABLE`可於`postgres_logs`查到（16:57:58～16:58:01，來源`POST /mcp`）；log保留期短，長期軌跡以本檔、Project文件與欄位字典為準
- **紀錄位置**：Project `claude/紀錄_退場表移除_2026-12-14.md`；Claude Doc「資料庫欄位字典與匯入說明書」新增「異動紀錄」一節
- **權限**：Claude對資料庫原為唯讀，本次寫入僅限上述3行，PPC當場核准；執行後回到唯讀。查詢用的暫存notebook皆已刪除

</details>

2. **8張表的分類結論**：schema先分`public`、`app`兩個，ETL表留在`public`；5張留`public`、3張已移除（見第1點）

<details>
<summary>詳細：逐張結論</summary>

- `users`：留`public`、暫不搬——共用密碼尚未退場，之後退場
- `solution_images`、`solution_reviews`、`solution_status_log`、`company_field_log`：留`public`
- `pm_survey_responses`、`source_monitoring_checks`、`source_monitoring_targets`：已移除

</details>

3. **待辦**：分區清單更新（`app`要搬的表13→12、ETL清單少2張、補`users`結論）；交接包內的欄位字典Word為舊版；Colab notebook `source_monitor_smebiz_v1`標記封存；確認repo以外是否仍有問卷頁面寫入`pm_survey_responses`

4. **（12/15補記）資料庫與ETL交接包寄交崇惟**：欄位字典、ETL說明、舊程式、Airtable匯出表；主表99欄的規則狀態為已確認46、推測51、缺2

<details>
<summary>詳細：交接包內容、欄位來歷調查、缺規則處理原則</summary>

- **交接包**：`崇惟交接包_20261214.zip`——`文件/`（資料庫欄位字典與匯入說明書、資料更新ETL說明V3、Codex調查報告`SYNC_data_dictionary_lineage_2026-12-14.md`）、`sf_data_refresh/`（含舊notebook 31支，金鑰已移除）、Airtable匯出CSV 14個（含聯絡人個資，僅交崇惟，不放GitHub）
- **Airtable匯出與資料庫比對**：方案匯出2,485、資料庫2,489；匯出獨有4筆（`solution_name`空白，遷移時依略過規則未匯入）、資料庫獨有8筆（`SOL-CASE-0001`～`0006`、`SOL-RF-0001`～`0002`）；無`company_id`者兩邊皆219筆
- **舊欄位來歷**（Codex唯讀調查＋Colab notebook）：`has_award`／`has_certification`由Airtable原值為「是」者轉true；`function_category`由Airtable `industry_category`改名；`original_category`、`target_industry_raw`、`company_vision`三欄未遷移
- **缺規則的處理原則**（PPC）：缺的先以推測規則填入並標示「推測」——當初由Airtable遷移時亦為推測，屬草創階段；沒有規則可以，但須留存當時的軌跡。字典末新增「軌跡索引」
- **仍缺**：`solutions.monthly_price`算法、`cases.ai_maturity_stage`階段清單；`SOL-CASE`六筆的建立程式未找到，僅記錄用途（案例反推補建）
- **資料庫現況**（唯讀查詢）：`solutions`、`companies`、`cases`三張主表無trigger；constraint覆蓋度低

</details>

5. **（12/15補記）APP／ETL分區**（崇惟建議，PPC採納）：schema分`public`與`app`兩個，ETL的表留`public`，暫不另建`etl`；`app`預計搬11張表

<details>
<summary>詳細：分區規則、app的表、schema盤點</summary>

- **規則**：APP只讀`public`核心表，寫入只經由ETL或核准函式；避不掉的跨區三處——APP讀ETL表、上傳核准（核准函式寫核心表）、APP功能需要改ETL表結構
- **`app`的11張表**：`user_roles`、`usage_logs`、`ask_logs`、`search_logs`、`contact_access_logs`、`feedback_submissions`、`upload_submissions`、`csp_violations`、`sf_mcp_users`、`sf_mcp_usage`、`sf_mcp_daily_usage`；`upload_submissions`定為APP（核准函式`upload_approve`／`upload_reject`留`public`）
- **schema盤點**（17:21唯讀查詢，共10個、全部保留）：自建`public`（30張表、6個view、19個function）與`sf_private`（僅function `sf_ranked`，MCP搜尋評分，不在API公開清單；`sf_editor`無USAGE）；Supabase內建8個不動，其中僅`auth`有資料（帳號16個），`storage` 0個bucket、`vault` 0筆
- **待定**：`sf_private`併入`app`或維持獨立（待崇惟建議）；`app`建立後須加入Supabase API的exposed schemas

</details>

6. **（12/15補記）`sf_editor`權限全開**：PPC決定`public` schema對崇惟的`sf_editor`全開（含`BYPASSRLS`），取代12/09的分階段開放；SQL存Project `claude/sql_sf_editor_full_access_2026-12-14.sql`，執行後驗證`public`各表SELECT／INSERT／UPDATE／DELETE皆已授權
7. **（12/15補記）開發移至組織repo**：`Pcc329/solution-finder`已凍結，之後於`dsi-data-lab/solution-finder-production`開發；首頁改版C1規格改寫為新repo版（Project `claude/codex_spec_home_redesign_c1_prod_2026-12-14.md`）；排程定為C1→C2→C3全部完成後才處理資料上傳功能

# 2026-12-15

1. **首頁改版C1上線**：`dsi-data-lab/solution-finder-production` PR #1（`7863e04`，入口卡、AI+／GOV+／CASE+／MCP+四欄、頁尾）Preview驗收後merge，main為`022c7b1`（11:17）
2. **首頁改版C2進入實作**：方案卡只取新創嚴選且有圖片的方案，案例卡只取公開案例，每天輪播3筆；PPC看過DEMO後定案

<details>
<summary>詳細：規格位置</summary>

- 規格：Project `claude/codex_spec_home_redesign_c2_2026-12-15.md`、`claude/codex_spec_home_redesign_c2_textcards_2026-12-15.md`
- C3（政府來源卡、MCP區）尚未開始

</details>

3. **顧問智援產品介紹簡報定版**（16頁）：交崇惟依分工協作；另保留崇惟版與PPC原始版，並製作三段融合版（市場風向／產品實力／布局未來）備用

<details>
<summary>詳細：架構、待補、崇惟簡報檔修復</summary>

- **紀錄**：Project `claude/紀錄_顧問智援簡報_定版_2026-12-15.md`
- **架構**：封面、產業痛點、資料資產（2,489方案／1,103廠商／115案例／11來源）、護城河三項（資料來源、資料品質、資料評分）、使用者與多元使用、實機畫面、商業模式與收費模式（Free／Plus／Pro）、信任基礎、發展路線（產業圖書館→參考諮詢台→研究智庫→私人顧問）；分工頁僅製作階段使用，對外版移除
- **待補**：資料資產數字口徑以SQL驗證；資料來源頁顯示2,443筆、新北36筆，與資料庫2,489筆、56筆不一致（頁面最後更新2026-10-19）；綜合評分計算規則文件化；價格與方案內容待定調
- **用途**：最終給其他院的長官與成員看，作為本院成果展示；報告流程為崇惟先、PPC後
- **崇惟簡報檔修復**：`ConsulAgent_Strategic_Positioning_V2` PowerPoint開啟時要求修復，原因為投影片母片與備忘稿母片共用同一份`theme1.xml`；新增`theme2.xml`並改指向後通過結構驗證，10頁內容未變

</details>

4. **商業模式與收費**：收費頁加入付費方案一週免費試用；呈現方式採方案橫排的版本比較表，未上線功能標明「規劃中／遠景」；價格須有立論基礎

<details>
<summary>詳細：會影響開發範圍的四題</summary>

- PPC的判斷：商業模式須先確認，才能回頭估開發範圍
- 不需整套確認，只需先定四題：①誰付錢（院內轉撥或院外金流）②先賣哪一項（產出顧問簡報／隨身顧問服務／付費使用資料庫，PPC對第三項有保留）③Free／Plus／Pro各自的界線 ④免費試用到期後的處理
- 不影響開發範圍、可晚定：實際價格數字、簡報比喻、行銷方式
- 已完成且不受商模影響：個人帳號（IAM）、使用計量（`usage_logs`）；目前位置在「計價」這一關
- 建議先定第②題，四題皆尚未決定

</details>

5. **網站命名**：組長再提命名議題；另做獨立的「命名討論」簡報，與成果簡報分開
6. **Airtable每週備份排程評估**：`Pcc329/airtable-backup`的GitHub Actions於12/13執行失敗（401，`AIRTABLE_TOKEN`已失效），10/25～12/06皆成功；最後一份成功備份為12/06（artifact保留至2027-03-06）。建議先下載12/06備份作為最終封存，再停用排程（disable，不刪repo）；**執行與否待確認**
7. **方案`is_active`欄位**：現況由`solutions.record_status`表示在架狀態（正常1,009、疑似已下架1,234、已下架246，共2,489）；PPC提出新增`is_active`，定義（哪些狀態算active）與實作方式（generated column或一般欄位）**待確認**
8. **稅籍資服業者母體**：PPC考慮將12/2整理的稅籍母體資料加入SF以擴大資料池，尚在評估是否匯入與對資料庫的影響，併同崇惟建議的SQL驗證
9. **待辦**：C2實作與驗收、C3；簡報待補項目；商業模式四題；Airtable備份排程處置；`is_active`定義；分區清單更新（12/14待辦延續）

# 2026-12-16

1. **首頁改版C2上線**：`dsi-data-lab/solution-finder-production` PR #2（精選方案文字卡、跨產業案例卡、首頁比較列）Preview驗收後Squash merge，main為`b93360d`（內容與`7d71ccd`相同）；C3（政府來源卡、MCP區、計數動畫）未於當日實作

<details>
<summary>詳細：C2範圍與規格位置</summary>

- 精選方案改為不用圖片的純文字卡（類別圖示放右上角），規則：排除自有方案、`record_status`為正常，標題「精選方案」；取代12/15「只取新創嚴選且有圖片」版本
- 案例卡只取公開案例；首頁比較列原排在C3，提前於C2完成
- 規格：Project `claude/codex_spec_home_redesign_c2_textcards_2026-12-15.md`、`claude/codex_spec_home_redesign_c2_tray_2026-12-16.md`
- 上傳功能現況：`upload_submissions`表12/07已建（新repo有migration檔）；PR #327（人工填表版）未merge，程式只在已封存舊repo的分支；《上傳欄位填寫格式v1》、追加migration、統編檢查、審核頁皆未開始

</details>

2. **方案`is_active`欄位上線**（PPC與崇惟定案）：`solutions.is_active boolean not null default false`，預設不打勾，人工確認在架後才設為true；與`record_status`互相獨立、不自動同步；取代12/15的generated column草案（作廢）

<details>
<summary>詳細：定義、SQL、驗證、筆數差異</summary>

- 上線時全部方案為false（含`record_status`為正常者），不回填；前台可見範圍仍用`record_status not like '已下架%'`，前台、API、MCP目前皆未讀此欄位
- SQL：Project `claude/sql_solutions_is_active_2026-12-15.sql`（12/16改版；本機PostgreSQL 16沙盒以6筆假資料演練）；步驟0快照、步驟1 `add column`＋`comment on column`、步驟2驗證
- 驗證：`boolean`、`is_nullable=NO`、`column_default=false`、`is_generated=NEVER`；09:56分布為false 2,489，無true、無NULL
- **筆數差異**：步驟0快照（09:54）`solutions` 2,493，驗證時（09:56）2,489，兩分鐘內少4筆；`add column`不刪資料，與本次無關。同時段`sf_editor`有DBeaver連線（`pg_stat_activity`：SQLEditor 01:54:26 UTC起、最後動作01:55:16 UTC）；Postgres未記錄DELETE語句，增減原因未查明。12/17 11:56查詢`solutions`為2,493（`is_active` true 60、false 2,433）
- 選用防呆（未決定）：`chk_active_not_delisted`——已下架方案不能打勾
- **待**：與崇惟討論誰可以打勾、依什麼標準打勾；一起確認4筆增減的原因（`solution_id`與對應SQL）；欄位字典「異動紀錄」補一筆

</details>

3. **崇惟排程連線**：崇惟反映排程連不進資料庫（`too many connections for role`）；`sf_editor`、`sf_readonly`的`CONNECTION LIMIT`由3調為10，PPC於SQL Editor執行並驗證

<details>
<summary>詳細：評估與驗證</summary>

- 評估：Supabase Free（Nano）`max_connections` 60，執行時連線17條；兩個角色合計上限20，仍保留餘裕給API、Supavisor、Supabase內部連線
- 指令：`alter role sf_editor connection limit 10;`、`alter role sf_readonly connection limit 10;`
- 驗證：`pg_roles.rolconnlimit`兩者皆為10
- 排程若走Supavisor transaction mode（port 6543）可減少實際占用的資料庫連線

</details>

4. **資料庫瘦身盤點**（唯讀，尚未刪除任何欄位）：`solutions` 37欄、`companies` 31欄逐欄比對填充率、資料庫物件引用、程式碼引用與欄位來歷；最多可減6欄（確定3、有條件3）

<details>
<summary>詳細：刪除標準、分類結論、刪除流程</summary>

- **文件**：Project `claude/盤點_SC表瘦身_2026-12-16.md`；SQL `claude/sql_slim_inventory_2026-12-16.sql`（以`jsonb_each(to_jsonb(t))`算各欄有值筆數；函數以欄位名稱比對`pg_proc.prosrc`，會多抓同名欄位）、追溯SQL `claude/sql_slim_trace_2026-12-16.sql`、其他表盤點SQL `claude/sql_slim_inventory_all_tables_2026-12-16.sql`
- **刪除標準（三項都要成立）**：資料面（0筆有值，或已搬archive／匯出留存）、使用面（前台API、SF MCP、view／函數／trigger、ETL、報表皆未使用）、軌跡面（刪除前用途與原因已寫進欄位字典「異動紀錄」）。不採用「多為null」（`slogan` 6.1%仍在用）與「3個月沒用」（PostgreSQL不記欄位層級讀取時間，季更欄位如`b05_matched`會誤判）
- **確定可刪3欄**：`solutions.partner_vendor`（0筆，用途查無，被view `dash_platform_overview`引用）；`companies.crunchbase_profile`（0筆，7/22建表時收納Crunchbase `cb_*`的jsonb，7/27決定不搬，被view `companies_ro`引用）；`companies.industry`（0筆，7/27補建，Airtable 852筆全空，被`companies_ro`引用）
- **有條件可刪3欄**：`last_checked_at`、`check_result`、`status_since`（各139筆，8/25雲市集工業館官網快照稽核）；`solution_status_log`有對應紀錄才刪，否則先搬archive
- **保留**：`airtable_rec_id`（API仍以它作為前台方案id）；`ai_label_v2`、`ai_label_basis`（10/21～23工業館＋商服專區逐筆複核419筆，view以`coalesce(ai_label_v2, has_ai)`使用）；`b05_matched`（稅籍比對，之後還會再跑）；`logo_checked_at`、`logo_source`；`company_name_en`（85筆）；`contact_email`（490筆，個資，不屬瘦身範圍）
- **刪除流程**：被view引用的欄位直接`drop column`會報錯；須在同一交易內drop view→drop column→重建view→補回授權與`security_invoker`等設定
- **根因**：migration檔從8/26才開始，之前的欄位直接在SQL Editor／Colab建立，GitHub無紀錄；之後新增欄位一律寫`comment on column`並走migration
- **待**：PPC執行追溯SQL四段；與崇惟確認ETL是否使用上述6欄；確認Airtable匯出表含`cb_*`；其他表盤點SQL未執行

</details>

5. **`companies`營業狀態欄位建議**（未實作）：沿用既有`company_status`（enum：正常營業／暫停營業／歇業），另加`status_raw`、`status_source`、`status_checked_at`記錄爬蟲更新來源與時間；可選加generated `is_active`。發現`api/stats.js`的`activeCompaniesFilter`只排除`暫停營業`，`歇業`公司仍被計入

6. **稅籍資服業者母體**：12/2作業還原為SOP v0與程式`registry_update.py`，母體表`registry_companies`建表SQL；組長來信，資服業判定改為稅籍前N項含J582（軟體出版）／62／63，N待確認

<details>
<summary>詳細：SOP、程式、母體表、組長判定標準、匯入策略</summary>

- **文件**：Project `claude/SOP_資服業者母體更新_2026-12-16.md`、`claude/registry_update.py`、`claude/sql_registry_companies_2026-12-16.sql`
- **12/2作業還原**：data.gov.tw 9400「全國營業(稅籍)登記資料集」`BGMOPEN1.zip`（約171.6萬筆）→主業前兩碼62或63（18,091筆）→「總機構統一編號」有值者為分支（分支328、總機構17,763）→與1/30版比對（新增2,165、移除1,209）→核對17,135＋2,165－1,209＝18,091
- **分類規則**：新增分「新出現」2,130、「主業改為62/63」35；移除分「不在營業中名單」1,032、「行業代號已無62/63」118、「主業改為非62/63」59
- **程式**：`python3 registry_update.py --prev <上一版>/BGMOPEN1.csv --new <新版>/BGMOPEN1.csv --out <輸出資料夾>`；`summary_<日期>.json`的`identity_ok`為false時自動停止、不得匯入；以模擬資料測7種情況通過，尚未用1/30、12/2原始檔實跑
- **母體表設計**：獨立於`companies`、不進前台（RLS開、無policy、收回`anon`／`authenticated`）；統編為唯一比對鍵（1/30到12/2間134家改名）；更新時不在名單者`registry_status`改「已不在名單」，不delete
- **同步資料庫（草案，未執行）**：新版先進暫存表`registry_companies_stage`，以統編upsert
- **提供崇惟**：信件草稿（精簡版）只附原始資料來源連結，由崇惟下載篩選，彼此對照檔案日期、篩選筆數、與SF公司重疊家數，作為獨立驗證
- **教訓**：原始檔第2列為資料日期不是資料，12/2第一次漏跳少算1筆；「家」與「筆」不混用（含分支為筆、只算總機構為家）
- **組長判定標準（N待確認）**：首位（主業）為J582／62／63者18,779家（62：8,248、63：9,552、582：979）；前2項內27,609、前3項內32,837、4項內35,286；首位以外屬兼營資服16,507家。示意圖`資服業判定_疊層圓_2026-12-16.png`（圓大小未依家數等比例）
- **補資料策略**：以統編為鍵、覆蓋率優先——先抽樣200個統編（依資本額分層）測各來源命中率，先用開放資料與API（商工登記GCIS、公開資訊觀測站），官網爬取只做優先的小群；104等人力銀行服務條款多禁止爬取，不採用
- **待**：N值與代碼範圍由組長確認；12/3請示主任的三件事仍未回覆；1/30版移除的1,209筆是否補進資料庫；下次會議討論資料來源（現有＋新加）

</details>

7. **搜尋排序與資服順位提案**（提案，尚未實作）：兩段式——先依方案與需求相關度篩選，再以「相關度×資服係數」排序，資服係數依`companies.it_code_rank`；現行維持「標示不重排」

<details>
<summary>詳細：係數、防護原則、驗證方式</summary>

- **文件**：Project `claude/提案_搜尋排序與資服順位_2026-12-16.md`；驗證SQL `claude/sql_search_it_factor_compare_2026-12-16.sql`；實作規格草稿`claude/codex_spec_search_it_rank_factor_2026-12-16.md`
- **起因**：稅籍前四項有62/63的業者約3.4萬筆，約一半62/63為副業（例：電信業者62/63在第2順位），若排序不處理，主業非資服的大型業者方案可能排在專業資服業者前面
- **係數（示意，待測試）**：第1順位1.0、第2順位0.85、第3順位0.7、第4順位0.6、無62/63（0）0.5、不在名冊（null）0.8（未知不等於非資服）
- **用乘法不用加法**：加分制會讓相關度低但剛好是第1順位的公司擠到前面
- **防護原則**：資本額、營業項目數量不進分數；結果標示「稅籍主業：○○」；LLM依搜尋結果順序引用，不因知名度或規模調整先後
- **驗證**：25組常用關鍵字以唯讀SQL比較現行與新排序前10名，人工檢查
- PPC立場：SF核心價值是判斷方案是否符合需求，不只是公司是否為資服業
- **待決**：是否採用兩段式乘法排序、係數數值、代碼範圍（62/63或加J582）、是否同步調整LLM回答規則

</details>

8. **收費機制與MVP範圍**（PPC確認方向，待組長、主任定案）：Q1院內免費期間不做Free／Plus／Pro分級（延到Q2），只做AI用量總上限控成本；對外以合約授權、人工開單收費；線上金流移出計畫，規模化後再評估

<details>
<summary>詳細：門檻、範圍、人天粗估</summary>

- **文件**：Project `claude/收費機制_MVP範圍_2026-12-16.md`
- **進場門檻（建議值）**：院內→Q1：首頁改版、上傳MVP上線，組長／主任確認試行範圍；Q1→Q2：≥3個中心有活躍帳號、每月活躍≥15人、上傳通過審核≥10筆、≥2家院外機構表達試用意向；Q2→Q3：≥2家簽約付費且人工開單開始吃緊
- **Q1開發（粗估15–23人天）**：首頁改版完成（3–5）、恢復上傳MVP（8–12）、用量與AI成本報表（2–3）、AI用量總上限（1–2）、帳號上限調整與跨中心申請（1）
- **延到Q2、有觸發條件才做（粗估14–22人天）**：方案權益與功能開關、試用一週與到期降級、院外帳號註冊、使用條款頁、合約與訂單紀錄＋手動開通
- **提早問、不開發**：資料授權（含同仁上傳資料）、聯絡資訊個資、收款法人（財務12/4已提問）
- **線上金流不建議近期做的理由**：金流平台（院內採購、特店審核、手續費）、訂單狀態（試用、升降級、取消、退款、續約）、對帳、發票、客服與帳務無專責人力、合規與資安、收款法人與收入歸屬
- Q2院外試點客戶目前沒有，列為Q1前置工作（找2–3家意向客戶）

</details>

9. **顧問智援簡報定案三份**（PPC上傳）：崇惟版`定案版ConsulAgent_Strategic_Positioning_V2.pptx`（10頁）、嘉華版`定案版顧問智援_成果簡報_嘉華版_.pptx`（20頁）、融合版`定案版顧問智援-融合版_收費更新.pptx`（33頁）；會議順序崇惟版→嘉華版，融合版備用

<details>
<summary>詳細：融合版收費更新</summary>

- **紀錄**：Project `claude/紀錄_顧問智援簡報_定版_2026-12-15.md`（12/16定案版一節）
- **融合版收費更新**：P28頁尾加「Q1院內免費試行，Q2起以合約授權收費」與備忘稿收款路線；P31參考諮詢台移除MCP；新增P33附錄「收費推進路線」
- 逐頁比對更新前後：只有P28、P31內容與P28備忘稿變動，新增P33；圖片26張位元組一致；崇惟負責的P2–P11未變
- 嘉華版尚未同步上述三處

</details>

10. **組長交辦：Promptfoo AI檢測與SBOM先行研究**（17:09 LINE）：未來數產署相關計畫要求透過Promptfoo檢測，與崇惟同步、先行研究；已列P1待追蹤，SF須處理事項見該列

<details>
<summary>詳細：組長筆記、名詞、範圍</summary>

- **組長筆記**：SBOM表（明年所有計畫皆須辦理）；對外AI應用（AI雲平台）提供API接口（LLM URL）產製promptfoo報告，promptfoo自動判斷是否通過，簽約時要求；規劃時就要準備；AI雲平台查驗國內產品：隱私、公平性、prompt injection、偏見等5項
- **SBOM**：軟體物料清單，列出系統使用的套件與版本，套件被公布漏洞時可追查是否受影響（供應鏈資安）
- **Promptfoo**：開源LLM評測與red team工具；provider設為URL即對該HTTP endpoint送出測試請求，從回應判斷是否中招
- **範圍釐清**：promptfoo只測AI接口的行為，不涵蓋Supabase RLS、前端金鑰、git歷史等其他資安面向；公平性／偏見屬AI品質與倫理，不是傳統資安
- **背景**：數產署AI產品與系統評測中心（AIEC）評測項目10項，其中公平性、準確性、可靠性、隱私、資安5類以考題方式評測，其餘5類以文件人工審核；組長所說5項是否即此5類待確認

</details>

11. **待辦**：與崇惟討論`is_active`打勾規則、確認4筆增減原因；瘦身追溯SQL四段、與崇惟確認ETL用途；`companies`營業狀態欄位是否實作；母體N值與匯入範圍；搜尋排序四項待決；收費機制待組長／主任定案；Promptfoo／SBOM待問組長四題並與崇惟同步；下次會議討論資料來源（現有＋新加）；上傳功能復工（PR #327去向、填寫格式v1）；分區清單更新（12/14待辦延續）

# 2026-12-17

1. **`sf_readonly`讀取全開**：崇惟以`sf_readonly`執行`select * from companies`被拒（09:50～10:01共11次permission denied）——原因為12/09欄位層級授權排除`contact_email`，`select *`含該欄即整句失敗；另有18張表刻意未授權。PPC決定`sf_readonly`改為可讀`public`全部表
2. **`companies`新增`tax_code_2`、`tax_code_3`、`tax_code_4`**（稅籍第2～4個行業代號）：與崇惟討論後放進`companies`、不另開表，資料取自`company_tax_industry`
3. **`companies`新增`tax_address`、`hq_tax_id`**（稅籍登記地址、總機構統一編號）：以12/2稅籍62/63名單比對，1,104家中比對到447家；447家皆為總機構，`hq_tax_id`目前全為NULL，PPC決定先建欄位，待稅籍完整檔補
4. **`companies`新增`org_type`、`uses_invoice`**（組織別、使用統一發票）：同一份名單比對447家；`org_type`沿用稅籍原文＋check清單，`uses_invoice`為boolean
5. **`companies`新增`district`**（行政區）：由`tax_address`解析，登記縣市與`city`相同者寫入428家，涵蓋69個行政區；`city`空白10家、登記縣市與`city`不同9家不寫入
6. **`companies`新增`is_active`**（營業中）：PPC定案只新增欄位、忠實記錄——`boolean`、可為NULL、不設default、不回填、不由`company_status`推算；true＝經確認營業中、false＝經確認未營業、NULL＝尚未確認；取代12/16建議的generated版本
7. **寫入前備份**（崇惟寫入資料前，17:55）：`backup_20261217.sql` 7.22 MB，結尾標記1，`CREATE TABLE` 71（其中`public` 31）；17:57寫入前筆數快照：`solutions` 2,493、`companies` 1,104、`cases` 115、`registry_companies` 0、`contacts` 677、`company_tax_industry` 2,376
8. **`registry_companies`建表**（12/16規格，PPC 10:46執行）：目前0筆，CSV尚未匯入；第3、4項改為不經此表、直接以`values`清單回填

<details>
<summary>詳細：SQL檔、驗證結果、欄位定義</summary>

- **`sf_readonly`**：SQL Project `claude/sql_sf_readonly_full_read_2026-12-17.sql`；驗證：讀不到0、可寫入0、物件總數36、`rolbypassrls` true、角色設定`default_transaction_read_only=on`、`statement_timeout=30s`。`csp_violations`原本未分類（無個資），一併開放讀取
- **`tax_code_2～4`**：SQL Project `claude/sql_companies_tax_code_234_2026-12-17.sql`；執行前快照：companies 1,104、有第1碼849、明細第2／3／4碼707／495／325（`company_tax_industry`合計2,376列，與10/02一致）；執行後與明細不一致0
  - NULL組成：A類不在1/30稅籍名冊255家，三欄全空；B類在名冊849家，第2／3／4碼空值142／354／524（登記1／2／3／4個代號的家數為142／212／170／325）
  - 255家原因：1/30名冊為依行業代號篩選的版本，非全體營業人。特徵：有方案138（前台可見126）、只是案例導入企業54、能量登錄27、皆無41；組織型態以股份有限公司170、有限公司66為主；統編格式異常1（`111800717`）
- **`tax_address`、`hq_tax_id`**：SQL Project `claude/sql_companies_tax_address_2026-12-17.sql`（取代同日`sql_companies_hq_tax_address_2026-12-17.sql`，後者需先匯入`registry_companies`，未執行）
  - 資料：`資服業者母體名單_稅籍主業6263_20261202.xlsx`工作表「名單_20261202」18,091筆（總機構17,763、分支328）；統編以文字保存，開頭0未遺失
  - `hq_tax_id text check (hq_tax_id ~ '^[0-9]{8}$')`＋索引`companies_hq_tax_id_idx`；`tax_address text`
  - 判讀規則（寫入`comment on column`）：`tax_address`有值且`hq_tax_id` NULL＝總機構；兩欄皆有值＝分支機構；兩欄皆NULL＝尚未比對到稅籍
  - 驗證：有地址447、無地址657、分支機構0；本機以SF實際1,104個統編模擬，並確認空字串寫入`hq_tax_id`會被check擋下
  - 反向關係：SF有11家公司底下掛有62/63分支機構共20間（遠傳7、中華電信3、凌群2，其餘各1）；此關係由稅籍名單查詢，不寫入`companies`
  - `tax_address`（登記地）與`city`／`region`（營運據點）分開存放：447家中9家縣市不同、10家`city`為空
- **`org_type`、`uses_invoice`**：SQL Project `claude/sql_companies_org_type_invoice_2026-12-17.sql`（取代只含組織別的版本）
  - `org_type text`，check清單11值：獨資、合夥、有限合夥、無限公司、有限公司、兩合公司、股份有限公司、本國公司設立之分公司、外國公司在台之分公司、合作社、其他；其中無限公司、兩合公司依公司法補上，62/63名單中未出現
  - 62/63名單分布：有限公司9,442、股份有限公司5,556、獨資2,077、外國公司在台之分公司403、其他393、合夥122、本國公司設立之分公司94、合作社2、有限合夥2
  - `uses_invoice boolean`：稅籍Y→true、N→false；62/63名單Y 17,714、N 377
  - 驗證：股份有限公司364、有限公司81、獨資1、外國公司在台之分公司1，447家皆使用統一發票；NULL 657
  - 未比對的657家不依名稱推測組織別（推測值與稅籍來源值無法區分）
- **名稱差異**：比對到的447家中13家SF名稱與稅籍不同，多為省略「股份有限公司」；名稱完全不同者如博智雲端→稅籍「微拓科技」、台灣萬事達金流→「均鼎科技」、艾波蘿網站設計→「赤兔數碼」。地址以統編比對，不受影響；名稱是否更新未決定
- **執行方式**：DDL皆由PPC於SQL Editor執行；加欄位未觸發RLS對話框（`companies`已開RLS，RLS管列不管欄）。`sf_readonly`、`sf_editor`為整表授權，新欄位自動可讀；`anon`／`authenticated`是否可讀新欄位未查
- **`district`**：SQL Project `claude/sql_companies_district_2026-12-17.sql`
  - 解析規則：去除空白（含全形）→前3字為縣市→市取到第一個「區」、縣取到第一個「鄉／鎮／市」（避免「前鎮區」「平鎮區」「新市區」被截斷）；以62/63名單18,091筆地址驗證，解析出303個行政區，失敗1筆（地址未寫行政區）
  - `district text`，check `district ~ '^.{1,4}[區鄉鎮市]$'`；update加條件`c.city = v.city`，縣市不一致不寫
  - 只存區名，須搭配`city`讀（東區、西區、北區跨縣市重名）
  - 驗證：有區428、無區676、縣市不一致0、（縣市,區）組合69個；本機模擬並確認「大安」（缺「區」）會被check擋下
  - 執行前`companies`只有`region`（北部683、中部138、南部108、東部6、其他1、NULL 168）與`city`（NULL 169）兩個地區欄位
- **`companies.is_active`**：SQL Project `claude/sql_companies_is_active_2026-12-17.sql`；驗證：`boolean`、`is_nullable=YES`、`column_default` NULL、`is_generated=NEVER`、有欄位說明；分布NULL 1,104。與`solutions.is_active`（`not null default false`）刻意不同：公司狀態未查證前不下判斷；寫入時建議同步記錄來源與日期（`company_field_log`）
- **備份**：pg_dump 17（pooler `aws-0-ap-northeast-1.pooler.supabase.com:5432`），輸出`$env:USERPROFILE\backup_20261217.sql`；大小對照11/20 6.91、11/27 6.97、12/01 6.99 MB；`^CREATE TABLE`共71張含Supabase內建schema（`auth`、`storage`、`realtime`等），`public`為31張（12/14移除3張後30＋`registry_companies`）；12/01記錄的32張為不同計數口徑；`is_active boolean|district text|tax_address text`比對5處（`companies`、`solutions`、`user_roles`的`is_active`＋`district`＋`tax_address`），確認含今日新欄位。本次密碼寫在連線字串內，備份後自PSReadLine歷史檔移除含密碼的行（複查無`postgresql://`）；複製至OneDrive，`Get-FileHash` SHA-256與原檔一致
- **SC表欄位APP使用對照**：Project `claude/盤點_SC表欄位APP使用對照_2026-12-17.md`（基準commit `1f0d451`，逐欄對照網站API、MCP、儀表板、上傳）

</details>

9. **待辦**：崇惟寫入後以17:57快照比對筆數（18:02已通知崇惟開始寫入）；OneDrive資料夾內備份檔（12/01起）皆顯示同步中，雲端同步狀態待確認；`companies.is_active`寫入依據與來源（稅籍完整檔「營業中」名單、商工登記公司狀態）；稅籍完整檔（`BGMOPEN1.csv`）比對其餘657家的`tax_address`、`hq_tax_id`、`org_type`、`uses_invoice`、`district`，及255家的`tax_code`；`city`空白10家是否以稅籍地址補`city`／`region`；欄位字典補登今日9欄；ETL更新稅籍代號時`company_tax_industry`與`companies.tax_code_2～4`兩邊同步寫入；`registry_companies`匯入CSV（母體用途）；13家名稱差異確認；`cases.provider_linked_company_id`無FK待評估

# 2026-12-18

1. **崇惟寫入作業未成功**（約3.6萬筆）：查詢時（09:43）各表筆數與12/17 17:57快照相同（`solutions` 2,493、`companies` 1,104、`cases` 115、`registry_companies` 0、`contacts` 677），整批回滾、無部分寫入；原因為單句執行時間超過上限，不是筆數限制
2. **`sf_editor`執行時間上限調整**：`statement_timeout` 60s→10min，新增`lock_timeout` 10s；PPC於SQL Editor執行並驗證，崇惟需重新連線才生效

<details>
<summary>詳細：日誌、判讀、調整內容</summary>

- **`postgres_logs`**（時間為台北時間）：09:36:10 `canceling statement due to statement timeout`；09:41:33 `new row for relation "companies" violates check constraint "companies_district_check"`。日誌未記錄送出的帳號；同時段`sf_editor`以DBeaver連線操作`companies`
- **`pg_stat_user_tables`**：`registry_companies` `n_tup_ins` 0；`companies` `n_tup_ins` 1,130（無3.6萬筆新增痕跡）；`companies`於09:34:48 autovacuum
- **限制說明**：Postgres／Supabase無筆數上限；Free方案資料庫容量500MB，目前27MB。`sf_editor`的`statement_timeout=60s`為12/11建立角色時的設定
- **調整**：`alter role sf_editor set statement_timeout = '10min';`、`alter role sf_editor set lock_timeout = '10s';`（`lock_timeout`：等不到鎖10秒即放棄，避免卡住前台）；驗證`rolconfig`為`{statement_timeout=10min,lock_timeout=10s}`；`sf_readonly`維持30s。回復：`alter role sf_editor set statement_timeout = '60s'; alter role sf_editor reset lock_timeout;`
- **其他選項（未採用，供日後參考）**：連線層級`set statement_timeout`（只影響單次連線）；ETL專用角色（排程用長上限、手動操作維持短上限）
- **`district`格式**：check為`^.{1,4}[區鄉鎮市]$`，只存區名（例：大安區、竹北市）；「臺北市大安區」、「大安」、空字串會被擋下

</details>

3. **崇惟匯入大筆公司資料至`companies`**（10:07:15單一交易）：新增35,289家，`companies`由1,104增為36,393；原有1,104家未更新。CHECK約束未移除即寫入成功，移除CHECK的SQL（Project `claude/sql_companies_drop_checks_2026-12-18.sql`）未執行

<details>
<summary>詳細：寫入內容與前台影響</summary>

- 寫入欄位：`company_id`、`company_name`、`capital`、`established_date`、`company_status`（正常營業）、`city`、`tax_primary_code`／`tax_primary_name`、`tax_code_2～4`、`tax_address`、`org_type`、`uses_invoice`、`district`、`is_active`（true）；`data_source`、`region`、`it_code_rank`為NULL
- 筆數對照：12/16組長判定標準「稅籍前4項含J582／62／63」35,286家
- 前台口徑：`companies_with_counts` 36,393、統計公司數口徑（排除暫停營業）36,392；查公司頁與首頁公司數會包含新匯入公司
- 與12/16母體設計（母體放`registry_companies`、找到方案或案例才進`companies`）不同

</details>

4. **待辦**：與崇惟確認3.6萬筆的目標表與寫入方式（3.6萬筆以批次或暫存表＋一次性比對寫入，通常數秒內完成）；確認`district`寫入的值格式；寫入完成後以12/17 17:57快照比對筆數

5. **週五例行調整**：週備份已於12/17 17:55完成（`backup_20261217.sql`，見12/17第7點），本週不另做；資料更新ETL（海巡）週輕量檢查自本週起暫停，交崇惟自動化；原排今日的月度完整稽核未執行，一併移交
6. **首頁改版C3、C3.1上線**：C3（PR #4，來源卡依狀態正常筆數排序並可點擊篩選、四欄計數動畫，12/17 12:27，main `3480a3c`）；C3.1（PR #5，計數動畫修正與MCP串接說明頁，14:28，main `4cb0ca3`）。Preview驗收時首頁讀取約10秒，PPC決定先merge、效能另案（目標5秒內）
7. **首頁改版C4上線**：移除「精選方案」「案例」兩區塊（無圖片、案例少），改為顧問情境區（左圖右文，標題「你說問題，我給答案」，不指向特定案例、不輪播）＋獨立MCP區塊；分支`feat/home-c4-2026-12-18`（`229537e`）→PR #6 squash，main `9febf5c`（16:26）
8. **網站名稱定為ConsulGent**：依組長12/17確認版簡報，取代「顧問智援」「ConsulAgent」；全站舊名（顧問智援、Solution Finder、產業策略智庫／策略智庫、SF資料庫）掃過改名列C4.1；「開始AI分析」「AI方案分析」改名「AI評估」（不用「診斷」）
9. **上傳功能評估重啟**：方向擴大為檔案上傳（PDF、Word、Excel、圖片、網址），由AI判斷資料歸屬公司／方案／案例等表，上傳者不先分類；流程：上傳→AI掃描→快照→草稿池→管理者審核→放行；第一批素材為信吉提供的新創嚴選DIGITIMES報導9筆；流程DEMO以模擬資料製作（不呼叫AI、不寫入資料庫）

<details>
<summary>詳細：規格位置、待決</summary>

- 規格：Project `claude/codex_spec_home_c31_mcp_2026-12-18.md`、`claude/codex_spec_home_c4_2026-12-18.md`、`claude/codex_spec_brand_c41_2026-12-18.md`
- C4.2另案：`api/ask.js` AI提示詞（受逐位元組比對測試保護）、MCP伺服器回覆文字（需部署Edge Function）中的舊名
- 首頁效能候選（想法池）：提早發出API請求、正式版React、伺服器端快取、預先編譯JSX
- 上傳：PR #327需於C系列merge後rebase；token浪費控管以零token閘門為主（檔案類型與大小限制、sha256去重、一題快篩、每人額度），AI自評分數不作為放行依據；待決為上傳範圍、核准時`is_active`如何設定
- 資料備註：案例`key_technology`全為NULL；行業代碼I55／I56疑似對調，交崇惟確認

</details>
10. **週會報告素材資安比對（唯讀）**：正式站9個HTML頁從4個CDN（cdnjs、`cdn.tailwindcss.com`、unpkg、jsDelivr）載入第三方JS，皆無`integrity`（SRI）；`react@18`／`react-dom@18`（development版）、Tailwind CDN、jsDelivr `marked`未鎖定版本；`vercel.json` CSP `script-src`含`'unsafe-inline' 'unsafe-eval'`。sf-mcp查詢以使用者token建立Supabase client（`supabase.auth.getUser()`），權杖audience檢查是否另需處理待確認。擬併入首頁效能改善（改production React、預先編譯JSX、鎖版本＋SRI）

# 2026-12-21

（12/22補記）

1. **前台數字延遲修正上線**：`/api/solutions`、`/api/stats`改為查詢方案時一併帶出公司（崇惟建議的left join），不再單獨抓整張`companies`；PR #8 merge（14:39，main `70a9906`），資料庫不需變更。Vercel Function Region由`iad1`（美國）改為`hnd1`（東京，與Supabase同區）
2. **首頁統計JSON**：與崇惟決定首頁數字改讀預先算好的JSON。Supabase Storage bucket `public-stats`建立，崇惟的排程每小時產生`home/stats.json`；前端改讀JSON的PR #10為Draft，未merge
3. **首頁改版C4.1、C5上線，C系列收尾**：C4.1（PR #9，全站改名ConsulGent、「AI評估」、顧問情境換正式插畫，16:20，main `6e03d52`）；C5（PR #11，熱門篩選移到找方案搜尋框下方，17:14，main `472e549`）。正式站確認：首頁讀取3秒以內，顯示2,247筆方案、733家廠商、85則案例
4. **「下架」重新定義**：PPC決定「下架」只屬於來源平台，方案本身沒有「已下架」狀態；重複與異常資料在ETL階段處理，不進前台。方案上架狀態由崇惟盤點，以其判定為準。現行程式的舊篩選條件尚未移除
5. **S表、C表資料不完整盤點**：前台方案2,247筆、所屬公司733家；補資料優先順序為①`region`由`city`推算 ②SME AI平台64筆補統編 ③`industry_category`238筆 ④`target_industry`590筆 ⑤官網→logo、簡介。尚未執行
6. **Airtable每週備份排程停用**：`Pcc329/airtable-backup`的workflow於10:11手動Disable（`disabled_manually`）；yml、執行紀錄、artifact皆保留，可恢復
7. **資料集展示頁評估**：參考Twinkle Hub台灣資料頁製作DEMO與提案；Free 50／Plus 200／Pro不限的筆數上限延至Q2（依12/16決策）

<details>
<summary>詳細：量測數據、根因、分類筆數、文件位置</summary>

- **延遲量測**（12/18修改前 → 12/21正式站）：`/api/solutions` 22.79秒→2.58秒；`/api/stats` 22.79秒→0.48秒；`session-check` 1.21秒→0.13秒
- **延遲根因**：12/18匯入後`companies`增為約3.6萬筆（12/21為36,419），兩支API以每頁1,000筆逐頁抓整張表（37次往返、逐次等待），且Vercel函式在美國、資料庫在東京；資料庫查詢本身平均50～500 ms，不是瓶頸
- **廠商數口徑**：首頁「提供廠商」改為「前台方案所屬、非暫停營業的公司」，由36,418變為733
- **Storage**：`public-stats`為公開讀取、上限1 MB、只允許`application/json`，只放彙總數字；寫入使用專用金鑰，由崇惟持有
- **`record_status`現有值對照新定義**（`solutions` 2,493筆）：正常1,013；臺灣雲市集平台停止服務1,184（153＋1,031）→平台層；重複資料5、資料異常25→ETL；公司歇業佐證13→公司層，處理方式待決；來源平台仍營運但已找不到方案253（已確認50、未確認203）→處理方式待決
- **舊條件`not like '已下架%'`待移除位置**：`api/solutions.js`、`api/stats.js`、`api/companies.js`、`_lib/company-search.js`、`sf-mcp`、前台狀態標示、匯出
- **C表`region`**：缺53家，其中43家有`city`可直接推算
- **Airtable備份**：12/13、12/20兩次執行失敗，原因`401 Unauthorized`（token已失效）；最終備份為12/06，artifact `airtable-backup-47610796351`約2.1 MB
- **文件**：Project `claude/診斷_前台數字延遲_2026-12-18.md`、`claude/codex_spec_api_solution_company_join_2026-12-21.md`、`claude/規格_首頁統計JSON_Storage_2026-12-21.md`、`claude/codex_spec_home_stats_json_2026-12-21.md`、`claude/codex_spec_home_c5_2026-12-21.md`、`claude/盤點_SC表資料不完整_2026-12-21.md`、`claude/紀錄_Airtable備份排程停用_2026-12-21.md`、`claude/提案_資料集展示頁與分級筆數上限_2026-12-21.md`

</details>

8. **待辦**：253筆與13筆的處理方式；無名稱空殼方案26筆由崇惟封存後刪除（先處理`solution_reviews`關聯25筆）；`api/companies.js`仍分頁抓整張`companies_with_counts`，另案處理；Airtable最終備份下載存檔、刪除repo內失效的secret；C4.2；main分支保護設定

# 2026-12-22

1. **前台數字延遲結案**（10:11）：`/api/solutions` 22.79秒→2.58秒。首頁統計JSON的SQL先維持現狀（`home/stats.json`：方案2,492、AI方案987、近30天新增132、公司772、案例85、來源11）
2. **PR #10複查**：與最新main（含C5）可自動合併，合併後完整測試864／864通過；待Preview驗收後merge
3. **PR #12（Draft）**：`vercel.json`加`"regions": ["hnd1"]`，`docs/deployment.md`、`docs/db/AI_DB_GUIDE.md`補region與`public-stats`說明；完整測試853／853通過，網站行為不變
4. **資料集展示頁暫停**：排在檔案上傳功能之後；重啟順序為①定上架狀態欄位型別並由崇惟盤點 ②處理重複、異常30筆 ③建前台用view ④改UI
5. **檔案上傳功能**：交接清單完成，列出D1～D7待決事項（收檔格式、原檔是否保存、聯絡人、快篩問句、核准時`is_active`、上傳說明、PR #327處理方式）；實測版DEMO會實際呼叫AI抽取公司／方案／案例／獎項，並以唯讀方式比對SF資料庫，不寫入。畫面尚未驗收
6. **稅籍每日異動觀察**（崇惟更新財政部公司資料zip檔時發現）：以62/63為主業的公司，每天約±10家變動（歇業或新登記）。記錄作為未來資料洞察的依據

<details>
<summary>詳細：稅籍異動對照、可做的洞察、限制</summary>

- **對照**：1/30與12/2兩版母體（第1個行業代號為62/63）相隔306天，新增2,165（每日約7.1）、移除1,209（約4.0），異動合計3,374（約11.0），淨增加956（約3.1）。若±10家指新增＋移除合計，兩者相符
- **可做的洞察**：資服業每月淨增減、成長的細類與縣市、新公司存活時間、SF收錄廠商是否仍在營業。單日數量小，以月或季彙總；前提是逐日保留異動紀錄
- **限制**：「不在營業中名單」含停業、歇業、註銷，不等於歇業；`registry_status`只存最新狀態，查不到變動時間
- **建議（未決定）**：新增只增不改的異動紀錄表
- **待確認（崇惟）**：±10是合計、各約10或淨變動；觀察天數；歇業與新登記的判斷方式；每日檔案是否保留
- **文件**：Project `claude/紀錄_稅籍每日異動頻率_資料洞察_2026-12-22.md`、`claude/交接清單_前台數字延遲_2026-12-22.md`、`claude/交接清單_檔案上傳_2026-12-22.md`

</details>

7. **待辦**：PR #10、PR #12 Preview驗收與merge；檔案上傳D1～D7決策，之後開始P0離線實驗；向崇惟確認稅籍異動四項
