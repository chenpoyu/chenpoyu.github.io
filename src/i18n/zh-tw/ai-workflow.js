export default {
  aiWorkflowPage: {
    hero: {
      eyebrow: 'AI Engineering Workflow',
      title: '把 AI 放進工程流程，不只是拿來寫程式',
      subtitle:
        '從需求、架構、實作、測試到正式環境交付，AI 參與每一段，但每一段都有範圍、權限與驗收標準。',
      description:
        '我用多個 AI 工具分工：一個負責設計與審查，另一個負責實作與測試，彼此交叉檢查，不讓同一個 AI 自己設計、自己寫、自己驗收。需求是否正確、架構怎麼取捨、能不能上線，這些決定留給人。',
      panelLabel: '核心原則',
      panelTitle: 'AI 可以自主執行，但要在邊界內',
      panelBody:
        '我不是要限制 AI 做事，而是把人的判斷集中在真正需要判斷的地方：設計方向、高風險操作與最終驗收。',
      primaryCta: '看實際流程',
      secondaryCta: '看上線作品',
    },
    roles: [
      {
        value: '人',
        label: '決策與授權',
        caption: '需求、架構取捨、上線與高風險操作',
      },
      {
        value: '設計審查',
        label: '討論與審查',
        caption: '方案分析、規格、交叉審查結果',
      },
      {
        value: '實作 Agent',
        label: '實作與測試',
        caption: '依計畫寫程式、跑測試、回報證據',
      },
      {
        value: '工程基礎',
        label: '可驗證的紀錄',
        caption: 'Git、測試、CI/CD、Log 與部署紀錄',
      },
    ],
    states: {
      eyebrow: 'Done Is Not Done',
      title: 'AI 說「完成了」，通常還沒完成',
      subtitle: 'AI 很容易把「寫完」當成「做完」。我在每個專案都會把這幾種狀態分開確認。',
      items: [
        {
          title: '程式寫完 ≠ 可以發佈',
          description: '還要確認變更範圍、文件、設定與未完成項目。',
        },
        {
          title: '測試通過 ≠ 正式環境正常',
          description: '本機與 CI 通過，只代表在測試條件下成立。',
        },
        {
          title: '建置成功 ≠ 部署成功',
          description: '部署還牽涉環境、權限、備份與回滾。',
        },
        {
          title: '服務在跑 ≠ 業務功能正常',
          description: '服務啟動了，不代表資料、交易與報表是對的。',
        },
      ],
    },
    pipeline: {
      eyebrow: 'Workflow',
      title: '一個功能從需求到上線，會經過這七段',
      subtitle: '不是每個任務都走完全部階段。風險越高，關卡越多。',
      gateLabel: '人工關卡',
      gateText: '我確認後才往下',
      codaLabel: '先討論，再動手',
      codaText: '討論和實作是兩個階段。我會明確告訴 AI 現在是「只討論」，核准前不動正式程式。',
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
    tracks: {
      eyebrow: 'Two Contexts',
      title: '同樣用 AI，新產品和營運中系統的做法不一樣',
      subtitle: '新產品要防止一次做太多，營運中的系統要防止改壞正在用的東西。',
      closingLabel: '重點',
      items: [
        {
          eyebrow: 'New Product',
          title: '新產品：先切清楚範圍',
          bullets: [
            '先花時間討論系統邊界、產品定位與未來擴充',
            'MVP、後續 Phase、正式上線條件分開規劃',
            'CI/CD、權限、部署與維運從第一天就一起設計',
          ],
          closing: '新產品最怕一次做太多。先決定哪些現在做、哪些延後、哪些根本不需要。',
        },
        {
          eyebrow: 'Live System',
          title: '營運中系統：先看清楚再動',
          bullets: [
            '先盤點既有程式、資料、服務依賴與正式環境限制，不叫 AI 直接重寫',
            '重視向下相容、資料一致性、切換策略與回滾',
            '要求 AI 分清楚「原本就有的問題」和「這次改出來的問題」',
            '正式環境先唯讀調查，再決定要不要改',
          ],
          closing: '真實客戶在用的系統，本機測試通過不算上線成功。',
        },
      ],
    },
    lessons: {
      eyebrow: 'Lessons',
      title: '這套流程是被問題逼出來的',
      subtitle: '每一格上面是實際遇過的狀況，下面是後來流程怎麼調整。',
      fixLabel: '後來的調整',
      items: [
        {
          problem: '還在討論，AI 就開始改程式',
          fix: '把討論、規格、計畫、實作拆成不同階段，重要階段設人工關卡；核准前只做分析與文件。',
        },
        {
          problem: 'AI 回報完成，實際上有測試失敗或被卡住',
          fix: '逐項標 PASS／FAIL／BLOCKED，不只給完成比例；離線修正和真實環境驗證分開記錄。',
        },
        {
          problem: '證據不足就下結論，例如把 CI 卡住直接歸咎於硬碟太慢',
          fix: '先唯讀收集原始數據，寫成根因分析，再決定要不要動環境。',
        },
        {
          problem: '技術上可行、但產品上不可行，例如 7×24 即時辨識改用外部 API',
          fix: '除了 Demo 能不能跑，還要看營運時間、即時性、外部依賴與長期成本。',
        },
      ],
    },
    cases: {
      eyebrow: 'Evidence',
      title: '用工程證據說話，不用效率口號',
      subtitle:
        '這些數字代表工程規模與驗證範圍，不代表全部由 AI 完成，也不能直接換算成效率。公司專案以匿名方式呈現。',
      items: [
        {
          eyebrow: '個人專案',
          title: '本站改版',
          status: '已上線',
          bullets: [
            '先寫 SPEC 與 PLAN，分 7 個階段開發；每階段完成後由另一個模型獨立審查，再修正',
            '審查實際抓到：淺色模式標題看不見、手機選單被導覽列卡住、架構圖文字被裁切、預約後表單在畫面外、SEO 標籤從沒被打包進網站',
            '全部套件升級到最新版，並改成每頁獨立網址與靜態 SEO 標籤',
          ],
          stats: [
            {
              value: '80',
              label: '組自動化檢查（頁面 × 寬度 × 主題 × 語言）',
            },
            {
              value: '0',
              label: '個已知套件漏洞',
            },
          ],
        },
        {
          eyebrow: '公司專案・新產品',
          title: '雲端＋邊緣設備的 IoT 平台',
          status: 'MVP 開發中',
          bullets: [
            '從需求、雲端與邊緣的責任邊界，到 CI/CD 與 SIT／UAT 環境一起設計',
            'SIT 自動部署、UAT 人工核准，並加入程式碼品質檢查',
            'CI 卡住時先唯讀蒐證、寫根因分析，再決定是否調整環境',
          ],
          stats: [
            {
              value: '2,995',
              label: '項測試在單次 CI 通過（後端、前端、邊緣）',
            },
          ],
        },
        {
          eyebrow: '公司專案・營運中系統',
          title: 'IoT 系統現代化與正式切換',
          status: '第一階段已上線',
          bullets: [
            '先盤點既有系統、資料庫、MQTT、邊緣程式與各客戶場域差異',
            '分批切換，不長期雙軌；資料匯入異常時延後上線，不硬趕日期',
            '現場沒有車輛可測時，先看服務、攝影機與 Log，等真實事件再做業務驗收',
          ],
          stats: [
            {
              value: '2,210 萬+',
              label: '筆歷史資料遷移',
            },
            {
              value: '53',
              label: '張資料表',
            },
          ],
        },
      ],
    },
    adoption: {
      eyebrow: 'For Teams',
      title: '導入 AI 開發，不只是買帳號',
      subtitle:
        '我在公司內部推動 AI 開發時，重點放在流程、品質、資安與成本，不只是工具。如果你的團隊也想導入，我會這樣帶。',
      typesLabel: '三種常被混在一起的服務',
      types: [
        {
          title: 'AI 工具教學',
          description: '怎麼用 ChatGPT、Claude、Copilot。',
        },
        {
          title: 'Prompt 教學',
          description: '怎麼讓模型輸出更好。',
        },
        {
          title: 'AI 工程流程導入',
          description: '把 AI 接進既有的開發、測試、審查、資安與管理流程。這是我主要做的。',
          highlight: true,
        },
      ],
      stepsLabel: '導入步驟',
      steps: [
        {
          title: '盤點現況',
          description: '技術棧、Git、測試、部署流程與團隊痛點。',
        },
        {
          title: '選一個真實專案試行',
          description: '建立規格、審查、人工關卡與驗收標準，用實際產出驗證流程。',
        },
        {
          title: '接上工程基礎設施',
          description: 'CI/CD、自動化測試、程式碼品質與權限管理。',
        },
        {
          title: '把成熟做法變成共用規範',
          description: '整理成規範與 Skills，降低對單一工具的依賴。',
        },
        {
          title: '擴大到團隊並持續改善',
          description: '用實際案例擴大導入，追蹤品質、成本與交付速度。',
        },
      ],
      standardsLabel: '我在意的工程標準',
      standards: [
        'AI 寫的程式碼一樣要過測試、審查與 CI Gate',
        '最小權限、機密不貼進對話、正式環境先唯讀',
        '依任務難度選模型，控制 Token 與成本',
        '不讓 AI 導入變成額外的行政負擔',
      ],
    },
    tools: {
      eyebrow: 'Current Stack',
      title: '目前使用的工具',
      asOf: '2026 年 12 月',
      roleLabel: '角色',
      toolLabel: '工具',
      note: '會依任務與額度調整。原則不變：設計、實作、審查不由同一個 AI 包辦。',
      rows: [
        {
          role: '需求討論、方案分析、結果審查',
          tools: 'ChatGPT',
        },
        {
          role: '架構設計、SPEC／PLAN',
          tools: 'Claude Opus',
        },
        {
          role: '實作、測試',
          tools: 'Claude Code（Sonnet）、Codex',
        },
        {
          role: '獨立審查',
          tools: 'Codex、另一個 Claude 模型',
        },
        {
          role: '階段化開發框架',
          tools: 'Superpowers、Skills',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Shipped Work',
      title: '上線作品',
      subtitle: '教育產品、互動遊戲與品牌網站，全部可以直接打開使用。',
      groups: {
        educationalWebsites: {
          title: '教育 / 認知訓練網站',
          items: [
            {
              title: '2-6歲兒童遊樂園',
              description:
                '針對幼兒設計的 9 款互動學習遊戲，包含顏色配對、動物翻翻樂、數字氣球與成就系統。',
              aiRole:
                'AI 協助拆規則、展開關卡文案與語音互動方向，再把節奏、導覽和學習流程收成一致。',
              impact: '把原本只是幾個遊戲點子，拉成一個能持續遊玩、能被家長理解的兒童學習產品。',
              tags: ['React 19', 'Vite', 'Canvas', 'Web Audio API', 'Web Speech API'],
              image: 'https://chenpoyu.github.io/games-kids-playground/og-image.png',
              url: 'https://chenpoyu.github.io/games-kids-playground/',
              status: 'live',
            },
            {
              title: 'SilverVibe — 銀髮族益智護照平台',
              description:
                '專為 70 歲以上長輩打造的認知訓練平台，涵蓋 16 款益智遊戲、語音朗讀與無障礙細節。',
              aiRole:
                'AI 協助展開遊戲方向、提示語與文案草稿，再根據高齡使用者的閱讀節奏與無障礙需求一輪輪修。',
              impact: '讓大量內容生成不會犧牲實際可用性，特別是在字級、語音與操作負擔上更穩。',
              tags: ['React 19', 'Vite', 'SCSS', 'Web Speech API', 'Web Audio API', 'WCAG 2.1 AA'],
              image: 'https://chenpoyu.github.io/games-sliver-vibe/og-banner.svg',
              url: 'https://chenpoyu.github.io/games-sliver-vibe/',
              status: 'live',
            },
          ],
        },
        games: {
          title: '互動遊戲與主題專案',
          items: [
            {
              title: '丙午年媽祖開壇抽獎',
              description:
                '融合五行命理與廟會風格的互動抽獎系統，包含四輪抽獎流程、卡牌翻轉與火焰粒子背景。',
              aiRole: '先讓 AI 展開敘事語氣、抽獎橋段與視覺氛圍，再把儀式感、動線與畫面節奏對齊。',
              impact: '把題材、文案與互動包裝成一個更有記憶點的體驗，而不是普通抽獎頁。',
              tags: ['React 19', 'Vite', 'Framer Motion', 'SASS'],
              image: 'https://chenpoyu.github.io/games-lottery/og-image.png',
              url: 'https://chenpoyu.github.io/games-lottery/',
              status: 'live',
            },
            {
              title: '坦克大戰',
              description:
                '經典坦克遊戲的網頁重製版，支援桌機鍵盤與手機觸控，具備 AI 敵軍、關卡與 8-bit 音效。',
              aiRole:
                'AI 協助推演關卡節奏、操作提示與技術方向，再回頭處理碰撞、控制與整體遊玩手感。',
              impact: '更快把經典玩法推到可操作、可重玩的狀態，同時保留真正影響體驗的手感調整。',
              tags: ['React 19', 'Vite', 'Canvas', 'Web Audio API', 'RWD'],
              image: 'https://chenpoyu.github.io/games-tank-battle/og-image.png',
              url: 'https://chenpoyu.github.io/games-tank-battle/',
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
              impact: '個人網站不只是履歷延伸，而是實際示範這套工作流程本身。',
              tags: ['Vue 3', 'Quasar', 'i18n', 'SEO', 'Playwright'],
              image: 'https://chenpoyu.github.io/images/og-site.png',
              url: '/',
              status: 'live',
            },
          ],
        },
      },
    },
    seo: {
      collectionName: 'AI 開發工作流 - Poyu Chen 陳柏妤',
      description:
        '我如何把 AI 放進工程流程：多模型分工、交叉審查、人工關卡與工程證據，以及上線作品與企業導入方式。',
      breadcrumbName: 'AI 開發工作流',
    },
    labels: {
      aiRole: 'AI 介入方式',
      impact: '交付價值',
    },
    status: {
      live: '已上線',
    },
    cta: {
      visit: '查看作品',
      source: '原始碼',
    },
  },
}
