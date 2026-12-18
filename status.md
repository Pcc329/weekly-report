## 待追蹤事項

### P0
| 項目 | 分類 | 執行人 | 決策人 | 預計時間 | 狀態 |
|---|---|---|---|---|---|
| ~~（目前無P0項目）~~ | — | — | — | — | 11/13：MCP v1.3（11/06上線）移出P0，紀錄見`status/status_20261102-1106.md`、`status/status_20261109-1113.md` **11/20**：試營運時程表移至P1 |

### P1
| 項目 | 分類 | 執行人 | 決策人 | 預計時間 | 狀態 |
|---|---|---|---|---|---|
| 試營運路線規劃：UI改版→帳號IAM→計量→計價＋金流（原P0「跨中心試行→全院試營運時程表，寄組長」） | 專案管理 | Patrick | Alex | — | 11/16組長簡報後以LINE交辦（見當日）：本週寄出時程規劃；排程項目①介面調整（參考Twinkle Hub）②帳戶（IAM）＋付費扣款商模；組長提議增加人力。Claude已擬草案：四階段（準備115/11–12、跨中心試行116/Q1、商模驗證116/Q2、全院試營運116/Q3起），每階段設進入下一階段的關卡條件；順序IAM→計量→計價→金流，試行期不收費只計量。**待PPC回答**：試行的1～2個中心、付費對象（院內轉撥／院外金流／待主任確認）、人力需求（建議全端工程師1、資料維運助理1）。**11/16晚**：付費扣款模式整理為流程圖（`SF_付費扣款模式_20261116.png`）：計量（每帳號使用量紀錄）列為必要條件、不需選擇；模式A院內點數扣抵、B編入委辦計畫預算、C對外收費、D廠商付費曝光（不建議，影響中立性）。**11/17 17:00 kick-off會議（組長、竺瑩）結論**：①希望串接金流付款——PPC判斷必要但非首要，前提為帳號→計量；收費對象（院內／院外）未定 ②首頁UI DEMO通過，首頁上方加入問答教學（參考他平台的示範對話），桌機與手機第一眼須同時看到教學與搜尋框 ③新增PM資料上傳功能（文字、圖片）→資料湖→AI校正→審核→寫入Supabase，目的為提高院內PM使用資料庫的誘因；審核者為super（PPC）＋指定admin。三項另列P1／P2。時程表與會後確認信依PPC決定暫緩，待需求收斂後依結論更新 **11/19–20**：依PPC決定先做出成果再與組長確認——改名小修PR #314於11/20上線，首頁問答教學DEMO 11/20起製作；11/19工作坊將最小可收費商模定為「販售輔導」（見當日），與金流需求一併帶去與組長確認 **11/20**：PPC決定自P0移至P1——試行中心、收費對象（院內／院外）、院內帳號串接方式皆未確定，留在P0無法解決。改以路線圖追蹤：UI改版（問答教學待做）→帳號IAM（關鍵路徑；計量、金流、PM資料上傳審核角色皆依賴）→計量→計價＋金流；院內帳號串接因跨單位詢問在無成果、無長官指示時不易得到回應，採先自建IAM MVP（身分與角色分開、以院內email為對應鍵、計量從第一天記錄），以使用數據爭取指示後再推動串接。設計筆記存Project `claude/design_iam_upload_mvp_2026-11-20.md` **11/24**：UI改版第一步（首頁問答教學PR-1）11/23已上線；帳號IAM決策D1～D8定案、P1資料表已於正式站建立，進度改記於「帳號系統（IAM）」列 **11/25**：帳號IAM完成P2程式（PR #319，Preview實測通過）與申請制（PR #320）；切換日不綁原訂12/1，以功能完成為準，見帳號系統列 **11/26**：帳號IAM的帳號申請（#320）、帳號選單（#322）已併入#319分支；導覽列改為右上角統一選單（PR #323，Preview待驗收），見帳號系統列 **11/27**：統一選單PR #323 Preview驗收通過、併入#319分支；#319分支已含個人登入、申請制、帳號選單、統一選單，下一步為切換日 **12/07**：定價簡報的「2027年3月網路銷售上線」與11月路線草案（2027 Q1跨中心試行、Q2商模驗證）不同，待主任定調後擇一 **12/08**：UI改版第二步首頁改版A（組長原型色系、主視覺版面、名稱「顧問智援」、標誌1B）上線，PR #328→main `1fb927a`；B（top bar）、C（首頁區塊＋頁尾）依序進行，進度記於首頁改版列 |
| PR #156（API身分驗證Phase2）~~已就緒~~ 分支已過期，~~待復工決策~~ 11/18已關閉、分支保留 | 資安 | Patrick | Patrick | — | ~~規格/實作/審查皆已完成，PPC決定延後……狀態為「準備階段」：下次重啟工作時只需決定直接merge、或先調整後再上線，不需要重新規劃/重新審查~~ **10/5更正**：分支落後main（缺#173／#174／#199／#200／#201／#202），已不能直接merge；PPC決定短期不merge、保留紀錄。復工須先rebase跟上main並**重新審查**。13組帳號仍有效。⚠️「API身分驗證」仍是最高優先、尚未解決的資安項目。10/14看板SOL-6（公開Issue #179）標題改泛稱「資安加固項目D」。**10/15**：聯絡資訊卡開放email／手機後（PR #257），全站共用`SITE_PASSWORD`（session 7天、無個別帳號、無存取紀錄）成為聯絡資料唯一的存取控制，此項重要性提高。**11/10更正與連結**：檢視MCP試用回饋時查`api/`，除`stats.js`、`auth.js`、`csp-report.js`外皆經`requireAuth`（全站共用密碼session），前台並非無驗證；缺的是個人帳號、存取紀錄與額度——持有共用密碼者可整批取得且無法追溯。列為MCP整合路線圖第8項（前台個人帳號），與本列為同一工作，復工時程待組長決定 **11/11**：院長簡報將「網站改為個人帳號登入（取代共用密碼）」列為開放全院前提，安全期限116/3底（階段二），前提為與資訊單位確定院內帳號串接方式 **11/18**：正式重寫git歷史前須無開著的PR，PR #156以「Close with comment」關閉（未merge），分支`feat/api-auth-phase2-personal-login-2026-09-15`保留（重寫後hash已變），帳號系統設計（P1）時評估沿用；關閉時未按Delete branch **11/24**：IAM決策D1不沿用本分支的自建`users`表（改用Supabase Auth，與MCP共用`auth.users`）；本分支建立的`public.users`（13筆、含密碼雜湊、無email欄位）已收回`anon`／`authenticated`全部權限（RLS已開、0條policy，判定未外洩），IAM上線後刪除。本列待IAM P4完成後結案 **11/25**：確認舊`public.users` 13筆為雲端商務組同仁（含PPC、組長Alex）；改為同仁自行申請＋super核准，不再由super逐一重建；Alex沿用既有MCP帳號 |
| weekly-report為public repo，status.md含資安處理細節 | 資安 | Patrick | Patrick | — | 9/24發現；9/29已評估三個方向（private+付費/改寫法/換平台加密碼），PPC確認「必須記錄細節」排除改寫法，其餘兩個方向暫緩，優先度讓給看板功能，待之後有餘裕再處理 **11/18**：公開repo敏感資料清理事件記錄於本檔時，不寫金鑰片段、token ID與外洩檔案名稱，只記數量、類型與處理結果 |
| 資料海巡稽核頻率制度化：每週輕量檢查＋每月完整稽核 | 資料品質 | Patrick | Patrick | 每週五 | 9/29定案；9/30產出SOP v3（第七節稽核節奏、第十節比對方法與陷阱，並更正一處成因錯誤）與稽核log（補登9/21、新增9/30段落、每週檢查基準表），~~待上傳`sop/`目錄~~ 10/1已確認上傳（SOP含v3與逐筆驗證範例、稽核log含任務C結果，根目錄誤放的副本已移除）；首次例行輕量檢查排10/2（五）；10/9因休假未做，本週補；**10/14補做第二次例行檢查**（瀏覽器，只讀取）：新創嚴選+1、農業雲市集+2，兩者觸發提前完整稽核（另列P1），詳見當日。**11/02**：10/23、10/30兩次漏做（忙於簡報與輸出功能，非耗時所致）；11/02補做輕量檢查（Chrome唯讀，5分鐘）：9來源皆存活，5個觸發提前完整稽核；政府軟體採購網套裝軟體−3依本表例外不觸發（子集不可比）。同日完成四來源完整稽核（見當日段落），新基準：新創151、農業數位館67、SME AI 265、工業館雲端111／AI工具庫193／Lite 201。**11/06週輕量檢查**（Chrome唯讀）：新創152（+1）、SME AI 267（+2）、工業館AI工具庫201（+8）、Lite 210（+9）觸發完整稽核（另列P1）；農業兩館、工業館雲端、新北無變動；商服專區憑證錯誤、政府軟體採購網網址錯誤，兩者未讀到（另列P1） **11/23補做11/13平台端＋11/20**（Chrome唯讀）：新創156、SME AI 269、工業館AI工具庫208→210（擷取時）、Lite 225，四頁啟動完整稽核並同日寫入（見當日與稽核log）；農業兩館、工業館雲端、新北無變動；政府軟體採購網以`data_sources` SRC-006網址（`gsmarket.adi.gov.tw/portal/`）讀取成功；商服專區憑證錯誤連續兩次，改看商發署公告頁，無新名單。新基準：新創156、SME AI 269、工業館111／210／225 **11/27**：每週輕量檢查前段由Claude以Claude in Chrome工具執行（每步需PPC允許），政府軟體採購網、新北經發局兩項改由PPC交給Chrome側邊欄的Claude in Chrome自行完成並回報（唯讀、不需逐步允許）；PPC決定之後每週輕量檢查改用此方式，指令範本加入臺灣雲市集月度確認與智慧雨林擴散案2個廠商網址存活檢查（見P2） **12/04**：第七次輕量檢查（10項存活）＋同日完整稽核數位館與新創嚴選；數位館8筆寫入已下架（詳見`sop/freshness-audit-log.md` 2026-12-04段落）。工業館三頁（+4／+5持續觸發）與SME AI（回到269，11/27觸發未結）併入**12/18月度完整稽核** **12/18**：週輕量檢查自本週起暫停，改由崇惟自動化（資料更新ETL）；12/18月度完整稽核未執行，工業館三頁與SME AI未結觸發一併移交 |
| 農業雲市集AI館：徽章兩館分組（PR #299）、資料來源頁（PR待建）、9筆搬移SQL | 後端 | Patrick | Patrick | 資料來源頁PR部署當日 | 11/02開立（任務包`codex_task_20261102_program_group.zip`）。**11/03**：PR #299（`4028dd0`，squash merge為`7e99cfd`）上線——`PROGRAM_EVIDENCE_SOURCES`加「農業雲市集-AI館」、同一公司兩館都有時`pgList`合併為「農業雲市集」（只有單館時維持原名）。Claude獨立驗證：等價測試檔SHA-256 `7184dc0e…`未變、完整clone重跑284／0；Preview回歸4家（中華電信對照、悠由、凌聚、智食良果）與正式站相同；Preview部署`6yvp9xxbq`確認為`4028dd0`。發現第三個讀者`public/sources.html`：SQL後AI館9筆不計入任何卡片，未分類說明會寫成「尚未設定方案來源」。**決定（選項B）**：SQL延至資料來源頁修正部署當日執行，不與#299同日（#299在無AI館資料時不觸發，Preview已證明）。資料來源頁：分支`codex/sources-agri-ai`（base `7e99cfd`、commit `8f63122`，288／288）。**待**：push→建PR→審查→merge→部署→執行`agri_ai_move_20261102.sql`→驗證（數位館84、AI館9、未分類筆數與執行前相同、悠由「跨2種：臺灣雲市集、農業雲市集」） **12/04**：9筆搬館方案以Content編號確認為SOL-1386、1394、1400、1405、1410、1426、1432、1448、1463（已補入稽核log基準表）；搬移SQL仍未執行，資料庫仍標數位館 |
| 四頁完整稽核（11/27週輕量檢查觸發） | 資料品質 | Patrick | — | 下週 | 11/27輕量檢查：新創嚴選網171（基準156，**+15**；API最新一筆`create_at`為11/26）、SME AI平台268（第17頁12張、第18頁0張，基準269，**−1**）、工業館AI工具庫方案212／18頁（基準210，**+2**）、AI工具庫Lite 227／19頁（基準225，**+2**）。淨值可能同時含新增與消失，須逐筆比對；新上架為收錄候選、不自動寫入。新創嚴選優先。完整清單擷取擬交Claude in Chrome，比對與寫入SQL由Claude產出、本機模擬後PPC執行 |
| 週輕量檢查讀不到：商業服務業專區、政府軟體採購網 | 資料品質 | Patrick | — | 下週五前 | 11/06：商服`smebiz.org.tw`於Chrome Claude顯示憑證錯誤（未略過警告，屬正確處置），待PPC以一般瀏覽器確認；政府軟體採購網因基準表只記「導向`/portal/`」無完整網址，Claude推測`gsp.gov.tw`為不存在網域（NXDOMAIN），非網站失效。以`select * from public.data_sources`查正確網址後補入稽核log基準表 **11/23**：政府軟體採購網結案——`data_sources` SRC-006網址讀取成功，已補入稽核log基準表。商服`smebiz.org.tw`憑證錯誤連續兩次（Chrome未略過），改看商發署`aoc.gov.tw/publicList/2`取得公告；仍待PPC以一般瀏覽器確認是否為對方憑證問題 |
| 205筆上架方案無`company_id` | 資料品質 | Patrick | — | — | 延續P2既有列（10/2發現，10/14、10/15、11/02陸續補充個案，已加刪除線併入本列）；11/06 VERIFY 05量化（`company_id is null`且未下架，205筆），並確認會使MCP但書缺值計數灌水。違反「方案必屬於某公司」原則；逐筆對應公司，對不上者標示，清完後評估`solutions.company_id`加`NOT NULL`（另列P2）。11/09：Airtable匯出中已有219筆方案無`company_id`，問題早於遷移（原始匯入即無對應公司）。**11/10**：建榮MCP試用時推薦的`SOL-MOE-0509` Vector AI（雲市集工業館）即屬此類；列MCP整合路線圖軌道二第7項（回饋B3），為v1.5.0 `search_cases`前置。S3孤兒檢查（`LEFT JOIN … IS NULL`）只抓「有填但對不到」，抓不到null **11/23**：完整稽核補入新創2筆（同公司已有id）。SME AI 64筆正常方案無公司，官網卡片皆有公司名稱，已整理對照表；部分公司可能不在`companies`，需GCIS查統編建檔，屬ETL工作量 |
| 新來源評估（數產署／經濟部近兩月計畫） | 資料品質 | Patrick | Patrick | — | 11/10搜尋盤點：①電商AI Agent應用驗證（數產署委資策會數轉院，每案80萬、9/1～11/30執行、計畫書保密、案例去識別化）——**暫緩**：屬甄選驗證計畫非上架方案，去識別化案例不符案例收錄標準第5條；窗口王先生、林先生（email不列於公開文件） ②智慧雨林智慧商業服務領域（經濟部商業發展署，36案）——示範案、主題案名稱為專案**不做**；擴散案17家試點完成（見下列） ③電子簽章解決方案服務能量登錄（約10家，115/5/29更新）——待確認`gov_registrations`是否已含電簽類別 ④AI創新服務研發補助、AI領航智慧服務代理人推動計畫（9/21公告）——**追蹤**核定名單 ⑤AI算力、AI新創投資、AI花園僅公司名單——不收。PPC原則：補助／甄選計畫名單不等於方案，不為收錄而新建資料表；**方案收錄須有廠商官網之正式產品頁，新聞、報導、計畫成果宣傳不作為收錄依據**（11/10） |
| 全站流量限制（搜尋、AI問答） | 資安 | Codex | Patrick | 115/12底 | 11/11院長簡報階段一項目。現況僅`api/feedback`有IP限流（每分鐘3次）；擴及全站需跨伺服器共用計數儲存。目的：防大量抓取、防AI問答費用異常 |
| 旅宿業SIG方案地圖（12/1成果交流會前），作為跨中心試行第一案 | 外部協作 | Patrick | Alex | 12/1前 | 11/16提案（見當日）：SF現行上架「旅宿」24家／36筆、「飯店」17家／19筆（兩者重疊）；SIG 7家實證業者中6家已收錄（名單見內部紀錄）。缺口：多家來自資策會產業調查的廠商縣市、資本額、稅籍為空；實證方案依收錄原則不匯入SF。**待**：PPC決定是否進行、與分項1-3團隊洽談 |
| 公開repo敏感資料清理：金鑰作廢、移除PDF、重寫git歷史、GitHub快取清除 | 資安 | Patrick | Patrick | — | 11/17稽核：`solution-finder`為公開repo，歷史中有2026-04-23～24寫在前端HTML的API金鑰6把（Anthropic 4、Airtable 2），根目錄有2份含第三方企業與聯絡人資訊的範例PDF（2026-08-07起）。GitHub secret scanning於4/23–24即已偵測6筆並標示Public leak（證實當時repo已公開），但未被處理。**處理結果**：①金鑰：Anthropic 4把後台已不存在（信箱無自動停用通知，刪除日期不明）；Airtable 1把已不存在、1把（唯讀，可讀Airtable主base）仍有效，**11/17 14:30刪除**；Vercel現用金鑰皆不在名單；6筆警示以Revoked關閉並留言；Secret Protection與Push protection確認開啟 ②PR #312移除2份PDF、`.gitignore`加`/*.pdf`（11/17 merge，重寫後`e7599e6`）③歷史重寫：11/17本機mirror演練（commits 827→825、金鑰10→0、PDF 4→0、`REMOVED_`標記18）；11/18 Codex於新mirror準備並驗證，PPC親自force push（見當日）④`refs/pull/*`（214個PR）仍指向舊歷史，11/18 Claude實測仍可取得舊資料，須GitHub Support清除——Virtual Agent兩次回覆無法辨識、第三次觸發rate limit，**待重試或改用一般表單**。Fork 0。**待**：GitHub Support完成後，以舊commit網址驗證為404；Airtable token影響評估另列 |
| Airtable token外洩影響評估：是否向組長報告 | 資安 | Patrick | Alex | — | 11/17：外洩的唯讀token自2026-04-24至11/17有效，期間repo為公開，可讀取Airtable主base全部紀錄；Airtable非Enterprise方案無讀取紀錄，無法確認是否被讀取，只能保守假設已被讀過。**待PPC確認**：該base的Contacts表是否含個人姓名、手機、個人email；若含個資，建議向組長報告，通報與否由組織決定 **12/10**：Airtable後台Personal access tokens全數刪除（4把，含Colab notebook內寫死者），清單為空；Colab Secrets的Airtable token一併刪除；兩個repo程式碼確認無Airtable token引用。Airtable正式退場（訂閱12/1停止）；影響評估（是否報告組長）仍待PPC確認 |
| 帳號系統（IAM）：~~設計~~ ~~決策定案、P1資料表已建立~~ ~~P2程式＋申請制PR待merge~~ ~~#320、#322已併入#319分支；統一選單PR #323待驗收~~ ~~#320、#322、#323已併入#319分支（`e67b30e`），待切換日~~ 12/01正式上線（#319 `a4241a4`→#324 `b032f1a`→#325 `4c26875`），12/8關閉共用密碼 | 資安 | Patrick | Alex | ~~11/20初稿~~ ~~P2規格待寫~~ ~~切換日待定~~ 12/01上線；12/8關共用密碼 | 金流與PM資料上傳的共同前提。角色三層：super（PPC）、admin（PPC指定）、一般使用者。可沿用已關閉PR #156的分支（個人帳號登入）。帳號上線後，主題切換建議收進帳號選單；右上角現況僅「更多功能」，未放帳號佔位 **11/24決策（PPC「照建議」＋兩項修訂）**：D1 Supabase Auth（與MCP共用`auth.users`；不復活PR #156自建表）；D2 super建帳號＋臨時密碼、首次登入強制改密碼、不寄信（Supabase內建寄信每小時2封且只寄專案成員，magic link需院內SMTP或DNS設定，皆需IT配合，暫緩）；D3只限`@iii.org.tw`，外部人員個別核准（`is_external`）；D4角色`super`／`admin`／`user`；D5**修訂**：共用密碼由並行2～4週改為**一次切換**——原則為每次使用都能追到人，切換前建好全部帳號、公告切換日；程式保留共用密碼作緊急開關、預設關閉（`SHARED_PASSWORD_ENABLED=false`）；D6第一版計量AI呼叫（`api/claude.js`、`api/ask.js`、`api/manufacturing-analyze.js`、`api/manufacturing-recommend.js`）與查看聯絡資料（`api/company-detail.js`），登入頁加使用紀錄告知；D7舊`public.users` 13筆（雲端商務組同仁）由PPC提供email對照後在Supabase Auth重建，舊臨時密碼全部作廢；D8**新增**：啟用帳號上限30人，資料庫觸發器強制、停權不佔名額、調高須另寫migration（依據NIST SP 800-53 AC-2帳號建立須事前核准、最小權限等，見設計筆記六之二）。停權即時性：session改為`v2.到期.userUUID.HMAC`，每次請求查`is_active`（快取60秒，停權0～60秒內生效）；緊急時輪替`SESSION_SECRET`全員登出。設計筆記Project `claude/design_iam_mvp_2026-11-24.md`。**11/24 P1完成**：`migrations/20261124_iam_p1_user_roles_usage_logs.sql`（單一交易、前置檢查＋交易內自檢）於正式站執行成功——新建`public.user_roles`（`user_id`→`auth.users` on delete cascade、`email`小寫唯一、`role` check三級、`center`、`is_active`、`must_change_password`、`is_external`、`note`；約束`user_roles_email_domain`：非外部人員須`@iii.org.tw`；觸發器`user_roles_enforce_cap`上限30、以`pg_advisory_xact_lock`序列化）、`public.usage_logs`（`auth_method`／`action`受控值、`detail jsonb`、`ip_hash`；約束`usage_logs_user_method`：`auth_method=user`若且唯若`user_id`非空）；`contact_access_logs`新增`user_id`（on delete set null）＋索引。兩表RLS開、無policy，公開角色無權限；service_role僅`user_roles` SELECT／UPDATE、`usage_logs` SELECT／INSERT（append-only）。交易外驗證：RLS兩表true、公開角色（無）、`contact_access_logs` 18筆（11:54查詢為17筆；新增1筆時間15:58:21＋08，早於P1執行，交易內自檢執行前後筆數相同）。執行前本機模擬：第31個帳號被擋、停權後可補、恢復至31被擋、改其他欄位不受影響、重跑被前置檢查擋下。**待辦**：P2（Codex）登入／改密碼API、閘門改版與使用紀錄告知、v2 session與60秒停權快取、5支API計量、共用密碼緊急開關；P2會刻意改動行為等價測試基準，需逐項確認後更新。P3 PPC建立帳號（super本人＋12位同仁，須準備email）。P4切換日：關閉共用密碼、刪除`public.users`、移除Project中的舊帳號臨時密碼檔。30人上限的擴編準則待訂。可選：Claude Console設定月支出上限（目前自動儲值低於US$5補到US$20） **11/25 P2**：規格決策E1（授權修改`AGENTS.md`禁區`api/solutions.js`、`api/claude.js`、`api/ask.js`的指定行）、E2（密碼最短8碼，PPC決定；低於NIST SP 800-63B-4單因子15碼，以限流＋24項常見密碼黑名單補償）、E3（自行限流：同IP每60秒20次——院內共用對外IP；同帳號連續失敗5次鎖15分鐘——Supabase Auth以呼叫端IP限流，呼叫端為Vercel，所有使用者共用額度）、E4（計量只記時間、帳號、功能、成功與否，不記查詢文字）、E5（平台盤點儀表板`DASH_PASSWORD`不在範圍）。~~PR #319~~ 已完成review：29檔，`requireAuth`改async（漏寫`await`會讓Promise恆真而完全不驗證，加靜態守門：業務10處＋`api/auth.js` 2處＝12處皆須await）；測試483→617全過，Claude於Linux/Node 22獨立重跑617/617。Codex提出兩項規格補正並經PPC確認：守門總數10→12；Supabase password grant 429／5xx回503且不計失敗（避免切換日多人同時登入撞Supabase限流被誤鎖）。**11/25 P3／D3**：建第一個帳號時，前置檢查擋下`isd4.biz`——為院內正式備用網域（非正式專案人力、iii備用信箱），PPC只有isd4.biz信箱；D3修訂為`@iii.org.tw`或`@isd4.biz`（`migrations/20261125_iam_d3_domain_isd4.sql`）。帳號：PPC（super，isd4.biz）、Alex（admin，沿用MCP帳號）；魏梓廷預定admin。**11/25 Preview實測**（PR #319 Preview）：新閘門＋使用紀錄告知、無共用密碼入口；臨時密碼登入→強制改密碼→新密碼登入；AI搜尋2次＋查看聯絡資訊1次，`usage_logs` 3筆皆`auth_method=user`且有帳號、`detail`無查詢文字；停權15:09:53，60秒後重新整理被踢回閘門，正確密碼登入顯示「帳號未啟用」；恢復後立即可登入（登入強制重查不走快取）。**11/25 D2修訂為申請制**（S1～S4）：同仁於閘門自行申請（姓名、院內email、自設密碼），建立後未啟用；PPC以Teams與本人確認後以SQL啟用；Supabase公開註冊不開放，申請經伺服器以Admin API建立；同IP每60分鐘5次、待核准上限20（DB觸發器）。`migrations/20261125_iam_signup_request.sql`：新增`signup_source`（super／self）、`approved_at`（啟用時觸發器自動寫入）、約束`user_roles_self_pending`、觸發器`user_roles_signup_guard`、`service_role`加INSERT。~~PR #320~~ 已完成review（base為#319分支）：14檔，禁區零變更，測試617→694全過，Claude獨立重跑694/694；Codex補正：只有`email_exists`／`user_already_exists`回409，其他422回400。**待辦**：PR #320 Preview實測→merge進#319分支→同仁申請與核准→切換日merge #319（切換日當天同仁未核准前無法登入，公告方式或暫開`SHARED_PASSWORD_ENABLED`緩衝待定）；Supabase密碼最短長度改8（未確認）；Supabase公開註冊是否關閉（先確認MCP新使用者加入方式） **11/26**：PR #320 Preview實測A～G通過（拋棄式測試帳號：非院內網域被擋、送出申請、審核中登入顯示pending訊息、SQL核准`returning` 1列且`approved_at`由觸發器寫入、核准後登入不需改密碼、重複申請409），squash進#319分支`ed95ac3`。帳號選單（M1～M6，PR #322）：左下角浮動按鈕，含目前登入、主動變更密碼（可取消）、登出；Preview 8項通過，squash進#319分支`0ca5a46`。PPC決定最終樣式為右上角統一選單（U1～U6，漢堡＋頭像，帳號與功能連結合一，PR #323），左下角按鈕僅保留給無導覽列的`feedback.html`。刪除測試帳號時發現`usage_logs`約束與`on delete set null`矛盾，有使用紀錄的帳號無法刪除，已修正（見當日）。**待辦**：PR #323 Preview實測→merge進#319分支→同仁申請與核准→切換日merge #319（公告方式待定：A切換當天申請／B暫開`SHARED_PASSWORD_ENABLED`／C切換前以Preview申請）；Supabase密碼最短長度改8（未確認）；Supabase公開註冊是否關閉；今日修正SQL存入`migrations/` **11/27**：PR #323 Preview驗收（PPC帳號）：首頁、資料來源、知識庫、方案探索、比較、策略指南右上角「☰＋頭像」、無左下角按鈕；帳號區、功能4連結、帳號操作；點外部／Esc關閉；首頁搜尋→回首頁帳號區不重複；變更密碼→取消；登出後只剩☰、頭像清空；`feedback.html`為左下角備援；首頁問答3組淡色底與編號；手機440寬選單不超出；比較列與選單互不遮擋。`diagnosis.html`因`vercel.json`永久轉址至`/manufacturing.html`，畫面無法驗收（由`global-nav.test.mjs`涵蓋）。squash進#319分支`e67b30e`，tree與審查版`858aa0c`相同；main仍為`c0dfc2d`。頭像約1秒後出現（`session-check`往返；登入cookie為HttpOnly，前端無法自行讀取身分），PPC決定另開小PR改善（見P2）。**待辦**：切換日公告方式（A／B／C）與公告文字→同仁申請與核准→切換日merge #319；Supabase密碼最短長度改8（未確認）；Supabase公開註冊是否關閉；11/26修正SQL存入`migrations/` **12/01**：上線，採共用密碼與個人帳號雙軌一週（`SHARED_PASSWORD_ENABLED=true`）；同日追加#324新密碼限可列印ASCII、#325送出按鈕回饋，細節見當日。剩餘待辦：12/8關閉共用密碼；Supabase密碼最短長度、公開註冊設定仍未確認 |
| PM資料上傳功能MVP（kick-off③） | 後端 | Patrick | Alex | ~~下週起~~ ~~12/8關閉共用密碼後~~ ~~12/8–12/11規格、12/14–12/25實作~~ ~~12/8填寫格式、12/9追加migration、12/10–12/16 AI草稿池、12/17–12/30統編檢查與審核頁~~ 暫停（首頁改版C之後復工） | 11/17評估：上傳（文字、圖片）→資料湖→AI校正→審核→寫入Supabase。前提為帳號（追蹤上傳者）。風險與對策：①審核人力（super＋admin，需估每週量）②PM可能上傳含個資或機密的計畫文件——先訂可上傳／不可上傳規則，原始檔放獨立空間 ③AI校正結果先進暫存表，審核通過才寫正式表，誤核可追溯與還原 ④誘因待驗證（上傳換點數、PM案例被搜尋到），先問2～3位PM ⑤Supabase免費方案檔案空間有限，MVP先做文字版 **12/01**：帳號已上線；排在12/8關閉共用密碼之後，使用者皆為個人帳號才能記錄上傳者。設計稿Project `claude/design_iam_upload_mvp_2026-11-20.md` **12/04**：PPC決定上傳MVP先做、首頁改版v2排在之後（理由：kick-off③已承諾、不確定性高的先做以提早暴露風險；上傳讓PM有登入理由，計量數字可早點累積；首頁改版為前端、風險低、可預估）。規劃：12/8–12/11定案與規格（第一版收錄對象、審核人、可／不可上傳規則、比對代碼；暫存表與RLS先在本機模擬Supabase測試）；12/14–12/25以2～3個PR實作（①暫存表＋上傳API＋上傳頁 ②統編檢查碼與資料庫比對代碼 ③審核頁＋通過後寫入正式表）。工商登記比對、圖片上傳、AI校正不在MVP。變數：主任交辦的稅籍／landscape後續若要求年底前產出，上傳時程順延 **12/07**：待決定事項增列第四項「上傳資料將來可否用於對外販售」（12/04對外銷售規劃信件後提出；上傳時取得用途同意的成本遠低於事後補），與收錄對象、審核人、可／不可上傳規則一起整理成選擇題 **12/07下午**：決策（方案＋案例；super＋admin審核，admin不審自己的、新建公司限super；只收公開資訊；對外用途逐筆勾選，正式表加`external_use`、既有資料預設`unconfirmed`；案例關係類型上傳只開放媒合案例／客戶案例）。PR①已執行（`migrations/20261207_upload_submissions.sql`，PR #326→`0de85cc`）。PR②上傳API＋上傳頁 PR #327（`99c68d7`，912/912）Preview驗收發現填寫錯誤，未merge。PPC改為AI抽取→草稿池→上傳者確認→送審→審核，PR #327疊加繼續；設計稿Project `claude/design_upload_ai_draft_2026-12-07.md`、審核標準`claude/upload_review_standard_v0_2026-12-07.md` **12/08**：暫停，改做首頁改版A＋B＋C；PR #327（`99c68d7`）停在分支`feat/upload-mvp-pr2-submit-2026-12-08`未merge，Preview測試資料（上傳編號1、2）保留。《上傳欄位填寫格式v1》、追加migration未開始；復工時程排在首頁改版C之後 |
| 測試寫死重寫前commit hash（4檔5項失敗） | 測試 | Codex | Patrick | — | 11/19 PR #314全套測試301／304＋SF MCP 96／98，5項失敗：測試以`git show <hash>:檔案`讀取舊版程式比對，而這些hash在11/18重寫後已不存在——`company-search`（`d392cbc`，1項）、`contact-access-log`（`4d47b89`，1項）、`supabase-read-equivalence`（`a64548b`，1項）、`sf-mcp-v1-2`（`a91e900`，2項）。Claude於`9f9b196`（不含#314）重跑，同樣失敗，確認與#314無關。修正方向：以commit標題＋日期找出重寫後對應的hash替換；驗證時須在修正前失敗、修正後通過 **11/23**：PR #315全套測試再次確認5項；其中contact-access-log、supabase-read-equivalence兩檔為**載入階段失敗**，檔內其餘測試全部未執行、統計上只算1項，等於`api/company-detail.js`、`api/solutions.js`的保護目前失效。優先度提高，PR-1後處理 |
| 首頁問答教學PR-2／PR-3 | 前端 | Codex | Patrick | — | PR-2：導覽列直接攤開7頁、預留登入位置；首頁下方原統計列（2,251／1,103／2）與新膠囊數字重複，一併整理。PR-3：資料來源區塊、「換你問問看」；`sources.html`數字寫死且過期（總數2,443、新北36、臺灣雲市集1,226，資料庫為2,489／56／1,222），PR-1新增兩個連到該頁的入口後落差明顯，改即時讀取 **11/26**：導覽列改為右上角統一選單（漢堡＋頭像，含帳號區與4個功能連結，PR #323），不採「攤開7頁」；首頁問答示範3組加淡色底與「問答1／2／3」小標，併入PR #323。PR-2剩餘：首頁統計列與膠囊數字重複的整理 **11/27**：PR #323 Preview驗收通過、併入#319分支（隨切換日上線） **12/08**：PR #328 Preview確認`sources.html`在`/api/stats`回應前先顯示寫死數字（總數2,443、臺灣雲市集1,226、農業AI館9），回應後才換成即時值（2,243、1,031、0）；截到載入前畫面會得到過期數字。擬改為載入前顯示「—」，未排程 |
| ~~12/8~~ 12/9關閉共用密碼 | 資安 | Patrick | — | ~~12/8（一）~~ 12/9（三） | Vercel環境變數`SHARED_PASSWORD_ENABLED`（Config類型，非Secret）改為`false`→Redeploy→確認登入頁「使用共用密碼登入」消失。`_lib/auth.js`的`requireAuth`以`identity?.method === 'shared' && sharedLoginEnabled()`判斷，開關關閉後已登入的共用密碼session也會被拒絕；`sharedLoginEnabled()`為`=== 'true'`嚴格比對，值錯誤時預設關閉 **12/07**：原寫「12/8（一）」星期有誤（12/8為週二）。同日三次調整：先決定並行、不主動關（帳號數少）→改為條件式（啟用12個或跨中心試行前）→定案12/9（三）關閉。理由：12/01通知信已公告並行一週；共用密碼可用期間沒有申請誘因。12/07寄全員通知信。當天步驟：先核准待處理申請→`false`→Redeploy→驗證共用密碼無法登入、個人帳號可登入；異常時改回`true`再Redeploy **12/10**：`usage_logs`近7天`user` 19次、`shared` 0次 **12/11**：尚未關閉（正式站登入框仍顯示「使用共用密碼登入」），新日期待定 |
| 同仁帳號申請與核准 | 專案管理 | Patrick | — | ~~12/8前~~ 12/9前 | 12/01通知信寄出（12人，另以回信補充密碼字元規則）；待核准清單：`select email, note, created_at from public.user_roles where signup_source = 'self' and approved_at is null and is_active = false`；核准：`update public.user_roles set is_active = true where email = ... and signup_source = 'self' and approved_at is null returning email, is_active, approved_at`。12/01核准1人（`approved_at` 09:17:37 UTC）。12/01晚間：至維（申請信箱`juliushuang@isd4.biz`）、永強確認皆已啟用 **12/07**：`user_roles`啟用7個（super建立4：patchang、lee8、carrie、dustinwei；自行申請3：juliushuang、kyc、angietsao，angietsao核准於12/04 08:29:02 UTC），待核准0（`where is_active = false and approved_at is null`）；尚未申請6人。Auth清單`Last sign in`為空：kyc、dustinwei、angietsao |
| 主任交辦：~~MIC資服調查議題分群（拓展海外先行）~~ 12/02改為資服業者母體更新與盤點 | 專案管理 | Patrick | Carrie | ~~12/3會議；12/7 v0~~ 12/3交付（已寄出） | 11/30規劃草案v0（PDF 5頁）與信件寄出；12/01兩年原始資料於本機去識別化、2026樣本海外四分群（見當日）。**待**：下載data.gov.tw「公司登記（依營業項目別）－國際貿易業」（dataset 45647），與稅籍62/63主業17,135家比對（定義D3），於本機以MIC Q11計算precision／recall **12/02**：主任指示先觀望（MIC也在整理業者資料並討論細分類），議題分群、D3比對、12/7 v0暫緩。改做稅籍更新（17,135→18,091筆，總機構17,763家）、盤點與範圍口徑四選項，產出Excel名單、報告、簡報（見當日）。**待**：12/3寄出；分類架構確定後再銜接 **12/03**：已書面交付（手機閱讀版、完整簡報），並以選擇題請示三件事。**待**：主任回覆 **12/16**：母體更新SOP v0與程式`registry_update.py`（以模擬資料測7種情況通過，尚未用1/30、12/2原始檔實跑）、母體表`registry_companies`建表SQL；組長來信：資服業判定改為稅籍前N項含J582／62／63（N待確認），細節見當日 |
| ~~色彩主題（多主題切換）~~ ~~首頁改版v2：組長原型版面＋5款色彩主題（含暗色）＋中段區塊~~ 首頁改版A＋B＋C：A 色系＋主視覺＋名稱標誌（12/08上線）、B top bar、C 首頁區塊＋頁尾；多主題切換延後 | 前端 | Codex | Patrick | ~~12/28起（排在PM資料上傳MVP之後）~~ 12/08起：A 12/08上線、B 12/10上線、C1規格12/10 | 11/23 PPC提出多色版型；DEMO三主題（晨光青＝現行、夜航＝深色、公務藍）於設計畫布。切換原理為替換CSS token；工作量在於`index.html`大量Tailwind寫死色（`bg-white`、`text-slate-800`等）需先改token、各主題對比度檢查、驗收量×主題數。建議先做淺色＋深色（依系統設定），第三主題待需求確認；排在IAM之後 **12/04**：組長12/3以信件提供ConsulAgent原型（GPT產出，深藍＋萊姆綠，7頁籤、資料皆示意）。Claude以現行首頁實作DEMO（本機渲染後轉靜態頁，私人頁面）：①主視覺左文右圖兩欄、標題字級加大、膠囊按鈕、問答區獨立淺色區塊 ②5款主題：深藍萊姆（預設）、Tiffany、專業藍、琥珀、暗色，切換鈕放在右上角選單「外觀主題」，5款文字對比皆達WCAG AA；暗色以Tailwind `slate`／`white`對應CSS變數整組反轉 ③中段6區塊：AI+／GOV+／CASE+／MCP+四欄、關於資料庫、找方案（3筆真實方案）、政府計畫來源（資料庫即時筆數）、導入案例（3則案例文件）、MCP串接。範圍限首頁，不新增原型的訂閱方案、研究智庫等頁籤。現行Tiffany的focus外框對比1.99:1（低於3:1），改版時一併修正。12/3「只換色」規格`codex_spec_consul_theme_2026-12-03.md`未執行，改併入本項。拆分與估計：A 版面＋組長色系1～2天、B 4款亮色主題＋切換約1天、D 中段區塊1～2天、C 暗色4～6天（首頁灰白色class 330個＋狀態色166個；其他6頁`<style>`內寫死色碼約440個，知識庫圖表另計）。待決定：預設主題、暗色開放時機（8頁完成才開放／先開放首頁）、主題記在瀏覽器或帳號、主視覺與人物圖沿用原型或另製、是否加「跟隨系統」 **12/08**：PPC決定上傳MVP暫停、改做本項（理由見當日）。A於12/08上線：PR #328（實作`6d58743`、SYNC `ec7b116`）squash→main `1fb927a`；規格Project `claude/codex_spec_home_redesign_a_2026-12-08.md` v3（D1～D12）。範圍與細節見當日。**PR-B範圍定案**：top bar 4入口（找方案`/`、找公司`/?tab=company`、知識庫、資料來源）＋主按鈕「開始AI分析」（`/manufacturing.html`）；各頁`<title>`統一為「頁面名稱｜顧問智援」並移除emoji；知識庫頁大標改新名稱；選單「方案探索」改「AI方案分析」；調整3項守門測試與`theme.css`的`@media`；導覽列標誌不加框。待決定：登入框（`auth-gate.js`）按鈕仍為Tiffany `#0b9d8d`，是否併入PR-B只改顏色。**PR-C**：三格卡疊壓、關於（圖片空框）、AI+／GOV+／CASE+／MCP+、精選方案、GOV來源索引、案例、MCP、產業策略、深色CTA、頁尾。主視覺圖片來源待確認 **12/09**：PR-B規格Project `claude/codex_spec_home_redesign_b_2026-12-09.md`（基準`1fb927a`，測試713→724）；入口列顯示寬度由1180px改為1024px（4個入口即可容納，待PPC確認）。Codex已完成預檢、建分支`feat/home-redesign-b-2026-12-09`並套用、反向驗證（68／49／19）；修改後測試已核准未執行，工作目錄未commit，細節見當日 **12/10**：PR-B上線（#330 squash→main `60dfc1a`，tree與PR head `36779010`相同），Preview驗收9項通過、正式站確認。PR-C拆三個PR：C1（②入口卡、④AI+／GOV+／CASE+／MCP+、⑪頁尾、資料來源頁大標去emoji）、C2（⑤方案卡、⑦案例卡）、C3（⑥來源卡、⑧MCP），每個區塊須有真實資料、不新增Vercel Function；現有問答示範、熱門篩選、主題區保留。C1規格Project `claude/codex_spec_home_redesign_c1_2026-12-10.md`（基準`866aecc`，附錄A `4855f42c…`，722/2→731/0）；④取代原「資料庫規模」三格，待PPC確認。Codex預檢已核准、結果待確認；Codex工作目錄被PR①分支佔用，C1工作位置（另開worktree或依序）待定。手機右側溢出12/10量測無溢出，不處理；AI分析頁主按鈕維持只有`aria-current`，細節見當日 **12/16**：C2（PR #2：精選方案文字卡、跨產業案例卡、首頁比較列）Preview驗收後Squash merge，main `b93360d`；C3（政府來源卡、MCP區、計數動畫）未於當日實作 **12/17–12/18**：C3（PR #4，main `3480a3c`）、C3.1（PR #5，main `4cb0ca3`）上線；C4（PR #6，main `9febf5c`）16:26上線；名稱改ConsulGent排C4.1，見12/18 |
| 新同仁袁崇惟協作：資料庫唯讀權限與分階段開放 | 專案管理 | Patrick | 世威 | 12/11會議 | **12/09**：定位為DBA（資料ETL、資料庫維運），PPC為主、崇惟為副；發現規則疑義時由PPC說明院內業務邏輯後討論定案。第1階段唯讀角色`sf_readonly`與`companies_ro`檢視已建立（腳本Project `claude/sql_sf_readonly_role_2026-12-09.sql`，細節見當日）。個資與同仁使用紀錄相關表維持關閉，依工作需要再開。12/11（五）「資服業者資料庫-開發方向定錨」會議（世威、崇惟）：決定崇惟的時間配置，以SF MVP目標範圍為依據；SF功能（資料庫、顧問上傳、MCP、前端UI）擬以LV1／2／3分級呈現目前目標，PPC認為LV1已達成、考慮增列LV4。崇惟建議`solution-finder` repo改為private，討論中 **12/10**：ETL初盤交付——Drive「Colab Notebooks」以`yvic@isd4.biz`分享（加註者、一般存取權限制），子資料夾「使用說明」放作業說明（docx）與資產盤點表（xlsx，144個notebook歸91組）；崇惟先填「寫入」49組 **12/11**：定錨會議——建GitHub組織`dsi-data-lab`、不買GitHub Team；崇惟可取得完整資料庫備份；寫入權限另建`sf_editor`（SQL Project `claude/sql_sf_editor_role_2026-12-11.sql`），已交崇惟執行，**待**驗證結果；週備份自動化、每日海巡交崇惟（海巡教學製作中）；解耦順序：資料合約層→規則收斂→拆repo **12/16**：崇惟排程連不進資料庫，`sf_editor`、`sf_readonly`的CONNECTION LIMIT由3調為10（已執行並驗證） **12/17**：`sf_readonly`改為可讀`public`全部表，見當日 |
| AI功能故障與測試失敗未被偵測：模型停用、repo無CI | 後端 | Patrick | Patrick | — | **12/10**：`claude-sonnet-4-5`於2026-11-30停用（API回404），`api/ask.js`（首頁詢問AI、方案比較AI問答）與`api/manufacturing-recommend.js`（AI方案分析產生推薦）自11/30起失敗，12/10 PPC操作時才發現；#329改`claude-sonnet-5-5`修復（main `866aecc`）。#329 merge後main有2項測試失敗（IAM逐位元組比對`api/ask.js`），GitHub checks只有Vercel部署、repo無CI跑測試，未被擋下，修正併入首頁改版C1。**待決定**：①API呼叫失敗通知 ②`ask_logs`是否記錄失敗請求 ③Anthropic模型停用公告排入定期檢查（Haiku 4.5兩支API仍在用） ④GitHub Action每個PR自動跑全套測試（PR①自動審查只做範圍掃描） **12/10（另一視窗）**：擬週五例行加查`usage_logs`中AI呼叫`ok=false`筆數（欄位名稱待以實際schema確認）；`claude-haiku-4-5-20251001`換版評估（候選`claude-haiku-5-5`，換版前比較分類結果一致性） |
| 金鑰盤點收尾：舊Anthropic金鑰刪除、到期輪替、正式站金鑰改綁Service account | 資安 | Patrick | Patrick | 2027-12-17輪替 | **12/10**：起因與處置見當日第6項。已完成：Supabase default secret key刪除、Anthropic新金鑰（到期2027-12-31）更新Vercel `ANTHROPIC_API_KEY`／`CLAUDE_API_KEY`並Redeploy、舊金鑰2把停用、Airtable token全數刪除、Colab Secrets刪除3項、含聯絡人輸出的notebook 6個清除輸出 **12/11**：postgres密碼重設（自動產生、存密碼管理器）。**待**：①停用的舊金鑰觀察後刪除 ②新金鑰到期前兩週（2027-12-17）輪替 ③正式站金鑰長期改綁Service account |
| SF程式庫移至GitHub組織`dsi-data-lab`：收尾 | 專案管理 | Patrick | 世威 | — | **12/11**：新repo `dsi-data-lab/solution-finder-production`（public，單一commit `2e6b916`，159檔）上線，Vercel Production改連新repo（網址不變）；`Pcc329/solution-finder`改private並archive。**待**：①Codex與Claude GitHub App授權組織 ②本機clone改remote ③文件、規格書範本、`AGENTS.md`中的`Pcc329/solution-finder`改為新repo ④崇惟加入組織與repo權限 ⑤精簡化盤點規格（`claude/codex_spec_sf_inventory_2026-12-11.md`）依新repo調整後交Codex ⑥DSI縮寫與世威確認 ⑦進行中分支（PR #327上傳MVP、PR自動審查、首頁改版C1）改在新repo接續的方式 |
| `.gitignore`未排除AI代理設定資料夾 | 資安 | Codex | Patrick | — | **12/11**：週會素材風險比對（外部研究：AI程式代理設定檔`.claude/settings.local.json`會記下含憑證的指令並被commit進公開repo）。新repo目前無`.claude/`、`.codex/`檔案，金鑰樣式掃描0筆；`.gitignore`未列這兩個資料夾。擬補上並評估commit前金鑰掃描 |
| Promptfoo AI檢測與SBOM先行研究（組長交辦） | 資安 | Patrick、崇惟 | 世威 | — | **12/16**：組長LINE交辦（17:09）：未來數產署相關計畫都會要求透過Promptfoo檢測，與崇惟同步、先行研究，之後全組都會用到。組長筆記三點：①SBOM明年所有計畫皆須辦理 ②對外AI應用（AI雲平台）提供API接口（LLM URL）產製promptfoo報告，規劃時準備、簽約時要求 ③AI雲平台查驗國內產品：隱私、公平性、prompt injection、偏見等5項。SF對照：測試目標為`/api/ask`（Sonnet問答）與`/api/claude`（Haiku語意解析），比較頁、診斷頁AI摘要亦屬之；SF現為院內試行，Q2起對外收費即落入範圍。須處理：測試打Preview不打正式站（Anthropic費用、`ask_logs`／`usage_logs`計量污染）；IAM登入後才能呼叫，promptfoo須帶token，不得為測試關閉正式站驗證；聯絡資訊（email、手機）是否會經AI問答輸出；間接prompt injection（方案描述來自外部網站、上傳AI草稿池）；推薦公平性（與搜尋排序提案相關）；promptfoo雲端產題／評分功能會讓輸入輸出離開本機，須先決定關閉哪些；SBOM須涵蓋`package.json`／lockfile以外的CDN載入套件與Colab ETL的Python套件。**待**：①問組長：數產署是否指定config／題庫、通過門檻由誰訂、5項完整清單、SBOM格式（CycloneDX或SPDX） ②與崇惟同步分工（未定；建議崇惟SBOM、Patrick promptfoo PoC） ③Preview小規模PoC：PII、prompt injection、bias三類各5題 ④SBOM初版：`npm sbom --sbom-format cyclonedx`＋CDN套件清單 ⑤研究筆記（供其他計畫重用） |

### P2
| 項目 | 分類 | 執行人 | 決策人 | 預計時間 | 狀態 |
|---|---|---|---|---|---|
| 知識庫「服務分類」「競爭態勢」為寫死資料 | 資料品質 | Codex | Patrick | — | **12/08**：`dashboard.html`（與`strategy-guide.html`相同程式）服務分類卡片筆數寫在程式內（如雲市集`count: 1078`，即時資料臺灣雲市集1,031＋農業雲市集-數位館64），競爭態勢`COMPETITION_DATA`標示「Solutions CSV 分析（2026-06-05）」。畫面外觀與即時資料無區別，日期僅在圖下方小字。擬改為讀`/api/stats`、`/api/solutions`；與`sources.html`寫死數字為同類問題 |
| 頁面瀏覽紀錄 | 後端 | Patrick | Patrick | — | **12/08**：網站只記動作不記瀏覽——`search_logs`（首頁AI搜尋，10/12起）、`ask_logs`（結果頁與比較頁AI問答共用，10/12起）、`contact_access_logs`（查看聯絡資訊，10/19起）、`usage_logs`（`ai_search`／`ai_ask`／`ai_manufacturing`／`contact_view`，IAM上線後）；知識庫、資料來源、產業策略等瀏覽頁無任何紀錄，無法以使用紀錄判斷頁面是否使用。Vercel Hobby Function已滿12個，不能新增API；可評估Vercel Web Analytics（額度、CSP待查） |
| 資料品質：上傳MVP查證時發現的公司表與來源口徑問題 | 資料品質 | Patrick | Patrick | — | **12/07**：①公司表1,104筆中只有方案769、只是案例導入企業59、兩者3、兩者皆非273（後者只查了方案與案例導入企業兩條引用，來源待查）；`company_type`記規模，無廠商／導入企業區分，需確認「查公司」頁是否把導入企業當廠商顯示 ②`company_id`即統編，1,103筆為8碼，例外`111800717`（9碼，杭州小籠湯包，案例導入企業，`data_source`為NULL）③新創嚴選`program_type`152筆、`data_source`只有20筆，其餘歸「自有方案」，口徑不一致 ④`cases`沒有來源欄位，無法以報導網址查重 ⑤`case_relationship_type`待分類30筆 |
| 收錄候選清單交ETL評估：新創嚴選17筆（10/15更新為18筆）、農業雲市集1筆（豬你旺PigDataPro）、SME AI平台1筆（專加點餐通2.0餐飲系統） | 後端 | Patrick | — | — | 9/30比對產出；均為官網有、資料庫尚無的商品，非稽核問題。注意先前名稱比對列的農業雲市集十餘筆「新增候選」幾乎都是改名，已排除。10/15：新創嚴選網官網未收錄增為18筆；資料庫未存官網ID（只有`airtable_rec_id`），收錄時應一併保存官網UUID，避免日後只能以名稱比對。**11/02更新**：新創嚴選23筆、農業雲市集4筆（新增3筆）、SME AI 2筆（新增1筆）、工業館375筆（三頁官網有、資料庫無，含頁面間重複前）；工業館數量大，另案評估。**11/06更新**：方案圖片比對時，新創嚴選官網152筆中DB正常128筆全數一對一配對，官網有、DB未收錄者為24筆（含11/06輕量檢查+1）；Chrome抄錄清單（商品ID、名稱、公司、主圖）已在手，可直接作為收錄候選來源。11/10 PPC排定為下一個匯入項目（零污染：與既有新創嚴選同一來源） **11/23更新**：新創嚴選28、SME AI 4（101Project雲端策略專案辦公室、專加點餐通2.0、Genifin、虛擬財務長）、工業館394個名稱（三頁546筆中資料庫未收錄者） |
| 備份SKILL改進：密碼寫在指令裡會進PowerShell歷史；歷史參考數字缺9/24與10/2 | 資安 | Patrick | — | — | 10/2週備份5.56MB（9/10為5.01MB，+11%合理：csp_violations 433筆、兩輪稽核留痕、MCP表）。建議改用環境變數或備份後清除歷史；SKILL為PPC外掛，由PPC更新；10/12：歷史參考數字待補10/2 5.56 MB、10/12 6.30 MB，完整性三項檢查指令可一併寫入SKILL；10/19：再補10/19 6.58 MB，資料表基準改為26張；10/27 6.72 MB、10/30 6.73 MB，資料表基準28張。**10/30**：試行以`Read-Host`輸入密碼（歷史只留指令、不留密碼），可直接改寫SKILL步驟1；完整性三項檢查（大小、結尾標記、資料表數）已照做，可一併寫入SKILL。**11/06**：6.80 MB／結尾標記1／28張，`Read-Host`改為`$env:PGPASSWORD`（連線字串不含密碼，特殊字元不需編碼，結束後`Remove-Item Env:PGPASSWORD`）；建議SKILL步驟2後加`$LASTEXITCODE`（程式自報）與結尾標記（檔案實證）兩道獨立證據 **11/20**：`backup_20261120.sql` 6.91 MB（10/30 6.73、11/06 6.80、11/13 6.88），密碼於pg_dump提示時輸入；本次只比對大小，結尾標記與資料表數未檢查。季度還原演練上次9/10，下次約12月 **11/27**：`backup_20261127.sql` 6.97 MB（11/13 6.88、11/20 6.91），密碼於pg_dump提示時輸入；以`Select-String`確認備份含`CREATE TABLE public.user_roles`、`CREATE TABLE public.usage_logs`、11/26新增的函式與觸發器`usage_logs_user_required_on_insert`及約束說明；已複製至OneDrive。備份中可見`GRANT ALL ON FUNCTION public.usage_logs_user_required_on_insert() TO service_role`，為Supabase在`public`新建函式的預設授權（SQL只寫revoke public／anon／authenticated）；觸發器函式不能被直接呼叫，無實際影響 **12/01**：IAM上線前備份`backup_20261201.sql` 6.99 MB，以`pg_dump -W`於提示時輸入密碼；結尾標記1筆、`CREATE TABLE`共32張（下次比對基準） |
| 待啟用帳號臨時密碼處理 | 資安 | Patrick | — | — | 含臨時密碼的CSV已自Claude Project移除，改存僅含帳號名稱版本；恢復PR #156時需重新產生臨時密碼並要求首次登入修改 **12/01**：IAM建立的carrie、dustinwei帳號為`must_change_password=true`，臨時密碼當面告知，不經email |
| `anon`與`authenticated`的SELECT授權盤點（~~全面盤點~~ 11/24已完成盤點與A組收回；剩B組4張、兩個view） | 資安 | Patrick | Patrick | — | 10/5寫入類已收斂；10/2原計畫「連同SELECT一起處理」未做。需先列出網站API實際讀取的表（`solutions`／`companies`／`cases`／`industry_codes`／`maintenance_activity`等），再決定其餘內部表是否收回SELECT **11/24盤點**（唯讀查`pg_class`＋`information_schema.role_table_grants`＋`pg_policies`，並比對solution-finder `api/`、`_lib/`、`public/`、`supabase/functions/`與weekly-report頁面）：public schema中公開角色有SELECT的物件21個＋`public.users`。~~`public.users`~~ 收回`anon`／`authenticated`全部權限（`migrations/20261124_revoke_users_public_grants.sql`）。~~A組7張~~ 收回`anon`：`csp_violations`、`data_sources`、`digital_needs`、`program_promotions`、`program_sources`、`solution_reviews`、`solution_status_log`（`migrations/20261124_revoke_anon_internal_tables.sql`）；`data_sources`保留`authenticated`（MCP `mcp_read` policy），自檢確認、MCP `data_status`驗證正常。以上8張RLS皆開且無開放anon的policy，屬多餘授權、未外洩。**B組12張**（有開放anon的policy）保留；其中`company_cdm_categories`、`company_tax_industry`、`gov_registrations`、`source_monitoring_checks`／`_targets`程式碼未直接讀取，是否需公開待確認。**兩個view**：`companies_public`為`security_invoker=true`、欄位為工商登記公開資訊，但程式碼未使用→收回或刪除；`companies_with_counts`以建立者身分執行（`contact_count`需讀`contacts`，刻意設計，只暴露數量），含已退場的`airtable_rec_id`→重建時移除 |
| 雲市集工業館完整稽核（三頁合併去重） | 資料品質 | Patrick | — | — | 10/14三頁基準建立後可排程。資料庫329筆無網址、無法對應頁面，須以三頁合併清單（477筆，含頁面間重複）正規化名稱比對（SOP第十節方法②）。**10/29**：先查三波名單內72筆疑似下架——13筆在架、59筆已下架（名稱不同者人工判定）；工業館資料為7/21單次匯入、之後未更新，與官網現有數量相差約百項，屬時間差。**資料庫尚未修改**，待與網頁、簡報同日更新（見P1「網頁與簡報同步」）；名單外67筆疑似另查。**11/02完成比對**：三頁505筆（去重後478個名稱）對資料庫329筆，分五級：A疑似但官網同名在架41、B兩邊一致77、C高相似同公司9、D三頁皆無202、E官網有資料庫無375。D級依「同公司＋字詞重疊」再分：D1同公司有方案26（可能改名）、D2公司已無方案82（皆已疑似）、D3資料庫無公司94（皆正常）。抽樣：第一輪依公司分散10筆，3筆實為改名（比對方法漏抓，改用同公司＋字詞重疊後可全數抓到）；D3補抽6筆，合計9筆站內搜尋皆無。**11/02已寫入**（見P1「工業館稽核結果寫入」列）。7/21匯入時間早於新網址登記，D3可能來自舊網站目錄，待查原始匯入檔 **11/23**：第二次三頁完整稽核（546筆），並寫入108筆詳情頁網址（`<頁名>_in.aspx?P={編號}`），下次可改用編號比對 |
| SME AI平台279筆方案`website_url`全空 | 資料品質 | Patrick | Patrick | — | 10/14查詢網域變更影響時發現（279筆皆空值，非舊網域）。使用者在SF上無法點連結查證；是否補網址待決。11/02：2筆從官網清單消失，因無官網id無法直接開啟商品頁驗證，只能標疑似；補id可提高稽核證據等級 11/23：官網卡片以`onclick="detail('N')"`開詳情，列表頁無詳情網址；Chrome已取得269個卡片編號，詳情網址格式待確認 |
| 金流串接（kick-off①） | 專案管理 | Patrick | Alex | — | 11/17會議：組長希望串金流；PPC判斷必要但非首要。順序：帳號→計量→金流。收費對象（院內點數／院外收費）未定，影響業者選擇。院內對外收費的行政流程（財務、法務、金流業者合約）通常比技術慢，可先向竺瑩或院內財務詢問 **12/07**：12/04竺瑩寄財務確認帳務（收款帳號、發票抬頭、簽約法人），附定價簡報（免費／NT$990／NT$2,990三方案、API額度、ECPay、2027年3月網路銷售上線）；世威轉信表示服務定位與功能待主任定調。PPC不回信、不改排程；現況對照表存Project `claude/對外銷售規劃_現況對照表_2026-12-07.md` |
| 11/18前紀錄中的commit hash指向重寫前歷史 | 文件 | Patrick | — | — | 11/18重寫git歷史後，first changed commit為2026-04-23，之後所有commit hash皆改變（例：#311 `a5ef287`→`9f9b196`、#309→`1d987e7`、#310→`c48eab7`、#312→`e7599e6`、#313→`bbbafb1`）。`status/`週封存與`_handover/`中引用的舊hash已無法在GitHub開啟。filter-repo的commit-map隨暫存mirror刪除未保存，需要時以commit標題＋日期對照 **11/24**：測試中寫死的5處舊hash已由PR #317更新（`d392cbc`→`ee27d08`、`4d47b89`→`041f14d`、`a64548b`→`531d0cb`、`a91e900`→`5757b58`×2，每處加註解），見當日；文件中的舊hash維持現狀，需要時以commit標題＋日期對照 |
| Claude–Codex協作模式優化 | 專案管理 | Patrick | Patrick | — | 11/23 PPC提出減少複製貼上。三階段：①GitHub當溝通平台——Codex push、開PR後Claude直接fetch審查（PR #315起實施）②Claude桌面版連結本機資料夾，直接讀Codex輸出 ③MCP試點：只用Codex官方`codex mcp-server`，第三方包裝（部分以參數關閉沙箱與核准）不裝；挑低風險任務（如測試寫死hash）測試核准機制後再決定。核准保留在PPC手上 **11/24**：PR #317沿用第一階段（Codex push＋開PR，Claude自GitHub fetch審查），審查時發現SYNC記錄的證據檔SHA-256為Windows工作目錄（CRLF）版本、與repo儲存版本（LF）不同，Codex補記兩者；第三階段MCP試點本次未使用。Codex曾在OneDrive另建獨立clone做驗證（違反repo只放`Documents\Codex\repos\`），已改回正式路徑，OneDrive clone保留待PPC刪除 **11/25**：PR #319、#320沿用第一階段；Claude review改為「抓diff＋在獨立環境（Linux/Node 22）重跑全部測試」，與Codex（Windows/Node 24）結果一致才放行。#320首次採疊加PR（base為#319分支） |
| ~~類別欄位髒值~~（11/24已修正）與篩選子字串比對 | 資料品質 | Patrick | Patrick | — | 11/23：`industry_category`實際值除9類外另有6種，皆為案例反推補建`SOL-CASE-0001`～`0006`，且只有髒值，類別篩選下完全找不到。原值為產業別或自由文字，應搬至`target_industry`；建議改為0001、0004～0006生產物流，0003研發創新，0002行銷推廣（待PPC確認）。另：前端類別篩選用字串`includes`（子字串比對），現行9類無互相包含故未誤判，屬剛好安全；改`split(',')`整段比對或新增類別時檢查。類別為null的方案（如`SOL-FIELD-0016`、`SOL-1460`）同樣篩不到，待計數 **11/24 6筆完成**（`migrations/20261124_case_category_fix.sql`）：PPC同意建議分類（「目前還沒有想法，可以先做，後續有問題再改」）——0001、0004、0005、0006生產物流，0002研發創新,行銷推廣，0003研發創新；屬產業別的4筆原值寫入`target_industry`（0003精品咖啡業、0004 CNC精密加工業、0005食品製造業(冷鏈)、0006製造業），0001、0002原值非產業別、只留於留痕；留痕6筆。類別統計回到9類（生產物流266→270、研發創新138→140、行銷推廣419→420）。v1因`target_industry`實為陣列（`text[]`）被前置檢查擋下（`22P02 malformed array literal`），未寫入。**剩**：前端`includes`子字串比對、類別為null的方案計數 |
| PR-1後續小修 | 前端 | Codex | Patrick | — | 11/23 review：`formatCategoryExample`、`selectDistinctExampleCombos`已無呼叫端；手機副標改12px；實機可視高度約700px（測試視窗844px未含瀏覽器列），手機首屏以實機為準 |
| `data_sources`狀態欄位過期 | 資料品質 | Patrick | — | — | 11/23：SRC-009、SRC-010仍為「尚未稽核」（已多次完整稽核）、SRC-011備註為8/27舊結論、SRC-002 `url`非每週檢查頁、`last_liveness_check`多為空。每週檢查只寫入稽核log。待決定正本（log）與此表的同步方式，再寫一次更新SQL |
| 平台盤點儀表板共用密碼（`DASH_PASSWORD`） | 資安 | Patrick | Patrick | — | 11/25 IAM E5：`supabase/functions/dash-data`另有一組共用密碼，未納入IAM P2；待決定是否改用個人帳號 |
| 查詢文字是否連結使用者 | 資安 | Patrick | Alex | — | 11/25 IAM E4：查詢文字存於`search_logs`、`ask_logs`（不連結身分），`usage_logs`只記帳號與功能；若要連結需另決定可讀者、保存期限與登入告知改寫 |
| 身分統一：MCP白名單併入`user_roles` | 後端 | Patrick | Patrick | — | 11/25原則「身分統一、權限分開」：一人一個`auth.users`，網站與MCP權限各自設定。現況PPC有兩個身分（MCP用個人gmail、網站用isd4.biz）；`auth.users`中無`user_roles`的帳號不一定是孤兒（MCP使用者），清理前須排除 **12/01**：Auth使用者清單中的`patrick0814@gmail.com`即PPC的MCP身分（與GitHub commit作者信箱相同），無`user_roles`故無法登入網站 **12/07**：Auth清單另有`kaiser@isd4.biz`（11/03建立、11/10最後登入），無`user_roles`故無法登入網站，身分待確認 |
| Supabase公開註冊設定 | 資安 | Patrick | Patrick | — | 11/25：申請制經Admin API，關閉「允許新使用者自行註冊」不影響申請；關閉前先確認MCP新使用者（如11/03加入者）的建立方式，關閉後改由super建立 **12/01**：規格只規定網站以Admin API申請、不呼叫`/auth/v1/signup`；Dashboard的公開註冊開關目前狀態未確認（12/01對話中曾誤述為已關閉） |
| 帳號安全事件紀錄與Auth稽核紀錄保存 | 資安 | Patrick | Patrick | — | 11/26：`auth.audit_log_entries`總筆數0、最新一筆NULL，本專案Auth稽核紀錄未寫入資料庫，僅能於Dashboard Logs→Auth查詢（Free方案保留約1天）。SF的`usage_logs`只記AI呼叫與查看聯絡資訊，不記登入、登出、改密碼。Dashboard的Auth log中，改密碼流程會出現`POST /token`（驗證目前密碼）緊接`PUT /user`，判讀時不可全視為登入。待決定：①Authentication→Audit Logs開啟寫入資料庫（30人規模預估一年數MB，可隨每週`pg_dump`備份）②SF自記帳號安全事件。刪除帳號後`usage_logs`、`contact_access_logs`的`user_id`會設為空值，稽核紀錄無法對應本人；同仁離職採停權不刪除 |
| Session版本號（改密碼／登出所有裝置） | 資安 | Patrick | Patrick | — | 11/26：session為無狀態cookie（`v2.到期.uuid.HMAC`，7天）。登出只清除當前瀏覽器cookie；主動改密碼不會讓其他裝置已登入的session失效（Preview實測：改密碼後原session仍有效）。現行緊急處置為停權（60秒內生效）或輪替`SESSION_SECRET`（全員登出）。可選設計：`user_roles`加`session_version`並寫入cookie，改密碼或「登出所有裝置」時遞增 |
| Codex核准流程：專案資料夾與雲端任務 | 專案管理 | Patrick | Patrick | — | 11/26：Codex「產業資料庫」專案資料夾設在OneDrive，repo（`Documents\Codex\repos\solution-finder`）位於工作區外，每個改檔、測試、git指令皆需核准，並由PPC轉貼Claude審查。選項：①專案資料夾改為repo路徑——repo內讀寫與測試不需核准，改由沙箱與PR階段審查把關 ②Codex雲端任務（沙箱內執行、開PR，PPC可在手機merge），需一次性設定（連接repo、關閉網路、不放金鑰；見Project `claude/claude_codex_review_protocol_v1_2026-11-25.md`）。另：Codex以`python -c '…'`傳腳本時，Windows會轉換反斜線（`\\b`成為退格字元，Codex已自行修正），建議改用here-string經標準輸入執行 |
| Repo內Windows使用者路徑 | 資安 | Patrick | Patrick | — | 11/26：Node TAP log會印出測試檔完整路徑，`_handover/`下約20個已合併檔案（TAP log與部分SYNC）含PPC的Windows使用者名稱。非密碼或金鑰，repo為公開；新規格已要求SYNC不寫完整路徑。是否清理歷史紀錄待定，優先度低 **12/08**：PR #328證據檔`baseline.tap.log`、`post-change.tap.log`、`reverse.tap.log`同樣含使用者名稱（各16、16、10處，出現在測試失敗的stack trace）；SYNC寫入前以正規表示式擋完整本機路徑，SYNC本身不含 |
| 頭像延遲改善：預留位置＋sessionStorage | 前端 | Codex | Patrick | — | 11/27 PR #323驗收時發現：各頁右上角頭像約1秒後才出現，按鈕寬度隨之改變。原因：登入cookie為HttpOnly，前端須經`/api/session-check`取得身分（含Vercel冷啟動與`user_roles`查詢）。PPC決定A＋B：A頭像空白時顯示淺色圓圈、寬度固定；B登入後於`sessionStorage`只存首字（不存email、角色），開頁先顯示、`session-check`回應後以伺服器為準更新，登出、401、停權時清除。頭像只影響顯示，權限仍由伺服器判斷。併入：`compare.html`選單文字為粗體（該頁既有`.global-nav-link`樣式），統一字重 |
| 未使用頁面清理：`diagnosis.html`、`strategy-guide.html`、`feedback.html` | 前端 | Codex | Patrick | — | 11/27：`diagnosis.html`由`vercel.json` `redirects`永久轉址至`/manufacturing.html`，檔案仍在repo；`strategy-guide.html`（產業策略智庫2026／iii內部顧問專用）可開啟但無任何頁面連入；`feedback.html`（內部測試回饋表）PPC表示未使用。待決定刪除或保留／加入口；`diagnosis.html`刪檔後轉址規則保留。#322浮動帳號選單建議保留，作為無導覽列頁面的備援 **12/08**：`strategy-guide.html`三個區塊（服務分類、公司圖譜、競爭態勢）與`dashboard.html`同名分頁為同一套程式、寫死資料相同（6/30 PR #92 strategy merge複製；內容最後修改7/15，之後8次commit皆為全站修改）。判定為孤兒頁（無入口、未維護、已被知識庫取代），top bar不放「產業策略」；下架另開小PR：`vercel.json`加轉址至`/dashboard.html`、刪除`strategy-guide.html`與`diagnosis.html`、調整引用兩頁的3個測試檔（`global-nav.test.mjs`、`theme-tokens.test.mjs`等）。`diagnosis.html`轉址為9/11 `fff6066`加入；PR #328仍修改了該檔（使用者看不到） |
| AI搜尋自動套用類別：「ERP」解析為「類別：生產物流」 | 資料品質 | Patrick | — | — | 12/01正式站實測：只輸入「ERP」，AI語意解析自動套用「類別：生產物流」，結果25筆；ERP也常屬銷售管理、協作辦公。使用者可手動移除類別。涉及`api/claude.js`（AGENTS.md禁區），與P1「AI搜尋解析修正」一併評估 |
| 申請帳號IP限流與辦公室NAT | 資安 | Patrick | Patrick | — | `api/auth.js` signup：同一IP每60分鐘5次（含驗證失敗的請求）；登入：同一IP每分鐘20次、同帳號失敗5次鎖15分鐘。辦公室對外IP共用，多人同時申請時第6人會收到「申請次數過多」。另Supabase Auth有自身速率限制，請求皆由Vercel伺服器發出、全院共用額度（數字見Dashboard Auth Rate Limits，未查看）。12/01通知信已加註說明；調整方向（放寬、改依email、白名單）未決定 |
| 頁面載入約5秒 | 前端 | Codex | Patrick | — | 12/01量測：登入→`/api/login`約1秒→`location.reload()`→瀏覽器端Babel轉譯JSX（Console `[Violation] DOMContentLoaded handler took 949–1148ms`）→載入方案資料。Tailwind CDN亦有production警告。改善方向為預先編譯，屬效能改造，另排 **12/10**：正式站Console `DOMContentLoaded handler took 1196ms`；Preview與正式站首次載入方案資料常需數秒 |
| 共用密碼畫面文字「請輸入共用密碼以使用 Solution Finder。」 | 前端 | Codex | — | — | `public/auth-gate.js`；~~12/8~~ 12/9關閉共用密碼後此畫面不再出現，視情況不處理 |
| SQL Editor含明文密碼的查詢紀錄 | 資安 | Patrick | — | — | 12/01以SQL重設組長密碼（`extensions.crypt`），Supabase SQL Editor會保存查詢；已設`must_change_password=true`使該密碼於首次登入後失效。待確認snippet已刪除 |
| solution-finder本機repo：`.git/stale-maintenance-lock-claude`與舊HEAD | 專案管理 | Patrick | — | — | 11/30 Claude在本機repo執行`git fetch`留下`maintenance.lock`（連接資料夾不能刪檔），已改名為`stale-maintenance-lock-claude`，待PPC自行刪除；本機HEAD `858aa0c`落後main `4c26875`，Codex改以新資料夾clone作業 |

---

## 想法池

近期沒有動靜、也沒有期限的項目。每月完整稽核時檢視一次：要做就移回上方並填預計時間，不做就移到封存檔。2026-12-04 建立：最後更新早於 11/20、且沒有未來期限的項目移入；各列內容未經改寫。

### 原P1（28 項）

| 項目 | 分類 | 執行人 | 決策人 | 預計時間 | 狀態 |
|---|---|---|---|---|---|
| AI顧問頁面架構方向（維持雙欄局部優化 vs 單欄循序流程） | 專案管理 | Patrick | Alex | — | 已示範兩版DEMO，Patrick決定暫緩，優先度後排 |
| 五個政策問題是否符合實際使用情境 | 專案管理 | Patrick | Carrie | — | 待提案啟用時確認 |
| 三張獨立Table（能量登錄／補助／得標）實際資料量 | 外部協作 | Rio Hsu | — | — | 已去信詢問，未回覆 |
| 稅籍名冊比對匯入後續：3家登記地與SF city不同、254家不在名冊、排序分三階段 | 資料品質 | Patrick | Patrick | — | 10/2已完成資料庫第一階段與前端「標示」階段（PR #200）；排序仍未動。待決：①`22023793`／`50767268`／`83764072`的SF city（高雄／台南／彰化）與稅籍登記地（新北／臺北）不同，疑為營運據點vs登記地，**未覆蓋**；②254家不在名冊，建議用財政部開放資料最新月檔補查；③排序：先標示→平手加分→加權，權重由Alex／組長拍板 |
| contacts手機來源遮罩：346筆為`09XX000000`（74種前綴）；email約19筆無效 | 資料品質 | Patrick | Patrick | — | 10/15發現：563筆手機中346筆後6碼為0，主要出自臺灣雲市集匯入（344筆；平台已停止服務，無法重抓原值），實際可用217筆（32%）。email 667筆中16筆為文字placeholder、19筆不含`@`，實際約648筆（96%）。目前由API層`isMaskedMobile`／`isInvalidEmail`過濾（PR #257 `ebbbbfa`），資料庫未改。**10/15補查`office_phone`**：344筆中空值類（`''`、空白、placeholder）皆為0，但36筆主號碼為同規則遮罩（`^\d{4}0{6}$`，35筆出自臺灣雲市集），實際可用308筆；已由PR #258 `isMaskedOfficePhone`過濾並於正式站確認。**待決**：資料庫標記方式（改NULL／保留原值加狀態欄／原值移紀錄表），依mark-don't-delete與信心程度揭露原則——遮罩值屬「推定無效」，應標記並記錄判斷依據而非直接刪除；分機若用「分機」「ext」等非`#`寫法不會被過濾（只漏不誤殺，影響小） |
| MCP推廣給資策會內部同仁（進階使用者管道） | 專案管理 | Patrick | 組長／主管 | — | 10/13規劃：網站另設MCP介紹頁（首頁只放入口卡片），內容含與網站的能／不能比較表、設定步驟、範例問題、資料解讀、使用規範、FAQ。**身分規則**：登入email限`@iii.org.tw`或`@isd4.biz`（資策會發放與管理；PPC為委外，用`isd4.biz`），一人一個email、同仁優先`iii.org.tw`。申請資訊：姓名、組別、登入email、使用目的、同意規範。**試辦前**：①組長／主管同意並確認資料留在個人Claude帳號是否可接受 ②向IT確認`isd4.biz`停用時機與發放對象 ③實測兩網域可完成MCP登入 ④PPC與組長白名單改新規則email ⑤查詢頻率上限 ⑥開通／停用SOP ⑦使用規範定稿。**開放前**：⑧記錄每人最後使用時間（免費方案日誌保留期短，季度檢視需此欄，併v1.2）⑨版本更新通知管道 ⑩介紹頁 ⑪範例＋Skill ⑫申請表單 ⑬異常處理流程。治理：開通權限集中於委外人員，建議組長可檢視白名單。**10/14**：⑤限流第一階段（只記錄）與⑧最後使用時間已隨v1.2上線（`sf_mcp_usage`，僅能經`sf_mcp_touch()`寫入本人那一列）；工具名稱改為中文（連接器權限畫面直接顯示），有助推廣。10/21：④尚未落實（PPC帳號仍為個人信箱），推廣前須先改。11/03：組長交辦新增第3位使用者（測試人員，見「新增MCP使用者」列），等同進入試辦；試辦前①～⑦完成情況未逐項確認。**11/10**：方向擴大為多個AI Agent亦可接入；v1.4.0於`sf_mcp_users`新增`account_type`（human／agent）與`daily_limit`（預設300、1～5000）。白名單函式`sf_mcp_ok()`要求權杖帶`client_id`（OAuth發出），Agent須走OAuth取得權杖，不能只用帳密登入（路線圖第3項） **11/13**：院長簡報（11/12寄組長）將「個人帳號、權限分級、全站流量限制、維運人力與資訊單位協作」列為開放全院前提；推廣試辦前①～⑦逐項確認可對照該四項條件 |
| AI雲平台案前評估簡報（世威要求以PPT交付） | 專案管理 | Patrick | 世威 | 10/30 | 10/23世威回覆：交付需為PPT，內容為儀表板盤點總表；已停止服務平台不提；「預算源」「核心功能」請曉玲提供。10/25完成`AI雲平台案前評估_內部審閱版_v1_20261025.pptx`（14頁，事實／資料顯示／研提方向／請裁示四層標籤）。審閱信請三位同仁10/28前回覆，10/30前提交正式版。**待**：曉玲補欄位、綠色通關現行適用範圍、共契AI佔比、數字更新至提交日。**10/28**：第一版（25頁）完成並寄同仁確認；參考來源以信件附件提供（含內部資料，不上repo）。**10/29**：世威回饋3點——①方案數以各平台官網公布為準，移除政府軟體共同供應契約 ②中央、地方分開呈現，地方補臺北市等縣市 ③資料完整後再細比上架須知（地方另比）。當日依意見另交兩份資料（平台盤點：中央／地方／其他資源；上架要求比較），內容與方法見內部紀錄。**待**：世威對兩份資料的回饋 |
| 網頁與簡報同步：移除共契、中央／地方分頁（含臺北）、官網方案數、工業館72筆狀態 | 前端 | Patrick | 世威 | — | 10/29：盤點簡報已依世威意見調整，網頁仍為10/28狀態（7平台含軟體採購、跨平台占比25%、無中央／地方區分、無臺北）。順序：①資料庫——View移除共契、工業館72筆改狀態並留痕、`platform_profiles`改官網數字 ②Codex前端（任務E）③**同日**部署並核對網頁與簡報數字。工業館狀態更新會使三波名單變動（模擬結果見內部紀錄），執行前須先決定是否採用。11/02：工業館稽核結果已寫入資料庫（正常190→124），儀表板三波數字隨之變動；簡報為10/29快照 |
| 任務D：測試檔Vercel帳戶名改虛構值；任務E：中央／地方分頁前置調查 | 資安 | Patrick | — | — | 10/29：任務D分支`codex/test-fixture-cleanup`已推送（`2283cce`，2檔），PR待建立。任務E未見對應分支，待確認是否已送出。10/30查證：`solution-finder`自#297（10/29 09:56）後無新commit；任務D分支仍在、PR未建立；任務E仍無分支 |
| SF查詢結果輸出（CSV／PDF／Word）：交同仁試用、iPhone實測、改進 | 前端 | Patrick | Patrick／Alex | — | 10/30新專案：評估→DEMO→規格書v2.2→Codex本機實作（分支`codex/export-results`，`c3d2d4d`＋觸控拖曳修正`068f9dc`，Claude皆自GitHub獨立核對）。首頁搜尋結果新增「輸出查詢結果」面板：欄位勾選與拖曳排序、預覽、同公司同名合併、同公司方案數提示（只標示不合併）、只輸出正常上架、查詢說明；CSV（BOM、公式注入防護）、Word、PDF（逐頁轉圖、失敗即停止、上限500項）。`api/solutions.js`新增選用欄位`rs`／`sid`（`AGENTS.md`禁令經PPC明確核准例外，等價測試證明既有回應、請求、日誌不變）。本機273項測試通過。Preview驗收：搜尋結果與正式站一致、三種格式內容正確、500項邊界阻擋、觸控與滑鼠拖曳正常；首次驗收發現觸控拖曳整頁錯誤，已修正並補迴歸測試。**10/30上線**：PR #298（Squash merge `ecb72dd`）；Claude自GitHub抓PR於獨立環境重跑273項測試全過，merge後main tree與PR tree相同；正式站確認搜尋結果不變、輸出按鈕出現、CSV下載正常。**待**：告知Alex後交同仁試用、iOS Safari實機PDF（由iPhone同仁實測）、刪除已合併分支、改進清單7項見10/30細節 |
| 新增MCP使用者（代號nu1103，測試人員） | 資安 | Patrick | 組長 | — | 11/02組長口頭交辦（組長以LINE聯繫本人）。11/03寄信請組長協助確認登入email（PPC自通訊錄查得，網域`@iii.org.tw`）與Claude方案（Free僅能加1個連接器）。流程：Dashboard建Auth帳號（Auto Confirm）→`mcp_add_user_nu1103_20261103.sql`（單一`DO`區塊；前置檢查：`sf_mcp_users`欄位存在、Auth帳號恰1筆、已確認、未在白名單；自檢：白名單+1、role＝reader）→交易外驗證3列。密碼由PPC設定、另一管道交付；試辦期間使用者無法自行改密碼，忘記時由PPC於Dashboard重設。帳號資訊與腳本不入repo。**待**：組長回覆 **11/13待確認**：11/06紀錄已以Email通知建榮重連（第3位測試者），若nu1103即建榮則本列結案 |
| 地方平台盤點：臺北市品牌對應、其他20縣市初篩 | 資料品質 | Patrick | — | — | 10/29：臺北市數位補給站官網逐頁計數完成（方案377、AI相關89）；供應商以品牌列示、未列統編，與中央平台業者的對應待查證（查證前只寫「品牌相同」）。其他20縣市初篩待執行（Chrome任務檔已備） |
| 上架要求比較後續：補齊文件、同仁獨立判讀 | 資料品質 | Patrick | — | — | 10/29完成第一版（依各平台上架須知原文逐項判定，每項附條次，三種計分方式交叉檢驗）。部分平台網站禁止自動擷取，文件須人工下載；待補齊後重做相關項目，並請同仁以空白表獨立判讀，檢驗「部分符合」判定的一致性。內容見內部紀錄 |
| MCP ~~v1.4~~（版本號待定）：`it_code_rank`篩選（R1／R2名單） | 後端 | Patrick | 組長 | — | 11/04組長需求：查稅籍62/63排第1、2順位之名單，MCP無此參數。v1.3上線後另開PR：`search_companies`、`search_solutions`新增`it_code_rank`（integer array，0～4），null（不在名冊）不得視為0、`notes`揭露不在名冊筆數，回傳`it_code_rank`與`tax_primary_name`，維持「標示不重排」。**11/06補充**：實測資廚管理顧問（iCHEF）`it_code_rank = 0`（稅籍主業「電腦套裝軟體批發」），篩選說明須提示代號為自行申報、少更新，避免誤排除；另評估但書同時揭露兩個分母（全表1,103／有上架方案736）。**11/10**：v1.4.0改為防外流與每帳號額度（見「MCP試用回饋處理」列），本項版本號順延、規格內容不變 **11/13**：v1.4.0已上線；本項排v1.4.1或v1.5，待組長決定（第一階段回報後一併詢問） |
| GCIS資本額寫回資料庫 | 資料品質 | Patrick | Patrick | ~~11/13~~ 下週 | 11/04健檢：`count(capital)` 600／1,103（54.4%）；國眾電腦`capital = 2147483647`（INT32上限，上游截斷）；口徑混雜（資本總額與實收資本額）；`b05_matched = true`但`it_code_rank is null`之矛盾筆數。GCIS已查1,092家（另11家為非公司組織或統編9碼）。**待決**：覆蓋`capital`，或新增`capital_total`／`capital_paid_in`／`capital_checked_at`。執行前先週備份。**11/06**：`information_schema.columns`確認`capital`為`bigint`（可存1,200億），國眾2,147,483,647確定為上游截斷，**寫回前不需改型別**。設計方向「雙層圈」：大圈＝資本總額≥1億（`capital`）、小圈＝實收資本額≥1億（`capital_paid_in`），實收必≤資本總額；有限公司無實收、資本總額即出資額，兩圈皆計入，以`capital_basis`記錄組織別；現行117家因欄位混雜，兩個圈都不是。11/06週備份6.80 MB可作寫回前備份 |
| SF資料庫資料修正：統編錯誤4、重複2組、統編9碼1、更名20、非存續約20 | 資料品質 | Patrick | — | ~~11/13~~ 下週 | 11/04 GCIS查證發現。統編錯誤（DB統編對應到他公司）：冠全資訊27386822（正確24385883）、蹦點科技54538788（正確52486709）、台眾電腦84334261（正確84332897，DB另有正確筆）、華雯資訊54885843（正確54784535）；重複：台眾電腦、萬物智通系統工程行（93056611／86570312，後者五類登記查無）；`111800717`為9碼。處理：標示不刪除、先備份、SQL先SELECT確認筆數；另以「名稱相同、統編不同」全表檢查其他重複 |
| 大型資服業者名單：官網／Email待確認人工確認 | 資料品質 | Patrick | — | 11/11 | 469家中官網待確認58、Email待確認13、Email疑誤2；確認官網是否為公司自有網站並標示相同統編，更新後提供更新版 |
| 概況統計附錄7（SLA法規對照）條文核對；金融業委外規範補查 | 資安 | Patrick | Carrie | — | 11/05附錄7-4引用之條文來源為二手資料（臺北市法規查詢系統、律師事務所文章、新聞），正式引用前以全國法規資料庫核對；資安法2025年修正後子法用語已調整 |
| 主要業者名單來源資訊待提供者回覆 | 外部協作 | 元甫 | 元甫 | — | 11/06已以LINE說明分工（提供者負責來源與收錄決定；PPC負責正確性QC與簡報）並附QC檔。待回覆：Landscape平台正式名稱、匯出日期、比對依據（統編或名稱）；解散10家、經濟部查無資料32家是否保留。報告目前全數保留並揭露 |
| `companies`混入需求方企業約59家 | 資料品質 | Patrick | — | — | 11/06：`cases.linked_company_id`（導入企業）62筆全在`companies`，其中僅3家有方案、0家為提供廠商；`provider_linked_company_id`25筆全在SF。影響：含金量分層、資本額涵蓋率分母（1,103含需求方）、公司統計皆須先區分角色 |
| 資本額品質標準定案 | 資料品質 | Patrick | Patrick | ~~11/13前~~ 下週 | 11/06草案（依用途：內部探索已可用；對外引用未達標）：完整性以有上架方案736家為分母（目前552／736＝75.0%，全表600／1,103＝54.4%）、口徑單一並記`capital_basis`、已知錯誤0、記`capital_checked_at`；有效性已符合（無0或負值） |
| 智慧雨林擴散案試點：待確認2家 | 資料品質 | Patrick | Patrick | — | 11/10 Chrome官網查核：喬思齊科技（83159672，稅籍為顧問業）JustAI智能客服／企業助手——與計畫「AI智慧顧客經營與門店服務方案」對應不明確；慧通智聯（83157246，本業AIoT硬體製造）VISION MASTER——官網無「AI視覺安全管理系統」。PPC決定先不收，待更直接證據。11/10補查：商業周刊2026/05/29智慧雨林計畫成果報導有「JustAI一站式餐飲平台」（協助50家手搖飲門市），但官網無產品頁，依官網原則不採；每月稽核時查看喬思齊官網選單是否新增。慧通智聯搜尋無新證據 |
| MCP試用回饋處理與輕型方案（整合路線圖） | 後端 | Patrick | Patrick／Alex | — | 11/10：建榮提交MCP使用memo（11項，Free方案）；組長回信請PPC先處理「資料會被全帶走」、可給殘缺欄位，並提醒資料資產須長期經營。以SF MCP v1.3.0實查驗證：①匯出——`search_solutions` `limit`≤50、`offset`≤5000，約21次呼叫可翻完正常1,012筆；`describe_data`第十節原寫「需要匯出檔案時…用你自己的工具輸出」；`sf_mcp_touch`每分鐘30次但`RATE_LIMIT_ENFORCE=false`，且21次在上限內 ②價格——`monthly_price`、`subscription_months`、`price_tier`欄位已存在，抽查15筆皆null ③案例——Cases 115筆，MCP 8個工具無一可查，AI誤把方案來源「案例反推補建」（6筆）當案例 ④認證——只有`has_certification`布林值 ⑤財會——9類category無對應；keyword「財務」29筆、「會計」13筆（正常方案）。分類A資料安全／B正確性／C MCP範圍／D完整度／E非問題，嚴重度：嚴重＝外流不可逆、中等＝AI給錯或誤導答案、輕微＝不完整但有揭露。產出`MCP回饋_問題分類ABCDE.png`、`MCP回饋_執行順序.png`，條列信回覆組長（不採全面刪欄位，改控制「可帶走的量與粒度」）。**組長方案B**（自有AI平台→多LLM→MCP Gateway→自建MCP Server→內部DB／外部MCP）：sf-mcp已是獨立MCP server（邏輯獨立，主機為同專案Supabase Edge Function），組長原以為架在AI Agent上；決定**輕型先行、不搬主機、不建Gateway、不接外部MCP**；輕型＝v1.3.1＋v1.4.0＋Agent獨立性驗證（非claude.ai客戶端以Agent專屬帳號接入）＋每週五指標（活躍帳號≥3連4週、1個Agent連2週、外流0、維運≤2小時／週、費用NT$0、≥1件接外部資料真實需求）；中型＝MVP Gateway＋1外部MCP；重型＝院層級。路線圖`MCP整合路線圖.png`：軌道一 v1.3.1→v1.4.0→獨立性驗證→v1.5.0 `search_cases`；軌道二 查原始表→清理資策會產業調查→補`company_id`；第8項前台個人帳號待組長；原則「合併規劃、分開交付」。**v1.3.1**：Codex PR #305（分支`feat/sf-mcp-v1.3.1-describe-data`，`1ac49cc`、`818cefd`）；Claude拉實際diff審查——只改`index.ts`（第1、36、86、96、131行）與`tests/sf-mcp/sf-mcp-v1-2.test.mjs`（第292、315～317行）＋SYNC檔，文字與規格逐字相符，本機`npm test` 84／84。**11/11**：PR #305 squash合併（`8947081`），main的`index.ts`與審查版SHA-256相同（763行）；Dashboard部署完成（含PR #304智慧雨林說明文字）。**待**：新對話驗收3句（whoami 1.3.1；「匯出全部方案」不翻頁；財會搜「財務」「會計」不帶category）→通過後交付`CODEX_PROMPT_sf-mcp-v1.4.0.md`。**v1.4.0規格定稿**（`spec_sf-mcp-v1.4.0_quota.md`，交付須等v1.3.1合併）：offset上限search_solutions 200／search_companies 100；清單`price`→`price_range`（破壞性變更，`get_solution(s)`保留精確價格）；`sf_mcp_users`加`account_type`、`daily_limit`；新表`sf_mcp_daily_usage`（user_id、usage_date、tool_name、calls、rows_returned）；函式`sf_mcp_quota_check()`、`sf_mcp_quota_consume(p_tool, p_rows)`（security definer、白名單、p_rows 0～50）；whoami回傳quota；`RATE_LIMIT_ENFORCE=true`；新增`docs/sf-mcp-changelog.md`。已知限制：額度使外流變慢、留紀錄，非不可能 **11/12**：v1.4.0 PR #308 squash merge `7850faf`（16:15）：每帳號每分鐘30次限流、方案明細每日額度預設300筆（可逐帳號設1～5000，臺北時間00:00重置）、`sf_mcp_daily_usage`逐日逐工具用量、清單改`price_range`級距、`search_companies`每頁上限50→10、offset上限方案200／廠商100、`whoami`顯示額度；migration `20261111_sf_mcp_v1_4_quota.sql`。**11/13**正式站確認：`data_status` server_version 1.4.0、`whoami`回傳quota（migration已生效） **11/13第一階段進度**（11/10寄組長「執行順序」圖）：①describe_data修改✅v1.3.1（11/11）②防外流✅v1.4.0（11/12）③前台API驗證⏳——11/10信中「前台API目前沒有驗證」有誤（9/8起除`stats`外皆`requireAuth`），實際缺口為個人帳號與存取紀錄，即PR #156，待組長決定復工。**回報方式**：PPC決定先完成v1.4.0補驗收再回報；回報信合併三件事（第一階段成果、請組長與建榮重新連線、前台API更正），草稿已備。第二階段（4清理資策會產業調查、5補`company_id` null、6 `search_cases`）回報後接續；另承接v1.2後續殘項排v1.4.1 |
| 「資策會產業調查」price欄位異常與方案名稱為報價品項 | 資料品質 | Patrick | Patrick | — | 11/10 MCP查證：該來源133筆中price≤1,000元22筆，其中18筆為1～10元（如`SOL-FIELD-0111`「出境標準3人版系統費」3元、`SOL-FIELD-0029` 1元），跨10家以上公司，category全為null，部分company_city為null；名稱多為報價品項（「出境標準5人版系統費」「GALAXY全模組三年」）。判斷為匯入時欄位對應問題，非個別誤植；price原意（等級、人數或單位）未確認前不改值。步驟：①回查攻頂PO原始調查表該欄定義 ②名稱、價格、category一次清理（DRY_RUN→小批→全批→驗證，留痕）。對應MCP整合路線圖軌道二第5、6項（回饋B1、B2、D財會） |
| 院長簡報後續：附件A6版本更正、報告連結去留 | 專案管理 | Patrick | Patrick | — | 簡報`產業資料庫專案報告_20261111.pptx`11/12已寄組長。A6將v1.3.1寫為「待合併」、v1.4.0寫為「規格已定稿」，實際分別於11/11、11/12合併上線，下一版更正；p.8與A2的7/13、9/07報告連結含`pcc329`帳號與對內報告內容，轉寄範圍擴大前決定保留或移除 |
| 更新Codex工作區「狀態追蹤紀錄」過期待辦 | 專案管理 | Codex | — | — | 11/16：新開Codex對話串僅附規格書未附文字指令，Codex讀取專案工作區狀態追蹤紀錄（line 32）後，誤以為要處理其中兩項資料庫待辦（新創嚴選網16筆改已下架、農業雲市集數位館逐筆複核）並詢問SOL編號。兩項實已完成（10/23、11/02，見P1刪除線列）。紀錄未更新前，同專案新對話串仍可能被誤導，甚至重複寫入 |
| Codex規格書範本v2.1：卡住處理新增第4條 | 專案管理 | Patrick | — | — | 11/16：PR #309回報時Codex主動列出規格未涵蓋的公司頁`title`tooltip（顯示原始`record_status`字串），既有3條卡住處理皆未直接涵蓋（tooltip為動態資料、位於列出的檔案內）。新增第4條：「發現規格未涵蓋、但會影響本任務目標的情況（即使在列出的檔案內）：不要自行決定處理方式，在回報或SYNC中列出檔案、行號、現況與建議，等確認後再處理」。自11/16起每份規格書與Codex指令皆附此條。**待**：PPC貼入`codex_規格書範本_v2.md`並改版號v2.1（範本不在Project文件與solution-finder repo） **11/17–18補充三條經驗（待併入範本）**：①需求只要顯示資料，就逐格寫「載入中／載入失敗／欄位缺失（null）／真的是0／正常」五種狀態（11/17首頁數字列因只寫兩種，Codex兩度停下詢問）②修改規格某一條時，同時寫明哪些維持原樣（11/17 Claude把「整頁錯誤分支維持原樣」寫成「—只適用於`/api/stats`失敗」，漏掉載入中情況）③禁止事項寫到「指令＋選項」層級：11/17指令寫「禁止`--mirror`」，同時擋到必要的`git clone --mirror`，本意只禁`git push --mirror`，Codex發現矛盾後停下詢問 **11/19補充四條（待併入範本）**：④新測試須證明修正前會失敗（PR #314品牌文案測試掃描0個檔案仍回報通過）⑤正向與反向成對驗證（範例chip不呼叫AI＝0次，須同時驗手動搜尋仍呼叫AI＝1次，否則AI被整個關閉也會通過）⑥驗「結果對不對」而非只驗「有沒有結果」（30次點擊皆有結果，但chip文字寫企業規模、實際未套用規模篩選）⑦規格外的程式修改不得包在驗證或commit步驟中（11/18「重驗」步驟內含修改`index.html`、11/19 commit前加入未要求的`uniqueCategories`，後者已退回）；修改舊測試讓它通過前，先確認被改變的行為是本次刻意要改的 |
| AI搜尋解析修正（`api/claude.js`提示詞＋前端） | 後端 | Codex | Patrick | 11/19–20 | 11/17正式站實測發現：①關鍵字取太長——「食品業批號追溯」解析為關鍵字「批號追溯」0筆，「追溯」47筆（正常36）②類別與關鍵字重複篩選（類別醫療照護＋關鍵字醫療照護），描述未出現該詞的方案被誤刪 ③地區語意：SF「區域」為廠商總部，「離島地區的醫療照護系統」解析為區域「其他」，與使用者意圖（能服務離島）不同；雲端軟體不受總部地點限制 ④「桃竹苗」只能對應「北部」，範圍含北北基（470筆）。同一句兩次解析結果不同（關鍵字「醫療照護」／「醫療」）。修法方向：取最短核心詞、類別與關鍵字相同時不加關鍵字、0筆時提示「移除『○○』可找到N筆」；③④規則待PPC確認，④需前端新增縣市篩選，另評估。**先建約20句測試問句集**，修改前後各跑一次 |

### 原P2（79 項）

| 項目 | 分類 | 執行人 | 決策人 | 預計時間 | 狀態 |
|---|---|---|---|---|---|
| S3優先3：全庫周邊表外鍵驗證 | 後端 | Patrick | — | — | 未執行，非急迫 |
| data_sources表拆分「主辦單位」與「執行單位」欄位 | 後端 | Patrick | — | — | 9/7排查連結時發現，非急迫 |
| feedback.html、system-board.html兩條失效連結 | 前端 | Patrick | — | — | 搬移前既有問題。**10/1更正**：先前我寫「feedback.html不存在」未經驗證有誤——`solution-finder`的`public/feedback.html`與`api/feedback.js`都存在（該頁寫入Airtable，見Airtable退場評估）；repo中找不到的是`system-board.html`。待PPC實際開啟網址確認連結是否可用 |
| 貼標與搜尋排序DEMO | 外部協作 | Rio Hsu | — | 9/11 | 追蹤中，Rio為專案負責人，Patrick工作已結束 |
| 萬物智通(93056611)疑似空殼重複記錄 | 資料品質 | Patrick | — | — | 0方案掛靠，另一筆(86570312)有1方案但region='其他'待查證實際地址；發現時機為排查該筆region異常時 |
| gov_registrations 前端能量登錄badge呈現方式 | 前端 | — | Alex | — | 已暫緩，UI方向未定 |
| CDM分類前端badge呈現方式 | 前端 | — | Alex | — | 已暫緩，UI方向未定，可能與上項合併規劃 |
| statusUpdate.html「工作記事」空狀態顯示落差（無日誌內容時重複印出待追蹤事項表格） | 前端 | Patrick | — | — | 非嚴重bug，列入下次規格書修正 |
| ISO27001等國際標準認證資料蒐集 | 資料品質 | Patrick | — | — | 信任訊號功能延伸討論時提出；資料庫目前無對應來源，需外部查證，工作量不明，與信任訊號本次規格分開處理 |
| 「政府關係指數」量化模型評估 | 資料品質 | Patrick | Patrick | — | PPC提出以獲獎層級/政府計畫參與廣度/官方登錄深度做加權分數；現有資料（awards.host_org、solutions.program_type、gov_registrations.registration_category）可支撐，但需先定義方法論（標準化、權重理由）；需與現有「信任驗證」清單分開呈現，避免被解讀為替政府計畫背書；範圍與工作量待評估，暫不排入本次PR |
| 新增使用者登入紀錄表（login_logs） | 資安 | Patrick | — | — | Phase2已讓session帶有userId，具備記錄基礎，但尚未建表寫入；欄位初步構想：user_id(FK)、login_at、ip_address |
| 政府軟體採購網基準建立：本庫100筆為同仁挑選子集，與網站總數不可比 | 資料品質 | Patrick | — | — | 10/2：網站套裝軟體5,804／雲端服務36／資安健診27；本庫100筆（資安合規67等）7/21由III同仁提供、81筆無網址。每週只看存活與最新消息日期 |
| Supabase Egress用量觀察 | 後端 | Patrick | — | — | 9/24查看Free plan本期用量3.27／5GB（約65%），待確認計費週期重置日與主要流量來源 |
| PM需求調查問卷（網頁表單）暫停，恢復時需上傳兩個檔案 | 專案管理 | Patrick | Patrick | — | 10/1頁面與資料庫都已就緒（22題＋Q2b諮詢對象題；必填姓名；存取碼可由連結`?code=`帶入；80項自動測試通過），但**尚未上線**（repo中`docs/pm_survey_20260930.html`不存在、`index.html`未更新）。恢復只需上傳`docs/pm_survey_20260930.html`與根目錄`index.html`，並用真實存取碼自測一份再發給同事。資料表`pm_survey_responses`目前0筆；分析完成後須刪除原始回覆 |
| `target_industry`多套詞彙正規化 | 資料品質 | Patrick | — | — | 10/1發現：同樣是「金融業」，雲市集寫法「金融保險」（52筆）與主計總處寫法「K金融及保險業」（57筆）並存，前者存成單一字串以「, 」分隔、後者以「；」分隔。官網首頁`api/claude.js`對照表只命中一套（金融52→詞根112、零售225→363）。MCP已改用詞根；治本是建立統一產業分類與對照表（同地區詞彙問題） |
| `service_region`兩套詞彙並存與缺口 | 資料品質 | Patrick | — | — | 10/1：同一欄位混用「北北基／桃竹苗／中彰投…」與「北部／中部／南部／東部」，另有「離島地區」（4筆）與「離島/其他」（267筆）疑似同義；空白1,064筆（47%）。目前MCP不提供服務範圍篩選，客戶位置類需求（例：高雄飯店找全台可服務的廠商）做不到，列入v1.1候選 |
| 臺灣雲市集疑似下架方案逐筆驗證（按需求驅動，先做資安61筆） | 資料品質 | Patrick | Patrick | — | 10/1：疑似1,188筆中1,031筆來自臺灣雲市集，原因「平台停止服務未逐筆驗證」（是稽核判斷，**不是偵測機制出問題**）。關鍵字「資安」204筆＝125確認在架＋79疑似（61臺灣雲市集＋18其他）；**61筆`website_url`全空**，無法直接開網址驗證。建議先排除商工登記顯示歇業者，再以廠商官網為逐筆證據，依SOP恢復需逐筆證據 |
| 官網顯示疑似下架方案的比例（疑似佔前台可見52%） | 前端 | Patrick | Alex | — | 10/1：2,268筆前台可見中1,188筆為疑似（設計決策：未逐筆驗證不隱藏），比例高，使用者可能誤以為皆可用。MCP的回答會標註，官網是否加註標示為產品決策，另案評估 |
| 搜尋與排序邏輯目前有兩份實作（官網JS＋資料庫函式`sf_search_solutions`） | 後端 | Patrick | — | — | 10/1：以官網自身程式碼為標準答案做28項對照測試確認一致。長期應讓官網改呼叫同一個資料庫函式，單一實作；首頁邏輯改動前須同步修改函式並重跑`sf_search_parity_gen_test.js` |
| 舊HS256 JWT密鑰仍被信任 | 資安 | Patrick | Patrick | — | 10/1查證：JWT Signing Keys目前使用中為ES256（ECC P-256），舊的Legacy HS256為Previous key。**不可按Revoke**：網站的anon／service_role仍是舊密鑰簽的JWT。要真正封死，須先把Vercel換成新式`sb_publishable_`／`sb_secret_`金鑰，再撤銷舊密鑰；獨立加固專案 |
| 資料審查：`AgentFlow 智動客服解決方案`摘要與名稱矛盾、同名「A.I.智能客服大使」兩筆 | 資料品質 | Patrick | — | — | 10/1驗收時發現：前者名稱與標語是客服、簡述卻是製造業ERP整合；後者資料庫有兩筆同名方案，欄位命中情況不同，可能是不同公司或重複記錄，尚未查；10/2補：全庫有效方案中「同名＋同公司」重複組95組、涉及198筆（多為同一產品同時上架多個平台，如SME AI平台／臺灣雲市集／雲市集工業館），詳見P2「重複列」；另`SOL-0491`方案名稱為「缺」（已標已下架_資料異常） |
| 跨平台重複列：同名＋同公司95組、198筆；「累計方案」計來源列數而非不重複產品 | 資料品質 | Patrick | Alex | — | 10/2驗收評論搜尋時發現同一方案出現兩次。成因是同一產品上架多個平台各存一列。影響：搜尋結果重複、儀表板「累計2,268」不等於2,268個不同產品、所有「有幾筆」的回答。**產品決策**：一個產品一列，還是一個平台上架一列（目前）；需與Alex討論，勿先改資料 |
| MCP信任訊號缺口：資安CDM分類、案例實績佐證、跨N種計畫 | 後端 | Patrick | — | — | 10/2：官網卡片有、MCP未帶；獲獎已於v1.0.4補上。CDM表已對`authenticated`收回SELECT，若要提供需先評估；v1.1依組長測試6的真實問題決定優先序，另含`ids_only`模式與服務範圍篩選 |
| ~~方案探索使用量極低（10月僅約2次）~~ AI功能使用量：方案探索仍有使用、AI顧問問答停用 | 專案管理 | Patrick | Alex | — | **10/12下午更正**：上午以8/14單價（約NT$0.6／次）把Console US$0.04換算成「約2次」是錯的——方案探索AI搜尋（`api/claude.js`）用Haiku、max 300 tokens，單次約US$0.002；Search_Logs顯示10月1–12日**11次**（9月134次），與US$0.04相符。真正停用的是AI顧問問答（`api/ask.js`，Sonnet），最後一筆9/7。使用分布：5–6月測試期集中（ask 793／802、search 925／1,212），之後明顯下降。可與PM需求調查一併檢視 |
| Airtable CSV備份與私密檔清理 | 資安 | Patrick | — | — | 10/12：Ask_Logs、Logs、Feedback三份CSV存OneDrive備份資料夾（Airtable停訂閱後即原始資料最後副本）；刪除下載資料夾的`20261012_import_airtable_history_PRIVATE.sql`（含使用者問題內容） |
| 6張表RLS開啟但無policy待確認（看板SOL-9） | 資安 | Patrick | — | — | 9/23自舊看板移入，10/13同步看板時補進本表：INFO等級、預設拒絕，確認是否有功能需要anon讀取。10/14看板標題改泛稱「資安加固項目C」（公開Issue #182；改名在Issue時間軸留有舊標題紀錄，因預設拒絕、非可利用弱點，判定不刪除重建） |
| 農業雲市集「悠由農」容量參數落差30→32公頃（看板SOL-25） | 資料品質 | Patrick | — | — | 9/23自舊看板移入：屬內容更新待辦 |
| PR #202：方案探索頁SOL-0005真實Preview截圖未取得 | 前端 | Patrick | — | — | 10/5：方案探索頁無名稱搜尋入口，Codex以本機fixture補驗，並在SYNC中標明「非Preview截圖」；首頁兩筆（SOL-0005正向、SOL-0911反向）為真實Preview。正式站有機會遇到時順手確認即可 |
| 商業服務業專區：10/05「多店升級（第二梯次）」入選名單；單店導入第三梯 | 資料品質 | Patrick | Patrick | 10/20後 | 10/14輕量檢查發現。本庫117筆來源為「單店導入」第一、二梯（10/2結案），多店升級為不同路線、本庫未收錄。①先由Chrome唯讀確認10/05附件是「服務提供者＋方案」名單（可收錄）或「獲補助店家」名單（不收錄）②若為方案名單，先與現有43家比對，再交ETL依收錄篩選標準評估，不直接入庫 ③10/20上架受理截止後追蹤單店導入第三梯名單（117筆的直接延續，優先） |
| 關鍵字子字串誤中：英文單字含 ai（email、retail）也會命中「AI」 | 資料品質 | Patrick | — | — | 10/14：臺北市關鍵字「AI」169家，以`is_ai=true`篩為152家，差17家；可能為英文字誤中，或確有AI功能但`has_ai`未標。回答數字須說明定義（Skill已含「數字附定義」）；是否改為詞邊界比對，或推薦以`is_ai`為準，另評估 |
| 選字即時搜尋：方案／公司內文左鍵選取 → 浮動提示 → Google搜尋 | 前端 | Patrick | Patrick | — | 10/14 PPC提出：串聯SF網站與網路搜尋，讓使用者即時查證、提升資料立論性；細節與製作順序待討論。設計原則（10/14討論）：①並陳不取代——提示框同時顯示SF查證資訊（來源／最後查證日／`record_status`）與Google入口；SF回答「能否透過政府計畫取得」，Google回答「市場上是否仍可買到」②線索要查證——使用者回報寫入`feedback_submissions`、原狀態不動、人工查證後新增紀錄（官網仍販售≠仍在計畫平台上架）③只宣稱實際做到的事——新鮮度揭露到每筆層級，不寫全站口號。參考：SME AI 279筆無網址，選字搜尋為其唯一查證管道 |
| `manufacturing.html`公司資料面板是否同步顯示email／手機 | 前端 | Patrick | Alex | — | 10/15：該頁同樣呼叫`/api/company-detail`，PR #257後API已回傳`email`／`mobile`，但面板未顯示（規格明訂不改此頁）。是否顯示另案決定 |
| 向Alex同步聯絡資訊實際覆蓋率 | 專案管理 | Patrick | — | — | 10/15：同意開放手機時依據為帳面563支，實際可用217支（32%）；email約96%才是主要聯絡管道；聯絡人僅涵蓋568／1,017家公司（約44%公司展開後為「暫無資訊」） |
| Supabase Advisors提示未查看 | 資安 | Patrick | — | — | 10/15 Dashboard左側Advisors顯示紅點，未點開；常見為RLS或function `search_path`提醒，與P2「6張表RLS無policy」可能重疊 |
| `sop/maintenance_checklist.md` 🔴區塊對應的首頁元素已不存在 | 文件 | Patrick | — | — | 10/19週封存時依清單檢查`index.html`：`ws-date`、`ws-conclusion`、`ws-item`、`decision-item`只剩CSS定義，頁面已無對應元素，「69筆真實案例」字樣亦不在；首頁已改版但清單未更新，清單待依現行首頁改寫 |
| 同事公司名單查詢（臺灣雲市集上架年份） | 外部協作 | Patrick | — | — | 10/19已回信：SF無上架年度；18家中5家有雲市集方案、3家來源非雲市集、10家查無。**待對方**：110～113年名單（收到後以統編優先比對，若為完整名單可評估回補SF雲市集缺漏，須先確認來源與使用授權）、1家登記名稱不同之統編、四題功能調查。年份為對方需求，未回覆不主動追 |
| 公司查詢功能（第二種使用目的：以公司查資料） | 前端 | Patrick | Alex | — | 10/19定案：首頁B1雙入口（查公司／找方案兩張等大卡片各帶搜尋框，不採單一框自動判斷）；單筆查詢＋公司檔案頁先做，批次比對延後；資料結構圖（業務版ERD）只放資料來源頁、首頁與其他頁不加引導連結。進行方式：先在Preview做出可操作成果，再向Alex報告後merge。拆3個PR：**PR 1存取紀錄＋搜尋紀錄欄位 ✅（#259）**→PR 2公司搜尋與公司檔案API→PR 3首頁、公司頁、ERD。D2～D5採預設：名稱「查公司」、公司頁已下架預設隱藏、名稱只比公司名（去後綴）、查無時提示開頭相同的公司。**10/20上線**：PR 2 #260（公司搜尋API）、PR 3 #261（首頁、公司頁、ERD）——#261疊在#260上，目標分支為`feat/company-search-api`，merge後未進main，另開#263（base main，內容與#261逐檔相同）補併；#264聯絡資訊卡移到統計卡片下方、來源群組與方案依正常→疑似→已下架排序；#265首頁標題移除「查公司，或描述需求找方案。」，說明改為「收錄2,268筆數位轉型方案與1,102家資服業者」（業者數取`/api/stats`的`companyTotal`，與查公司範圍及儀表板一致）；資料來源頁ERD（10實體、5題常見問題）隨#263上線，codeload確認與#261相同；#292首頁方案數載入中或載入失敗時顯示「—」 |
| 26筆名稱缺漏方案以描述補回真實名稱 | 資料品質 | Patrick | — | — | 10/20：8月triage有15筆為「公司唯一方案→優先修復」；名稱雖缺，`description_short`多半完整（例SOL-0075元翰智慧「流程優化解決方案，透過任務自動化、數據整合與分析…」），可據描述與公司名查回產品名。補回時同步解除null並留痕 |
| ETL匯入驗證：拒絕佔位字與空白名稱 | 後端 | Patrick | — | — | 10/20：資料庫約束已規劃擋下佔位字（缺、缺漏、待補、無、-、—、N/A、NA、null、?、？），ETL（`ai_batch_etl_lib.py`）應在匯入前先驗證並回報，而非等資料庫拒絕 |
| `solutions.company_id`加`NOT NULL` | 後端 | Patrick | Patrick | — | 依賴P1「205筆上架方案無`company_id`」清理完成；含已下架方案一併檢查 |
| 工業館7/21匯入來源查證 | 資料品質 | Patrick | — | — | 11/02：資料庫無公司的94筆，品牌整批不在現行三頁（軟體授權類為主），疑為舊網站目錄；查原始匯入檔確認來源與匯入時的頁面 |
| `AGENTS.md`禁令文字過時：「禁止修改`api/solutions.js`」 | 文件 | Patrick | Patrick | — | 10/30：該檔近期多次經PR修改（#200、#204、#205、本次輸出功能），實務已是「經核准、以等價測試保護後可改」。本次例外已於PR說明註明不延伸為日後授權。待改寫禁令為「修改須經核准並通過等價測試」。11/03：PR #299再次核准例外（範圍限兩館分組）；計數器（P2）將再需要一次 |
| 指令驗證工具與Codex核准自動化（構想） | 專案管理 | Patrick | Patrick | — | 10/30提出：把核准判斷（動詞／參數／符號、寫入前防呆、藏錯誤寫法、寫入範圍、敏感內容）寫成規則，以今天的實際案例為題庫（含應放行與應攔下兩類）。階段：①貼上檢查工具 ②Codex `PreToolUse` hook（自動放行確定唯讀、自動拒絕確定危險；寫入與push一律人工；hook失敗時轉人工）③不確定者交Claude API提供意見。Codex `prefix_rule`只比對開頭，不能完整表達唯讀（如`git branch -D`、`git diff --output`），push須一律prompt |
| 農業雲市集數位館（93筆） | 後端 | Patrick | — | — | 9/30編號比對＋Chrome逐筆驗證完成：73正常／1疑似／19已下架。僅剩`SOL-1423`（錢老闆防錯一鍵通）待判：頁面仍在但已改放其他商品，無法排除功能併入同公司其他商品，維持疑似。**11/02**：71正常／1疑似／21已下架 |
| 本機工作區整理（solution-finder-pr-work） | 專案管理 | Patrick | — | — | ~~9/23盤點，8個舊副本待刪除~~ 9/24已刪除8個（內容皆在GitHub）；`api-auth-phase1`經`git cherry`確認4個commit未在GitHub，保留待PR #156復工時確認；taskboard workspace路徑待建立正式工作區後更新。**11/18**：git歷史已重寫，所有舊clone與worktree失效（從舊clone push會把已清除的資料推回）。刪除前須先列出各工作區未推送的commit（含`api-auth-phase1`的4個），以`git format-patch`保存、不得push；已寫入改名PR規格書步驟0 |
| solution-finder repo缺`.gitignore` | 資安 | Patrick | — | — | 10/1：已查目前repo內無金鑰；但`SUPABASE_SERVICE_ROLE_KEY`同時存在Production／Preview／Development，若在repo資料夾`vercel env pull`再`git add .`，可能把繞過RLS的金鑰推上公開repo。補`.gitignore`（`.env*`、`.vercel`、`node_modules`）為極小PR **11/19**：Codex在`tests/sf-mcp/`執行`npm ci`後產生`node_modules/`，因`.gitignore`未排除，若用`git add .`會一併提交；本次因`git add`逐一列出檔案而未發生 |
| 系統性權限防線：新表預設權限與每月授權稽核 | 資安 | Patrick | — | — | 10/2：Supabase建新表時預設把完整權限給`anon`與`authenticated`，今天兩張新表是手動收回的。建議`ALTER DEFAULT PRIVILEGES`改為最小權限，並在每月稽核加一項「列出anon／authenticated寫入類授權與預期比對」；MCP路徑已實測無任何寫入途徑（見當日細節）。**10/27再發現**：`platform_profiles`（儀表板盤點總表資料，SQL Editor手動建立、repo無遷移檔）`anon`／`authenticated`各有全部7項權限，僅靠RLS（無policy）擋住；已以`20261027_platform_profiles_revoke_public.sql`收回（見10/27）。手動建表是預設權限漏洞的主要來源 |
| 每週輕量檢查自動化評估 | 後端 | Patrick | Patrick | — | 10/14：伺服器端抓取農業雲市集回傳SERVER_ERROR，瀏覽器正常（網站擋非瀏覽器請求，非網站故障）。自動化須：①結果分「存活／無法判定／失效」三種，抓取失敗先歸「無法判定」，兩個獨立管道都失敗才判「失效」②同一來源單次大量變動即停止 ③偵測與通知可自動，寫入`record_status`前須人工確認。單次連不上不等於方案下架。11/02：實際耗時5分鐘，漏做兩週的原因是遺忘而非耗時，至少先加每週五提醒 |
| 週報網站「專案應用」分頁：加回簡報連結、確認可公開名稱 | 專案管理 | Patrick | Patrick | — | 10/21 PR #14僅放互動儀表板卡片（通用標題、需密碼登入）。簡報連結待確認分享範圍為組織內才加回；委託專案正式名稱是否可公開列出待組長確認。**10/23 PR #14已merge**（僅`index.html`）；簡報連結與可公開名稱仍待確認 |
| `platform_profiles`遷移檔入repo＋補記建表DDL | 後端 | Patrick | — | — | 10/27：權限收回遷移已執行；`platform_profiles`本身無建表遷移檔，重建資料庫時會遺漏。下次Codex交付時一併入repo，建表DDL可自備份檔擷取 |
| 綠色通關現行適用範圍查證 | 資料品質 | Patrick | — | 10/30 | 10/27：簡報研提方向①「資格互認」以SME AI綠色通關為先例；其例舉的臺灣雲市集已停止服務，機制是否仍運作未查證。查證前簡報標註「現行適用範圍待確認」 |
| 儀表板密碼更換 | 資安 | Patrick | — | — | 10/23：分享範圍擴大後應更換。簡報交付告一段落後更換，新密碼不以email傳送；細節見內部紀錄 |
| 誤傳檔案後續處理 | 資安 | Patrick | 世威 | — | 10/23：參考資料誤上傳至公開repo，PPC已刪除，10/27確認main已無；後續處理細節見內部紀錄 |
| 儀表板小修：AI方案數加註正常數、更新過時說明 | 前端 | Patrick | — | — | 10/23：廠商表AI方案數含疑似下架（例：廷宇網路顯示11，正常4，列候補），讀者難理解；改為同時顯示正常數。「建議的下一步」第01步「確認臺灣雲市集現況」已過時 |
| 候補11→10差異查證（~~共契AI佔比~~） | 資料品質 | Patrick | — | — | 10/23：規格背景11家、線上View為10家，疑與新創16筆改已下架有關，未查證；共契AI佔比簡報待補。備份已完成，可執行唯讀查詢。10/29：依世威意見移除軟體共契，共契AI佔比不再需要；候補差異仍待查 |
| 補助平台盤點簡報與SF收錄範圍對照 | 資料品質 | Patrick | — | — | 10/23對照組長提供的「數發部&經濟部數位工具補助平台盤點表」（4平台）：4個平台SF皆有收錄，儀表板納入3個，臺灣雲市集依8/20稽核（全站停止服務公告、9/4 PPC確認僅剩靜態公告頁）排除；簡報為8月前資料（「黃頁版400+項」、114年度申請須知）。方案數差異**原因未查證**：雲市集工業館簡報119＋AI工具庫28 vs SF 329（正常190／疑似139）；SME AI平台簡報159（AI相關）vs SF 279；商業署簡報245 vs SF 117——SF只收單店導入AI解決方案入選名單，若官網確有245項，跨平台家數可能少算。工業館待完整稽核（三頁合併）後再對照。**10/29官網查詢（Chrome，唯讀）**：工業館304（雲端111＋AI工具庫193）、新創嚴選149、農業91（數位館67＋AI館24）、新北45家56項（與SF一致）；SME AI、商服官網未公布總數（分頁推算約265、約304）。工業館差異主因為7/21單次匯入後未更新；商服SF收錄範圍為單店導入入選名單（見10/2結案）。各平台計數單位不同（方案／產品），不可加總 |
| Codex交付SOP補「疊加PR」規則 | 專案管理 | Patrick | — | — | 10/20：疊加PR第一個merge後，先把第二個的base改為main再merge；merge後以codeload確認main實際內容。另補：Edge Function以Dashboard貼單檔部署，`index.ts`不可引用本地相對路徑；規格「不得回傳email」應寫明為第三方資料。10/20下午再補：①圖片與設計檔一律以zip交付，不直接當附件上傳（附件會被加入C2PA中繼資料，雜湊不符）②雜湊比對一律完整64碼 ③交付檔被外加內容時先回報，不由開發端自行移除 ④看板同步驗收須分項檢查、保存完整回應與時間戳、有上限的唯讀重試，重試後才通過須寫明第幾次與首次差異（Codex已提出，待輸出腳本與SOP變更清單確認）。**10/23再補**：⑤SQL Editor跳出RLS對話框時畫面結果不可信，一律以交易外查證為準，重試前先查上次是否已生效 ⑥新遷移不用暫存表，改單一`DO`區塊（不觸發RLS對話框）⑦CODEX_PROMPT不寫死電腦路徑 ⑧Codex雲端版無法呼叫`api.github.com`，PR由PPC於網頁建立，不為此擴大其網路權限。**10/23補**：⑤SQL Editor跳出RLS對話框時畫面結果不可信，以交易外查證為準、重試前先查上次是否已生效 ⑥新遷移改單一`DO`區塊、不用暫存表 ⑦CODEX_PROMPT不寫死電腦路徑 ⑧Codex雲端版無法呼叫`api.github.com`，PR由PPC網頁建立；雲端環境網路只開任務所需網域。**10/27補**：⑨貼上SQL後先確認最後一行（`DO`區塊須以`end $$;`結尾）；執行前取消反白。**10/30補**：⑩`solution-finder`本機路徑：`C:\Users\S25036\Documents\Codex\repos\solution-finder`（OneDrive外乾淨clone；原`OneDrive…\solution-finder-contact-info`不再使用）⑪push前檢查新增commit作者信箱 ⑫分支已推送後不得amend或force push，修正一律新增commit ⑬需登入的Preview不由代理工具開啟，由PPC親自驗證；Preview網址不寫入repo ⑭寫入指令一律展開檢查：寫入路徑、防呆在寫入前、無藏錯誤寫法。**11/03補**：⑮交辦第一句寫動作，不只寫主題（「資料來源頁 AI 館 新開」被理解為新增頁面）⑯核准一律單次Approve，不按Approve for session；瀏覽器權限選「允許一次」，不選「允許所有網站」⑰新任務開新對話，不在已結束任務的對話交辦 ⑱驗證者自己的環境也可能出錯：codeload壓縮檔無git歷史，3項依賴`git show`的測試載入失敗（222項／3失敗），以基準版本為對照組確認相同後，改完整clone重跑 |
| 戰情室「跨計畫公司計數器」 | 前端 | Patrick | — | — | 11/03開立。徽章只能逐家看，缺總數。採共用模組（選項A，長期規劃）：允許清單與兩館分組規則抽至`lib/program-evidence.js`（`api/`已達12個函式上限，不可放入），徽章與計數器共用；計數依徽章定義（非`dash_vendor_platforms`的平台定義，兩者納入來源不同）；分「含疑似／僅正常」兩欄（臺灣雲市集全數疑似）。階段：①抽出規則（獨立PR，行為不變）②計數器 ③數字可點擊至查公司頁「跨N種以上」名單 ④AI搜尋辨識「有沒有跨多家計畫上架的公司」類問法（先查搜尋紀錄是否有真實需求）。需AGENTS.md對`api/solutions.js`再開例外。前置：農業AI館SQL執行後 |
| 大型資服業者名單：無官網業者補查 | 資料品質 | Patrick | — | 11/18 | 469家中無官網93家；以統編搜尋並驗證官網（官網頁面標示統編相符者才補入） |
| 主計總處《行業統計分類》第12次修正對63類之調整查證 | 資料品質 | Patrick | — | — | 11/05：本次資料依財政部《稅務行業標準分類》第9次修訂（依主計總處第11次修正）；簡報提「現行行業分類或需檢討」，須確認2026年1月第12次修正是否已納入平台、金流等新型態服務 |
| 永豐銀行調查報告公布後更新概況統計附錄7 | 資安 | Patrick | — | 11/12後 | 金管會要求11/12前提交重大偶發事件調查報告；附錄7目前寫「原因待調查報告」，不推論成因 |
| 公司電腦無法執行`pip.exe` | 專案管理 | Patrick | — | — | 11/04：應用程式控制原則封鎖`pip.exe`；改用`python -m pip install --user`可安裝（requests、pandas、openpyxl已裝）。PowerShell預設停在`C:\WINDOWS\system32`，執行腳本前須`cd`至檔案所在資料夾 |
| 簡報線框背景圖（地理：臺灣輪廓；政府平台：政府建築） | 專案管理 | Patrick | Patrick | — | 11/06 DEMO完成（`DEMO_線框背景圖_簡報.pptx`），尚未併入正式版；成立年代頁之時間軸、月曆兩版皆不採用 |
| 公司角色＋含金量view（歷史／現況兩層級） | 資料品質 | Patrick | Patrick | — | 11/06 PPC定義含金量：公司＋方案＋案例＞公司＋方案＞只有公司；不可能只有方案。已下架方案是否計入依用途：歷史統計（上架過的方案數、平台數、跨平台）含已下架，現況（目前online）只算未下架，以`record_status`區分。角色由關聯推算（供給方：有方案或為`provider_linked_company_id`；需求方：`linked_company_id`）。層級與角色以view即時計算，不存欄位（存了會隨下架失準） |
| 方案詳情頁「方案屬性」無資料時顯示空區塊 | 前端 | Patrick | — | — | 11/10智慧雨林試點方案未查證欄位留NULL，詳情頁「方案屬性」只有標題無內容，看似載入失敗；比照方案圖片v1.1「無資料不顯示」 |
| 搜尋結果星等改顯示相對位置；評分重跑加「資訊不足」選項與錨點 | 前端 | Codex | Patrick | — | 11/11查證：結果卡片以`score_overall`顯示絕對星等（`renderStars(item.so)`），6月建議的相對位置未實作；星等不影響排序（排序依`getRelevanceScore`＋產業加分）。評分主要反映資料完整度（支援度83.5%為4分；標準差support 0.57、innovation 1.14、綜合0.44），院方網站上易被誤讀為品質評等 |
| 領域排序精準度：適用產業列舉越少者越前 | 前端 | Codex | Patrick | — | 11/12 PR #307驗收：適用產業明列比例旅宿89%、文創93%、製造69%，通用方案`target_industry`列舉廣，+50加分對旅宿、文創區隔有限 |
| 儀表板右上角「loading...」不消失 | 前端 | Patrick | — | — | 11/12冒煙測試發現，數字與圖表正常 |
| `CLAUDE_API_KEY`與`ANTHROPIC_API_KEY`統一 | 後端 | Codex | Patrick | — | 11/11查證：`CLAUDE_API_KEY`用於`api/claude.js`；`ANTHROPIC_API_KEY`用於`api/ask.js`、`api/manufacturing-analyze.js`、`api/manufacturing-recommend.js`，兩者皆在用、暫不刪。11/17金鑰外洩查核時確認：`ANTHROPIC_API_KEY`（6/3更新）、`CLAUDE_API_KEY`（4/24更新）對應的金鑰皆不在外洩名單，Anthropic後台現存3把（1把已停用） |
| repo殘留Airtable測試與腳本清理 | 後端 | Codex | — | — | 11/12確認`api/`已無`DB_SOURCE_*`、`AIRTABLE_TOKEN`引用，僅測試檔殘留；屬Airtable退場第三階段 |
| `report_security_status_20261111.html`是否上傳weekly-report | 資安 | Patrick | Patrick | — | 11/11產出（已完成項目＋開放全院前提，無未來時間點），未上傳 |
| MCP v1.4.0上線後步驟補做 | 後端 | Patrick | Patrick | **下週一** | 11/13確認正式站已是v1.4.0（`whoami`含quota），但無部署與驗收紀錄。待補：①Supabase `sf_mcp_daily_usage`、`sf_mcp_users`確認migration內容與執行時間 ②驗收3句（whoami顯示1.4.0與額度；「匯出正常的全部方案」說明限制；「10萬以內的ERP」清單顯示價格級距）③v1.4.0 outputSchema有變，通知組長、建榮Disconnect／Connect ④Patrick帳號`daily_limit`為40（預設300），確認是否為驗收時設定、是否還原 ⑤簡報附件A6同步更正 **11/13**：③改併入⑥；⑥補驗收完成後寄「第一階段進度回報」信（收件：世威、建榮、中原、玲如），內容含重連步驟與前台API更正 ⑦依`sf-mcp_v1.4.0_上線紀錄與補驗收清單_2026-11-13.md`執行；完成後清單去除`user_id`改為依email查詢，歸檔至`solution-finder/_handover/`（與`SYNC_sf-mcp-v1.4.0_2026-11-12.md`並列），執行結果記入11/16 status |
| 「待確認」與「已下架」判定規則一致性 | 資料品質 | Patrick | Patrick | — | 11/16：雲市集工業館205筆（平台仍運作、方案未再出現）維持「待確認」；新創嚴選網16筆依「官網完整清單查核三次皆未出現」改已下架。兩者規則不同，待決定是否一致化（新創嚴選看的是API完整清單，工業館方案頁可能暫時下架或換網址） |
| CSV「上架平台數」實際為紀錄數 | 前端 | Codex | Patrick | — | 11/16 Preview驗收發現：`Lale廣客`上架平台數2，來源平台僅臺灣雲市集一個（同平台2筆同名紀錄合併）。待決定改欄位名稱或改為去重平台數 |
| Phase B：MCP狀態顯示名稱與疑似總數拆分 | 後端 | Codex | Patrick | — | 11/16：`supabase/functions/sf-mcp/index.ts`的「疑似下架」字樣、`status_scope` enum、`summary_line`，以及`sf_search_companies`疑似總數拆成兩類（需改RPC、先做模擬測試、PPC手動部署、`status_scope`為輸出contract須通知試用者重連）。排在Phase A、A2之後 |
| Data Freshness Audit SOP：新增`record_status`值時同步顯示對照 | 資料品質 | Patrick | — | — | 11/16：`record_status`為受控詞彙（目前12種實際值），前端`statusLabel`以前綴判斷，不以「疑似」或「已下架」開頭的新值會原字串照列。SOP檢查清單新增：新增狀態值時同步更新`public/export-results-core.mjs`與`public/index.html`兩處對照及窮舉測試 |
| MCP每日明細上限：維護者帳號被擋、上限數字待查 | 後端 | Patrick | Patrick | — | 11/16：以MCP `get_solution`查SOL-1314時回傳「今日查詢明細已達上限（40 筆）」；11/13紀錄為每日明細300筆、`daily_limit`預設300。待查該帳號`sf_mcp_users.daily_limit`設定與計數方式，並決定維護者帳號是否放寬 |
| 首頁v1後續小修 | 前端 | Codex | Patrick | — | 11/17–18驗收時記錄：①手機切到「找公司」時，主視覺下方保留「試試看」3列高度，空白明顯（可改單列橫向捲動）②左上角logo仍為舊綠色（品牌決定）③手機版儀表板次導覽3列，固定時佔約1/4畫面（可改單列左右滑動）④儀表板頂部深藍色未改 ⑤亮色／暗色模式（v1.1；中性色變數化後接上暗色值；主題偏好「跟隨系統／亮色／暗色」，跟隨系統時監聽`prefers-color-scheme`變化） ⑥（11/19）資料載入中的範例chip為停用狀態但外觀與可點時相同，可比照「AI 搜尋」按鈕加`disabled:opacity-60` ⑦（11/19）找公司候選清單會列出「收錄0筆方案」的公司（例：查「資訊」第一家），點入為空的公司檔案；待決定排除或排到最後 |
| 忘記密碼自助重設 | 資安 | Patrick | Alex | — | **12/04**：帳號系統上線後同仁可從頭像選單自行變更密碼，但忘記密碼仍須由super以SQL重設（Supabase的recovery信與magic link未啟用，網站沒有重設連結的處理頁）。帳號數增加後再評估。原「使用者自助改密碼功能」已於12/04封存 |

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
