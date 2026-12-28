// 作品圖片：檔名以 src/data/projects.js 的 id 開頭，第一張同時作為卡片封面
// 公司專案的畫面取自公開頁面或示範資料，並隱藏客戶 Logo 與名稱；
// 標示「示意圖」者是依作品內容繪製，不是系統實際畫面
import mediaPlatform2 from "./media-platform-2.webp";
import sportsData from "./sports-data.webp";
import sportsData2 from "./sports-data-2.webp";
import agentTeam from "./agent-team.webp";
import agentTeam2 from "./agent-team-2.webp";
import aiStandards from "./ai-standards.webp";
import aiStandards2 from "./ai-standards-2.webp";
import aiExtension from "./ai-extension.webp";
import aiExtension2 from "./ai-extension-2.webp";
import courseMatching from "./course-matching.webp";
import courseMatching2 from "./course-matching-2.webp";
import surveyOptimization from "./survey-optimization.webp";
import surveyOptimization2 from "./survey-optimization-2.webp";
import financeEdu from "./finance-edu.webp";
import financeEdu2 from "./finance-edu-2.webp";
import knowledgeBase from "./knowledge-base.webp";
import knowledgeBase2 from "./knowledge-base-2.webp";
import playBallNow from "./play-ball-now.webp";
import playBallNow2 from "./play-ball-now-2.webp";
import personalSite from "./personal-site.webp";
import personalSite2 from "./personal-site-2.webp";
import personalSite3 from "./personal-site-3.webp";
import mediaPlatform3 from "./media-platform-3.webp";
import mediaPlatform4 from "./media-platform-4.webp";
import playBallNow3 from "./play-ball-now-3.webp";
import playBallNow4 from "./play-ball-now-4.webp";
import mediaPlatform from "./media-platform.webp";
import mediaPlatformPlayerPage from "./media-platform-player-page.webp";
import mediaPlatformProgramPage from "./media-platform-program-page.webp";
import mediaPlatformSearchPage from "./media-platform-search-page.webp";
import mediaPlatformExplorePage from "./media-platform-explore-page.webp";
import mediaPlatformCoursesPage from "./media-platform-courses-page.webp";
import mediaPlatformAwardsPage from "./media-platform-awards-page.webp";
import mediaPlatformLoginPage from "./media-platform-login-page.webp";
import mediaPlatformMobile from "./media-platform-mobile.webp";
import playBallNowApplyPage from "./play-ball-now-apply-page.webp";
import playBallNowNoticePage from "./play-ball-now-notice-page.webp";
import playBallNowCollectPage from "./play-ball-now-collect-page.webp";
import playBallNowPersonalPage from "./play-ball-now-personal-page.webp";
import playBallNowMobile from "./play-ball-now-mobile.webp";
import personalSiteAboutPage from "./personal-site-about-page.webp";
import personalSiteModalPage from "./personal-site-modal-page.webp";
import personalSiteNotePage from "./personal-site-note-page.webp";
import personalSiteGuestPage from "./personal-site-guest-page.webp";
import personalSiteMobile from "./personal-site-mobile.webp";
import agentTeamBoardPage from "./agent-team-board-page.webp";
import agentTeamPendingPage from "./agent-team-pending-page.webp";
import agentTeamAgentsPage from "./agent-team-agents-page.webp";
import agentTeamChatPage from "./agent-team-chat-page.webp";
import agentTeamResultsPage from "./agent-team-results-page.webp";
import agentTeamMobile from "./agent-team-mobile.webp";

const projectGalleries = {
  "media-platform": [
    { src: mediaPlatform, caption: "前台首頁" },
    { src: mediaPlatformPlayerPage, caption: "單集頁與播放器" },
    { src: mediaPlatformProgramPage, caption: "節目頁與單集列表" },
    { src: mediaPlatformSearchPage, caption: "全站搜尋結果" },
    { src: mediaPlatformExplorePage, caption: "探索：標籤與排行" },
    { src: mediaPlatform3, caption: "語言分類頁" },
    { src: mediaPlatform4, caption: "親子專區" },
    { src: mediaPlatformCoursesPage, caption: "課程列表" },
    { src: mediaPlatformAwardsPage, caption: "得獎節目" },
    { src: mediaPlatformLoginPage, caption: "會員登入" },
    { src: mediaPlatformMobile, caption: "手機版：首頁、播放器、節目頁" },
    { src: mediaPlatform2, caption: "SSR 與 CSR 共用資料流（示意圖）" },
  ],
  "sports-data": [
    { src: sportsData, caption: "管理員數據分析（示範資料）" },
    { src: sportsData2, caption: "重構後的分層架構（示意圖）" },
  ],
  "agent-team": [
    { src: agentTeam, caption: "總覽" },
    { src: agentTeamBoardPage, caption: "待辦看板" },
    { src: agentTeamPendingPage, caption: "變更單核准" },
    { src: agentTeamAgentsPage, caption: "Agent 狀態" },
    { src: agentTeamChatPage, caption: "Agent 對話" },
    { src: agentTeamResultsPage, caption: "成果與審查狀態" },
    { src: agentTeamMobile, caption: "手機版：總覽、看板、核准" },
    { src: agentTeam2, caption: "任務流程與審查規則（示意圖）" },
  ],
  "ai-standards": [
    { src: aiStandards, caption: "文件同步與工具鏈（示意圖）" },
    { src: aiStandards2, caption: "演進時間軸（示意圖）" },
  ],
  "ai-extension": [
    { src: aiExtension, caption: "Side Panel 畫面" },
    { src: aiExtension2, caption: "疊加架構（示意圖）" },
  ],
  "course-matching": [
    { src: courseMatching, caption: "平台首頁（示範資料）" },
    { src: courseMatching2, caption: "雙角色媒合流程（示意圖）" },
  ],
  "survey-optimization": [
    { src: surveyOptimization, caption: "分工方式（示意圖）" },
    { src: surveyOptimization2, caption: "推進方式（示意圖）" },
  ],
  "finance-edu": [
    { src: financeEdu, caption: "圖表分析（示範資料）" },
    { src: financeEdu2, caption: "匯入流程與資安強化（示意圖）" },
  ],
  "knowledge-base": [
    { src: knowledgeBase, caption: "紀錄格式（示意圖）" },
    { src: knowledgeBase2, caption: "回流循環（示意圖）" },
  ],
  "play-ball-now": [
    { src: playBallNow, caption: "網站首頁" },
    { src: playBallNow3, caption: "臨打貼文列表" },
    { src: playBallNowApplyPage, caption: "報名與行程彈窗" },
    { src: playBallNow4, caption: "發文找人與即時預覽" },
    { src: playBallNowNoticePage, caption: "我的行程" },
    { src: playBallNowCollectPage, caption: "我的收藏" },
    { src: playBallNowPersonalPage, caption: "個人檔案" },
    { src: playBallNowMobile, caption: "手機版：首頁、發文、個人檔案" },
    { src: playBallNow2, caption: "使用流程（示意圖）" },
  ],
  "personal-site": [
    { src: personalSite, caption: "首頁" },
    { src: personalSiteAboutPage, caption: "關於我" },
    { src: personalSite2, caption: "作品集頁" },
    { src: personalSiteModalPage, caption: "作品詳情" },
    { src: personalSiteNotePage, caption: "學習紀錄" },
    { src: personalSiteGuestPage, caption: "留言板" },
    { src: personalSiteMobile, caption: "手機版：首頁、作品集、詳情" },
    { src: personalSite3, caption: "全端架構（示意圖）" },
  ],
};

export default projectGalleries;
