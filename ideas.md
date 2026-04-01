# CyberBlog 設計方案腦力激盪

## 方案一：Terminal Brutalism（終端機粗野主義）

<response>
<text>
**Design Movement**: Post-Digital Brutalism × Terminal Aesthetic

**Core Principles**:
1. 原始、未修飾的技術美感——刻意暴露結構，拒絕裝飾性元素
2. 字元為王：所有視覺層次皆由字體大小、間距與顏色對比建立
3. 非對稱佈局：左側窄欄作為導航錨點，右側大面積作為內容區
4. 功能即形式：每個視覺決定都有明確的資訊架構理由

**Color Philosophy**:
- 背景：#0a0a0a（近黑）
- 主文字：#e8e8e8（暖白）
- 強調色：#00ff41（Matrix 綠）——代表終端機輸出、成功狀態
- 次要強調：#ff6b35（橙紅）——代表警告、漏洞、危險
- 靜音色：#3a3a3a（深灰）——分隔線、邊框

**Layout Paradigm**:
- 固定左側垂直導航欄（寬度 200px）
- 右側內容區全高滾動
- 文章列表以等寬字體呈現，像 ls -la 的輸出
- 無圓角，全直角邊框

**Signature Elements**:
1. 游標閃爍動畫（▋）出現在標題旁
2. 文章元數據以 `[tag] date :: title` 格式呈現
3. 代碼區塊使用終端機風格邊框（┌─┐ └─┘）

**Interaction Philosophy**:
- Hover 效果：文字顏色切換為 Matrix 綠，無過渡動畫（即時切換）
- 點擊反饋：短暫的掃描線效果

**Animation**:
- 頁面載入：文字逐字打印效果（typewriter）
- 無多餘動畫，保持靜態感

**Typography System**:
- 標題：JetBrains Mono Bold
- 內文：JetBrains Mono Regular
- 純等寬字體，強調程式碼美學
</text>
<probability>0.07</probability>
</response>

---

## 方案二：Noir Technical（黑色電影技術風）

<response>
<text>
**Design Movement**: Swiss International Typographic Style × Cyberpunk Noir

**Core Principles**:
1. 強烈的垂直節奏：使用嚴格的基線網格，所有元素對齊
2. 高對比度排版：超大標題數字與細小正文形成戲劇性張力
3. 單色主調 + 單一螢光強調色
4. 邊距即設計：大量留白創造呼吸感，內容密度低但衝擊力強

**Color Philosophy**:
- 背景：#111318（深藍黑）
- 主文字：#f0f0f0
- 強調色：#7c3aed（電紫）——代表二進位、加密、神秘
- 邊框/分隔：rgba(255,255,255,0.08)
- 代碼背景：#1a1d27

**Layout Paradigm**:
- 頂部水平導航（極簡，只有 logo + 3個連結）
- 文章列表：大型卡片，左側有彩色標籤條（color-coded by category）
- 閱讀頁：單欄，最大寬度 680px，居中

**Signature Elements**:
1. 文章序號以超大半透明數字顯示在背景
2. 標籤以藥丸形狀呈現，帶有微妙的玻璃質感
3. 分隔線使用漸層消失效果

**Interaction Philosophy**:
- 卡片 hover：輕微上移 + 陰影加深（translateY -2px）
- 標籤 hover：背景填充動畫

**Animation**:
- 頁面進入：淡入 + 輕微上移（200ms ease-out）
- 滾動觸發：元素依序出現

**Typography System**:
- 標題：Space Grotesk Bold / ExtraBold
- 內文：Inter Regular（16px / 1.75 line-height）
- 代碼：Fira Code
</text>
<probability>0.08</probability>
</response>

---

## 方案三：Hacker Zine（駭客地下雜誌風）

<response>
<text>
**Design Movement**: Underground Zine Culture × Technical Documentation

**Core Principles**:
1. 資訊密度高但有序：像 /proc/meminfo 一樣密集但可讀
2. 橫向分欄：多欄佈局模仿印刷雜誌的資訊層次
3. 邊框即結構：用細線框架劃分資訊區域，而非顏色填充
4. 數據視覺化思維：日期、標籤、閱讀時間都以結構化方式展示

**Color Philosophy**:
- 背景：#0d1117（GitHub 深色）
- 主文字：#c9d1d9
- 強調色：#58a6ff（電藍）——代表連結、互動、資訊流
- 警告色：#f85149（紅）——代表漏洞、CVE、危險
- 成功色：#3fb950（綠）——代表已解決、patch
- 邊框：#30363d

**Layout Paradigm**:
- 首頁：左側 2/3 為文章列表，右側 1/3 為側邊欄（標籤雲 + 最新文章）
- 導航：頂部固定，帶有麵包屑導航
- 文章頁：左側目錄（TOC），右側內文

**Signature Elements**:
1. 文章卡片帶有 `[STATUS: PUBLISHED]` 類型的狀態標籤
2. 代碼區塊帶有檔案名稱標籤和複製按鈕
3. 側邊欄標籤雲以字體大小表示文章數量

**Interaction Philosophy**:
- 代碼複製：點擊後顯示 "COPIED" 確認
- 標籤篩選：即時過濾，無頁面跳轉

**Animation**:
- 最小化動畫，強調功能性
- 標籤篩選：淡入淡出過渡

**Typography System**:
- 標題：IBM Plex Mono Bold
- 內文：IBM Plex Sans Regular
- 代碼：IBM Plex Mono
- 統一 IBM Plex 字體家族，強調技術文件感
</text>
<probability>0.09</probability>
</response>

---

## 選定方案

**選擇方案三：Hacker Zine（駭客地下雜誌風）**

理由：最符合「資訊安全研究者」的閱讀習慣——高資訊密度、結構清晰、適合長篇技術文章。IBM Plex 字體家族在技術文件中表現優異，GitHub 深色配色對開發者友好。
