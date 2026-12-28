// 作品集資料：頁面只負責渲染，新增 / 修改專案只需編輯此檔
// 內容依據「專案經歷與成長脈絡（2026-11 定稿版）」與各專案 repo：只寫查得到或能口頭說明的事實
// category: frontend | fullstack | ai
// links: 僅放公開 repo / demo；公司專案不附連結
import projectGalleries from "../assets/images/projects";

export const PROJECT_FILTERS = [
  { key: "all", label: "全部" },
  { key: "frontend", label: "前端" },
  { key: "fullstack", label: "全端" },
  { key: "ai", label: "AI 應用" },
];

const entries = [
  {
    id: "media-platform",
    title: "Channel+ 教育廣播電台前台",
    type: "公司專案",
    period: "2025.01 — 至今",
    role: "前台主要開發者（自第一筆提交起獨立開發）",
    featured: true,
    category: ["frontend", "fullstack"],
    tech: ["Nuxt3", "Vue3", "TypeScript", "Pinia", "Nitro Server Routes", "Vitest", "Playwright"],
    summary:
      "政府教育廣播的 Nuxt 3 SSR 影音平台。從第一筆提交起負責前台開發，建立統一 API Layer、SSR 與 CSR 共用的分頁資料流與 Server Proxy，並處理正式環境的 SSR、合規與資安問題。",
    highlights: [
      "統一 API Layer（makeApiCall + Axios 攔截器），集中處理 loading、錯誤、401 / 403 與回傳格式",
      "SSR 與 CSR 共用的分頁資料流（useAsyncData + useInfinitePager），Server Proxy 統一處理 Cookie 與參數編碼",
      "Episode 資料改為 DTO、Domain + Mapper 結構，形成 Anti-Corruption Layer 隔離後端格式不一致",
      "解決 Hydration mismatch、useState 狀態污染，以及 app.vue setup 早於 Pinia / Router 掛載造成的連續 SSR 500",
      "政府網站合規：無障礙 AA（ARIA、accesskey、字級調整）、sitemap 與 robots、GTM 串接 GA；雙端結構化錯誤日誌（每日輪替）",
      "資安：WAF 誤判 Nuxt Icon 批次請求，改由前端從源頭不再發出該請求，而不是要求放寬 WAF 規則",
      "32 個測試檔，其中 4 個為 Playwright E2E",
      "2026-09 負責 STT 逐字稿與字幕整合的範圍定案與人天評估",
    ],
    links: {},
  },
  {
    id: "sports-data",
    title: "體大運動資料庫",
    type: "公司專案",
    period: "2024.12 — 2026.02",
    role: "新增功能（2024.12 — 2025.03）、重構主導（2025.09 — 2026.02）",
    featured: true,
    category: ["frontend", "ai"],
    tech: ["Vue3", "TypeScript", "Vite", "Vuetify3", "Pinia", "Vitest", "Gherkin"],
    summary:
      "服務運動員、教練、運科人員與管理員的多角色數據平台。先新增運動恢復諮詢表模組，之後主導既有系統重構，讓它可測試、可擴充，也適合用 AI 協作開發。",
    highlights: [
      "從零做出運動恢復諮詢表模組，問卷題目由 JSON 生成；處置建議 PDF 下載含進度條與取消功能",
      "axios 核心：makeApiCall 加上可注入的 loading 與 auth adapter，讓 axios 和 Vue、Pinia 解耦，並支援 Mock 回應紀錄與 Blob 下載",
      "以 TypeScript 定義 Result Pattern（Success<T> | Failure<E>），強制呼叫端先檢查成功與否才能取資料",
      "View、Composable、Service 三層架構，把邏輯從畫面抽離",
      "60 個測試檔（unit、composable、service、整合），以 Gherkin .feature 先定義情境",
      "RBAC：後端回傳 sidebar 與 permissions，前端以 router guard 驗證",
      "發布 CHANGELOG v0.1.0（2025-12-03），之後把這套做法寫進團隊規範",
    ],
    ai: "先用 Gherkin 寫情境，再讓 AI 協助產生測試與實作；2025-11 加入 agents.md 與 codex.config.json 作為 AI 協作文件",
    links: {},
  },
  {
    id: "agent-team",
    title: "Agent 指揮中心",
    type: "內部工具",
    period: "2026.12 — 至今",
    role: "建立者：流程與權限規則設計、變更核准與驗收；實作由我與 Agent 協作完成",
    featured: true,
    category: ["fullstack", "ai"],
    tech: ["Node.js", "Fastify", "SQLite", "WebSocket", "MCP", "TypeScript", "React", "Vue3", "Vitest"],
    summary:
      "讓九個角色的 AI Agent 像團隊一樣分工的全端系統。後端 Hub 管理任務、訊息、變更單與審查，我在一個網頁上看狀態、回答問題並核准變更。",
    highlights: [
      "後端：Fastify REST API 與 WebSocket 即時更新，資料存 SQLite；資料表以版本化 migration 升級，升級前自動備份並驗證",
      "Agent 透過 MCP 工具領任務、傳訊息、送審；身分由各自的 token 決定，不由 Agent 自報",
      "九個角色：協調者、PM、SA、UI/UX、前端、後端、QA、Security、Infra，各有職責與權限",
      "規則由後端強制，不靠提示詞：作者不能審查自己的工作，改動系統前要有核准的變更單，只有我能把任務標成完成",
      "高風險變更需要 Security 簽核，再加上手機動態碼（TOTP）才能核准",
      "依角色風險配置模型與推理強度，控制用量；部分角色啟動失敗時自動改用備援模型",
      "前端先以 Vue 3 完成，再改寫為 React 版，補上手機版面與無障礙修正",
      "後端 33 個測試檔、715 個測試案例",
    ],
    ai: "把 AI 協作從「一個人對一個 Agent」變成有分工、審查與核准流程的團隊",
    links: {},
  },
  {
    id: "ai-standards",
    title: "團隊前端規範與 AI 工具鏈",
    type: "團隊工具",
    period: "2025.12 — 至今",
    role: "建立者與維護者",
    category: ["ai", "fullstack"],
    tech: ["Node.js", "OpenAI API", "Notion API", "Claude Code Plugin"],
    summary:
      "發現口頭影響不夠穩定，於是把團隊規範做成能自動執行的機制：AI 文件同步、依任務載入的 AI Agent Skill，以及同事一鍵安裝的 Claude Code Plugin。",
    highlights: [
      "2025-12：建立 AI 協作規則與前端規範文件",
      "2026-01：ai-docs，依 Git 暫存的變更產生文件並同步到 Notion",
      "2026-03：把 9 份規範重構成 AI Agent Skill，加上決策樹調度",
      "2026-05：打包成 Claude Code Plugin Marketplace；Notion 同步改為 block-level diff，保留同事手動加的截圖",
      "2026-11：User Story 驗收條件同步到 Notion Story 資料庫",
      "工具本身有 85 個測試案例",
    ],
    ai: "本專案本身就是團隊的 AI 開發工具鏈",
    links: {},
  },
  {
    id: "survey-optimization",
    title: "金融教育問卷系統優化",
    type: "公司專案",
    period: "2026.12 — 進行中",
    role: "前端主責，並往後端延伸（後端由另一位工程師主責）",
    category: ["frontend", "ai"],
    tech: ["Vue3", "Pinia", "Vuetify3", "REST API"],
    summary:
      "既有問卷與課程平台的新一期優化。我主責前端，並在這一期開始接觸後端；工項以 Agent team 分工推進。",
    highlights: [
      "把需求拆成工項，估算人天、優先順序與難易度，排出每週進度",
      "以 Agent team 分工，任務、提問與變更都經過我確認",
      "規劃前端備援人力的培養方式，把適合的工項拆成循序漸進的工單",
    ],
    ai: "用自建的 Agent 指揮中心推進實際專案",
    links: {},
  },
  {
    id: "finance-edu",
    title: "金管會 金融教育問卷與課程平台",
    type: "公司專案",
    period: "2024.11 — 至今",
    role: "接手除錯（2024.11 — 2025.10），2026 起為唯一前端",
    category: ["frontend"],
    tech: ["Vue3", "Pinia", "Vuetify3", "Chart.js", "dayjs", "Excel 匯入"],
    summary:
      "問卷、測驗與課程管理平台。從入職第一筆提交開始接手除錯，到 2026 年成為唯一前端，負責新功能、資安強化、文件與後續評估案的人天估算。",
    highlights: [
      "接手除錯：單位管理員權限、場次開關判斷重構、以 dayjs 修正過期判斷、地圖圖表縣市統計、執行成果統計表匯出、考卷開放時間檢查",
      "新增 Excel 匯入與模板下載；匯入開放月份改以台北時間判斷，並在點擊時重新判斷，避免跨月未重整仍可匯入",
      "收緊 CSP：移除內嵌 script 與 javascript: 連結，並讓 Vuetify 主題帶 nonce",
      "除錯：新課程建立問卷時公版題目未載入導致 API 500，釐清兩個根本原因並修正",
      "補齊架構文件與 23 份頁面、元件文件，另有 QA 測試計畫",
      "人天估算：盤點兩層寫死主檔的技術債，估出建置 90 人天、年度維護 30 人天，並提出相容層拆除策略",
    ],
    links: {},
  },
  {
    id: "ai-extension",
    title: "AI 助理瀏覽器擴充套件 PoC",
    type: "技術驗證",
    period: "2026.03",
    category: ["ai", "frontend"],
    tech: ["WXT", "Vue3", "TypeScript", "Tailwind CSS", "ECharts"],
    summary:
      "在不改動舊系統的前提下，以 Chrome Side Panel 擴充套件為既有案件管理系統加上 AI 輔助：智慧受理、案件解析、智庫檢索。",
    highlights: [
      "驗證六項技術假設，包含 Shadow DOM 注入、跨元件通訊、舊系統表單填值",
      "Content Script 以 Shadow DOM 注入 UI，不影響舊系統樣式",
      "點擊案件列即擷取資料送至 Side Panel；AI 建議可一鍵回填舊系統表單",
    ],
    ai: "探索「AI 疊加在舊系統上」的整合模式",
    links: {},
  },
  {
    id: "course-matching",
    title: "金管會 課程媒合及管理資訊系統",
    type: "公司專案",
    period: "2024.11 — 2025.07",
    role: "接手後前台獨立開發（main 分支 246 筆提交中 189 筆，77%）",
    category: ["frontend"],
    tech: ["Vue3", "Vuetify3", "Pinia", "vue-i18n", "axios"],
    summary: "連結課程供應方與需求方的媒合平台，包含供給端與需求端雙角色前台。2024-11 入職後接手，之後成為主要開發者。",
    highlights: [
      "供給端 / 需求端雙角色前台，依角色切換側欄與可操作功能",
      "媒合條件設定、課程申請與審核流程",
      "CSV 與 XLSX 匯出",
      "axios 錯誤處理集中化，避免各頁面各自處理",
    ],
    links: {},
  },
  {
    id: "knowledge-base",
    title: "AI 協作知識庫",
    type: "個人專案",
    period: "2026.03 — 至今",
    role: "建立者",
    category: ["ai"],
    tech: ["Obsidian", "Git", "Node.js", "Claude Code Hooks"],
    summary: "把每次與 AI 協作的工程任務結構化存檔，累積成可檢索的知識庫，也是我反思 AI 使用方式的依據。",
    highlights: [
      "定義 frontmatter schema（類型、技術棧、難度、角色），並寫驗證腳本檢查格式",
      "用 Claude Code Stop hook 自動存檔協作紀錄",
      "累積 15 篇 lessons-learned，記錄 AI 協作中踩過的坑與流程修正",
    ],
    links: {},
  },
  {
    id: "play-ball-now",
    title: "現在想打球",
    type: "小組專題",
    period: "2024.04 — 2024.06",
    role: "主要貢獻者（219 筆提交中占 181 筆，83%）",
    category: ["frontend"],
    tech: ["React (CDN)", "Sass", "JavaScript"],
    summary: "職訓期間的小組專題：為羽球 / 排球愛好者設計的揪團報名網站，樣式與互動多為手刻。",
    highlights: [
      "多重標籤篩選貼文、縣市 / 地區連動選單",
      "報名狀態判斷、團主與球友雙向回饋、行程管理",
    ],
    links: { github: "https://github.com/Yihui01251/Topic_PlayBallNow" },
  },
  {
    id: "personal-site",
    title: "個人作品集網站",
    type: "個人作品",
    period: "2024.06 起",
    category: ["frontend", "fullstack"],
    tech: ["React", "Vite", "SCSS", "Cloudflare Workers", "Hono", "D1 (SQLite)", "TypeScript", "Vitest"],
    summary:
      "就是這個網站。前端是 React 與 Vite，內容由 data 檔驅動；留言板與作品瀏覽數是自己寫的全端功能：Cloudflare Workers 上的 REST API 加 D1 資料庫。",
    highlights: [
      "REST API（Hono + TypeScript）：路由、驗證、資料存取分層，錯誤回應格式統一",
      "D1 資料表與 migration：CHECK 條件守住資料正確性，留言以游標分頁，瀏覽數以主鍵去重",
      "留言先審核後公開；限流、蜜罐欄位、只接受 JSON 以擋跨站送出；不保存訪客 IP，只存每日更換鹽值的雜湊",
      "前端 API 層統一回傳 Result，沒有後端的環境會自動隱藏相關功能",
      "API 測試跑在本機的真實 D1 上並套用正式 migration；GitHub Actions 執行 lint、型別檢查、測試與建置",
      "字型在建置時依實際用字產生子集，由約 10 MB 降到約 170 KB",
    ],
    links: { github: "https://github.com/Yihui01251/YihuiPersonalWeb" },
  },
];

// 圖片依 id 掛上：gallery 供詳情切換，image 是卡片封面
export const projects = entries.map((project) => {
  const gallery = projectGalleries[project.id];
  return { ...project, gallery, image: gallery[0].src };
});

export const featuredProjects = projects.filter((p) => p.featured);
