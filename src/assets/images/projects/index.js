// 作品圖片：檔名以 src/data/projects.js 的 id 開頭，第一張同時作為卡片封面
// 公司專案的畫面取自公開頁面或示範資料，並隱藏客戶 Logo 與名稱；
// 標示「示意圖」者是依作品內容繪製，不是系統實際畫面
import mediaPlatform from "./media-platform.webp";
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
import mediaPlatform5 from "./media-platform-5.webp";
import playBallNow3 from "./play-ball-now-3.webp";
import playBallNow4 from "./play-ball-now-4.webp";

const projectGalleries = {
  "media-platform": [
    { src: mediaPlatform, caption: "前台首頁" },
    { src: mediaPlatform3, caption: "語言分類頁" },
    { src: mediaPlatform4, caption: "親子專區" },
    { src: mediaPlatform5, caption: "單集播放頁" },
    { src: mediaPlatform2, caption: "SSR 與 CSR 共用資料流（示意圖）" },
  ],
  "sports-data": [
    { src: sportsData, caption: "管理員數據分析（示範資料）" },
    { src: sportsData2, caption: "重構後的分層架構（示意圖）" },
  ],
  "agent-team": [
    { src: agentTeam, caption: "任務看板（示意圖）" },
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
    { src: playBallNow4, caption: "發文找人與即時預覽" },
    { src: playBallNow2, caption: "使用流程（示意圖）" },
  ],
  "personal-site": [
    { src: personalSite, caption: "首頁" },
    { src: personalSite2, caption: "作品集頁" },
    { src: personalSite3, caption: "全端架構（示意圖）" },
  ],
};

export default projectGalleries;
