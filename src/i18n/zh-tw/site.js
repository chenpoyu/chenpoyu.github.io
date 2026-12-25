// 新版三頁網站（首頁、代表案例、關於）的文案
export default {
  nav: {
    home: '首頁',
    cases: '代表案例',
    about: '關於',
    blog: '部落格',
    contact: '聯絡',
  },
  role: '研發經理',
  homePage: {
    hero: {
      eyebrow: 'R&D Manager',
      lead: '13 年把複雜系統做穩、把團隊帶上軌道；近年專注把 AI 放進工程流程。',
      note: '現任奇雲國際研發經理，負責 IoT、AI 與企業應用產品的研發管理與技術架構。',
      ctaCases: '看代表案例',
      ctaBlog: '讀我的文章',
    },
    stats: [
      {
        value: '13 年',
        label: '軟體開發與技術管理',
      },
      {
        value: '40 人',
        label: '帶過最大的團隊',
      },
      {
        value: '數萬台',
        label: '車輛同時連線的平台',
      },
      {
        value: '2,210 萬筆',
        label: '分批遷移的歷史資料',
      },
    ],
    highlights: {
      eyebrow: 'Selected Work',
      title: '代表成就',
      subtitle: '客戶名稱匿名，數字皆來自實際專案。',
      more: '看完整案例',
      items: [
        {
          id: 'iot',
          kicker: '車聯網',
          title: '車廠車聯網平台',
          metric: '數萬台車輛同時連線',
          description: '拆開裝置接入、流程編排與資料儲存，讓高併發下的告警與遠端服務維持穩定。',
        },
        {
          id: 'identity',
          kicker: '會員與身分',
          title: '多品牌會員中心與 SSO',
          metric: '多個品牌共用一套身分',
          description: '統一 JWT 驗證與會員資料流，新品牌上線不必各自補同步機制。',
        },
        {
          id: 'modernization',
          kicker: 'IoT 現代化',
          title: '營運中 IoT 系統的現代化',
          metric: '2,210 萬筆資料・53 張資料表',
          description: '先盤點既有系統與各場域差異，再分批切換；資料異常就延後上線，不硬趕日期。',
        },
        {
          id: 'workflow',
          kicker: 'AI 工程流程',
          title: '把 AI 放進研發流程',
          metric: '單次 CI 通過 2,995 項測試',
          description:
            '設計、實作、審查由不同 AI 分工，關鍵階段由人確認，用測試與部署證據決定能不能上線。',
        },
      ],
    },
    approach: {
      eyebrow: 'How I Work',
      title: '我做事的方式',
      more: '看我怎麼用 AI 開發',
      items: [
        {
          title: '先定義問題，再談技術',
          description: '先釐清要解決什麼、邊界在哪、風險從哪來，團隊才不會在模糊的方向裡重工。',
        },
        {
          title: '把結構做穩，不只把功能做完',
          description: '架構、資料流、責任切分與維運成本一起想，穩定與可演進從一開始就設計進去。',
        },
        {
          title: '用證據定義「完成」',
          description: '程式寫完不等於可以上線。測試、部署與實際運作的證據，才是交付的標準。',
        },
      ],
    },
    writing: {
      eyebrow: 'Writing',
      title: '最近的文章',
      subtitle: '工作上的技術與管理筆記，大約每週更新。',
      more: '前往部落格',
      unavailable: '暫時讀不到文章列表，可以直接前往部落格閱讀。',
    },
    closing: {
      title: '想聊聊技術或合作？',
      text: '歡迎技術交流與合作討論，我會盡快回覆。',
      cta: '聯絡我',
    },
  },
  casesPage: {
    head: {
      eyebrow: 'Selected Work',
      title: '代表案例',
      subtitle: '車聯網、會員身分、電商、IoT 與 AI 工程流程。客戶名稱匿名，數字皆來自實際專案。',
    },
    labels: {
      situation: '狀況',
      approach: '我做了什麼',
      result: '結果',
    },
    items: [
      {
        id: 'iot',
        kicker: '車聯網 / IoT',
        title: '車廠車聯網平台',
        metric: {
          value: '數萬台',
          label: '車輛同時連線',
        },
        situation: '裝置狀態、告警、歷史資料與營運流程混在一起，問題越修越亂。',
        approach:
          '把裝置接入、API、流程編排與資料儲存拆成不同責任層；即時狀態、主資料與歷史資料分開存放。',
        result: '事件路徑清楚；新增裝置類型或通知規則時，不必重寫整個資料流程。',
      },
      {
        id: 'identity',
        kicker: '會員 / SSO',
        title: '多品牌會員中心與 SSO',
        metric: {
          value: '跨品牌',
          label: '共用一套身分與點數',
        },
        situation: '會員資料散落在各品牌，權限規則與 Token 流程各自為政。',
        approach:
          '在 Gateway 統一驗證 JWT，用 Redis 管理登入狀態，跨品牌登入建立在同一套驗證邏輯上。',
        result: '登入體驗一致；新品牌或新服務可以直接沿用同一套身分模型。',
      },
      {
        id: 'commerce',
        kicker: '電商 / 零售',
        title: '零售電商營運與訂單平台',
        metric: {
          value: '-60%',
          label: '頁面載入時間',
        },
        situation: '檔期流量暴增時，訂單與庫存同步最容易出錯。',
        approach:
          '用 CDN 與 Redis 快取分擔流量，訂單、庫存與批次作業拆開處理，即時同步庫存避免超賣。',
        result: '高峰期維持穩定，頁面載入時間減少 60%。',
      },
      {
        id: 'modernization',
        kicker: 'IoT 現代化',
        title: '營運中 IoT 系統的現代化',
        status: '第一階段已上線',
        metric: {
          value: '2,210 萬筆',
          label: '歷史資料遷移・53 張資料表',
        },
        situation: '舊系統已運作多年，各客戶場域設定不同，不能停機重來。',
        approach: '先盤點既有系統與場域差異，規劃分批切換與資料驗證。',
        result: '資料匯入出現異常時延後上線，修正後再切換，不硬趕日期。',
      },
      {
        id: 'cloudEdge',
        kicker: '雲邊 IoT',
        title: '雲端＋邊緣設備的 IoT 平台',
        status: 'MVP 開發中',
        metric: {
          value: '2,995 項',
          label: '測試在單次 CI 通過',
        },
        situation: '新產品同時有雲端與現場設備，責任邊界一開始就要切清楚。',
        approach: '需求、雲邊責任邊界、CI/CD 與 SIT／UAT 環境一起設計。',
        result: 'SIT 自動部署、UAT 人工核准，每次交付都附測試證據。',
      },
    ],
    workflow: {
      eyebrow: 'AI Workflow',
      title: '我怎麼用 AI 開發',
      subtitle:
        '設計、實作、審查由不同 AI 分工；兩個人工關卡由我確認後才往下。風險越高，關卡越多。',
      gate: '人工關卡・我確認後才往下',
      steps: [
        {
          title: '盤點現況',
          summary: '需求、既有系統、場域與限制。新產品先討論邊界，舊系統先讀程式碼、資料庫與 Log。',
        },
        {
          title: '設計與規格',
          summary: '和 AI 討論方案，產出 SPEC：流程、責任邊界與驗收條件。',
        },
        {
          title: '交叉審查',
          summary: '由另一個 AI 獨立審查設計，意見交回修正，再審一次。',
          gate: true,
        },
        {
          title: '計畫拆解',
          summary: '拆成可驗證的 Phase 與 Task，標出依賴關係與測試要求。',
        },
        {
          title: '實作與測試',
          summary: 'Coding Agent 依計畫實作，部分功能用 TDD，跑單元、整合、E2E 與回歸測試。',
        },
        {
          title: '證據審查',
          summary: '看測試報告、Git 變更範圍、Log 與未完成項目，逐項標 PASS／FAIL／BLOCKED。',
          gate: true,
        },
        {
          title: '上線與實際驗證',
          summary: '依核准範圍部署，再到真實環境確認設備、資料與業務功能。',
        },
      ],
    },
    shipped: {
      eyebrow: 'Shipped Work',
      title: '上線作品',
      subtitle: '教育產品、互動遊戲、活動系統與這個網站。',
      live: '已上線',
      visit: '查看作品',
      aiRole: 'AI 介入方式',
      groups: {
        educationalWebsites: {
          title: '教育 / 認知訓練網站',
          items: [
            {
              title: '2-6歲兒童遊樂園',
              description:
                '針對幼兒設計的 9 款互動學習遊戲，包含顏色配對、動物翻翻樂、數字氣球與成就系統。',
              tags: ['React 19', 'Vite', 'Canvas', 'Web Audio API', 'Web Speech API'],
              image: 'https://poyu-chen.pyvot.uk/games-kids-playground/og-image.png',
              url: 'https://poyu-chen.pyvot.uk/games-kids-playground/',
              status: 'live',
            },
            {
              title: 'SilverVibe — 銀髮族益智護照平台',
              description:
                '專為 70 歲以上長輩打造的認知訓練平台，涵蓋 16 款益智遊戲、語音朗讀與無障礙細節。',
              tags: ['React 19', 'Vite', 'SCSS', 'Web Speech API', 'Web Audio API', 'WCAG 2.1 AA'],
              image: 'https://poyu-chen.pyvot.uk/games-sliver-vibe/og-banner.svg',
              url: 'https://poyu-chen.pyvot.uk/games-sliver-vibe/',
              status: 'live',
            },
          ],
        },
        games: {
          title: '互動遊戲與主題專案',
          items: [
            {
              title: '歡樂聖誕・好禮滿載 2026',
              description:
                '為企業聖誕午宴打造的離線互動節目系統。主持人在控制台掌握流程，投影端同步呈現動畫開場、Bingo 抽球、注音與搶答遊戲、福袋揭曉等九個場景，並具備斷網可用、重整恢復與緊急停止等現場備援。',
              tags: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'GSAP', 'Canvas', 'Web Audio API', 'Playwright'],
              image: '/images/projects/christmas-2026.jpg',
              url: 'https://poyu-chen.pyvot.uk/ChristmasParty/',
              status: 'live',
            },
            {
              title: '丙午年媽祖開壇抽獎',
              description:
                '融合五行命理與廟會風格的互動抽獎系統，包含四輪抽獎流程、卡牌翻轉與火焰粒子背景。',
              tags: ['React 19', 'Vite', 'Framer Motion', 'SASS'],
              image: 'https://poyu-chen.pyvot.uk/games-lottery/og-image.png',
              url: 'https://poyu-chen.pyvot.uk/games-lottery/',
              status: 'live',
            },
            {
              title: '坦克大戰',
              description:
                '經典坦克遊戲的網頁重製版，支援桌機鍵盤與手機觸控，具備 AI 敵軍、關卡與 8-bit 音效。',
              tags: ['React 19', 'Vite', 'Canvas', 'Web Audio API', 'RWD'],
              image: 'https://poyu-chen.pyvot.uk/games-tank-battle/og-image.png',
              url: 'https://poyu-chen.pyvot.uk/games-tank-battle/',
              status: 'live',
            },
          ],
        },
        customWebsites: {
          title: '品牌網站',
          items: [
            {
              title: '個人品牌官網（本站）',
              description:
                '使用 Quasar + Vue 3 建置的個人網站，包含中英雙語、深淺主題、每頁獨立網址與 SEO。',
              aiRole:
                '先寫 SPEC 與 PLAN，由 Coding Agent 分 7 個階段實作，每階段由另一個模型獨立審查，再用 80 組自動化檢查把關。',
              tags: ['Vue 3', 'Quasar', 'i18n', 'SEO', 'Playwright'],
              image: 'https://poyu-chen.pyvot.uk/images/og-site.png',
              url: '/',
              status: 'live',
            },
          ],
        },
      },
    },
  },
  aboutPage: {
    head: {
      eyebrow: 'About',
      summary: '研發經理。擅長把複雜系統、跨部門需求與團隊交付，整理成能長期演進的結構。',
    },
    intro: [
      '從 Java 工程師起步，13 年來做過車聯網、物聯網、會員整合、電商與政府專案。',
      '之後帶領 32 到 40 人的團隊，負責技術方向、架構決策與交付節奏。',
      '現在是奇雲國際的研發經理，專注 IoT、AI 與企業應用產品，也把 AI 放進團隊的開發流程。',
    ],
    quote: '真正重要的，不只是把系統做出來，而是把複雜度整理到團隊可以持續交付，也能持續成長。',
    experience: {
      title: '經歷',
      subtitle: '從工程師到研發管理，13 年。',
    },
    skills: {
      title: '擅長領域',
      groups: [
        {
          title: '架構與整合',
          items: ['系統架構', '微服務', 'API 設計', 'SSO／身分整合', '事件驅動'],
        },
        {
          title: '後端與資料',
          items: [
            'Java／Spring Boot',
            '.NET Core',
            'PostgreSQL',
            'SQL Server',
            'Redis',
            'Message Queue',
          ],
        },
        {
          title: '前端與雲端',
          items: ['Vue.js', 'React', 'AWS', 'Azure', 'Docker', 'CI/CD'],
        },
        {
          title: '管理與流程',
          items: ['研發管理', '技術標準', 'AI 輔助開發', 'DevSecOps', '團隊培育'],
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: '聊聊技術或合作',
      text: '歡迎技術交流與合作討論。可以直接寫信，或在右邊留下訊息，我會盡快回覆。',
      emailCta: '寫信給我',
      github: 'GitHub',
      resume: 'CakeResume',
    },
  },
  form: {
    title: '留下訊息',
    name: '你的名字',
    email: 'Email',
    message: '想聊什麼？',
    submit: '送出',
    nameRequired: '請填寫名字',
    emailRequired: '請填寫 Email',
    emailInvalid: 'Email 格式不正確',
    messageRequired: '請填寫訊息',
    success: '已收到，我會盡快回覆你。',
    error: '送出失敗，請稍後再試，或直接寫信給我。',
  },
}
