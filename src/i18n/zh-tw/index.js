import home from './home'
import services from './services'
import techarch from './techarch'
import aiWorkflow from './ai-workflow'

export default {
  failed: '執行失敗',
  success: '執行成功',
  ajax: {
    error: {
      404: '查無資料',
      500: '系統錯誤',
      network: '網路錯誤，請重新連線後重整網頁',
    }
  },

  myname: 'Poyu Chen 陳柏妤',
  footer: 'Copyright © 2026 Poyu Chen. All rights reserved.',

  header: {
    brand_name_primary: 'Poyu Chen',
    brand_name_secondary: '陳柏妤',
    brand_role: '系統架構・全端開發',
    theme: '切換明暗模式',
    light: '淺色',
    dark: '深色',
    language: '切換語言',
    menu: '開啟選單',
    status: '開放技術顧問合作',
    contact: '聯絡',
  },

  techMatrix: {
    core: '核心主力',
    production: '實戰擴展',
  },

  error404: {
    title: '找不到這個頁面',
    home: '回到首頁',
  },

  advisory: {
    title: '預約顧問諮詢',
    description: '選擇你想討論的方向，送出後我會以 Email 回覆，並與你確認合適的諮詢時段。',
    scopesLabel: '諮詢範圍（可複選）',
    cta: '預約顧問諮詢',
    prefixLabel: '諮詢範圍：',
    scopes: {
      architecture: '系統架構診斷',
      aiWorkflow: 'AI 工程流程導入',
      teamManagement: '團隊技術管理',
      highConcurrency: '高併發系統重構',
    },
  },

  menu: {
    home: '首頁',
    profile: '關於我',
    work: '服務項目',
    techarch: '架構案例',
    aiWorkflow: 'AI 開發工作流',
    blog: '部落格',
  },

  dark_mode: '深色模式',

  lang: {
    title: '語言',
    zh_tw: '繁體中文',
    en_us: 'English',
  },

  // Import home page translations
  ...home,
  ...aiWorkflow,

  tech: {
    years_exp: '年經驗'
  },

  skills: {
    title: '技術能力',
    subtitle: '多年實戰經驗累積的全端技術棧',
    categories: [
      { name: '系統架構與設計' },
      { name: '前端與移動開發' },
      { name: '後端開發' },
      { name: '資料庫技術' },
      { name: '雲端與 DevOps' }
    ],
    items: [
      {
        name: 'UML/系統建模',
        description: 'Use Case、類別圖、循序圖、活動圖'
      },
      {
        name: '需求分析',
        description: '利害關係人訪談、需求文件撰寫'
      },
      {
        name: '架構設計',
        description: 'Microservices、DDD'
      },
      {
        name: 'API 設計',
        description: 'RESTful、gRPC、API Gateway'
      },
      {
        name: '資料庫設計',
        description: 'ER Model、正規化、效能優化'
      },
      {
        name: 'Vue.js',
        description: 'SPA/CSR、Composition API、Vite'
      },
      {
        name: 'React',
        description: 'SPA/CSR、Hooks、Redux'
      },
      {
        name: 'iOS/Swift',
        description: 'SwiftUI、UIKit'
      },
      {
        name: 'Flutter',
        description: 'Widget、State Management、Provider'
      },
      {
        name: 'Java/Spring Boot',
        description: 'Spring Cloud、JPA、Security'
      },
      {
        name: '.NET Core/C#',
        description: 'ASP.NET Core、Entity Framework、LINQ'
      },
      {
        name: 'PHP/Laravel',
        description: 'Eloquent ORM、Artisan、Queue'
      },
      {
        name: 'Microservices',
        description: '服務拆分、API Gateway、分散式架構'
      },
      {
        name: 'Message Queue',
        description: 'RabbitMQ、Redis Stream'
      },
      {
        name: 'PostgreSQL',
        description: '進階查詢、效能調校、Partitioning'
      },
      {
        name: 'SQL Server',
        description: 'T-SQL、SSRS、SSIS、Always On'
      },
      {
        name: 'Redis',
        description: 'Cache Strategy、Pub/Sub、Cluster'
      },
      {
        name: 'AWS',
        description: 'EC2、S3、RDS、Lambda、CloudFormation'
      },
      {
        name: 'Azure',
        description: 'App Service、SQL Database、DevOps、Functions'
      },
      {
        name: 'Docker',
        description: 'Multi-stage Build、Compose、Registry'
      },
      {
        name: 'CI/CD',
        description: 'Jenkins、GitLab CI、GitHub Actions'
      }
    ]
  },

  projects: {
    title: '重點專案經歷',
    subtitle: '深度參與的大型系統開發與架構設計',
    luxgen: {
      name: 'LUXGEN 車聯網平台',
      description: '設計並開發大型車聯網系統，整合車輛即時數據、用戶管理與雲端服務，支援數萬台車輛同時連線。',
      tags: '車聯網 / IoT',
      highlights: [
        '架構設計：微服務架構，採用 Spring Cloud 與 API Gateway',
        '即時通訊：WebSocket 實現車輛與平台即時數據傳輸',
        '高併發處理：Redis Cluster + RabbitMQ 處理海量數據',
        '雲端部署：AWS 架構，包含 ELB、Auto Scaling、RDS'
      ]
    },
    parking: {
      name: '智慧停車管理系統',
      description: '開發全方位停車場管理解決方案，整合車牌辨識、支付系統與即時車位監控。',
      tags: '智慧城市',
      highlights: [
        '影像辨識：整合 AI 車牌辨識系統',
        '金流整合：串接多家第三方支付平台',
        '即時監控：WebSocket + Redis Pub/Sub 實現即時車位更新',
        'APP 開發：iOS (Swift) 與 Android 雙平台開發'
      ]
    },
    nitori: {
      name: 'NITORI 宜得利電商系統',
      description: '大型零售電商平台開發，支援高流量訂單處理與庫存管理系統。',
      tags: '電商',
      highlights: [
        '高可用架構：分散式系統設計，支援高併發訂單處理',
        '庫存管理：即時庫存同步機制，避免超賣問題',
        '效能優化：Redis 快取策略，頁面載入時間減少 60%',
        '數據分析：ELK Stack 建置日誌分析與業務報表'
      ]
    },
    charging: {
      name: '電動車充電站管理平台',
      description: '開發充電站營運管理系統，涵蓋充電設備監控、會員管理與計費系統。',
      tags: '綠能 / IoT',
      highlights: [
        'IoT 整合：OCPP 協定整合充電樁設備',
        '計費系統：彈性計費規則引擎，支援多種費率方案',
        '監控面板：Grafana + Prometheus 即時監控充電站狀態',
        '移動應用：React Native 開發跨平台 APP'
      ]
    },
    seven: {
      name: '7-ELEVEN 物流配送系統',
      description: '大型連鎖超商物流管理系統，整合訂單、倉儲與配送路徑優化。',
      tags: '物流',
      highlights: [
        '路徑優化：演算法優化配送路線，降低物流成本 25%',
        '即時追蹤：GPS 整合與即時配送狀態更新',
        'WMS 整合：倉儲管理系統與 PDA 設備整合',
        '大數據分析：預測模型優化庫存配置'
      ]
    },
    unimember: {
      name: '統一集團會員整合平台',
      description: '跨品牌會員系統整合，實現單一會員帳號串接多個子品牌服務。',
      tags: '會員系統',
      highlights: [
        'SSO 單一登入：OAuth 2.0 實現跨平台認證',
        '點數系統：分散式點數交易與兌換機制',
        '會員畫像：大數據分析建立精準行銷模型',
        '安全防護：資安強化，通過 ISO 27001 稽核'
      ]
    },
    government: {
      name: '政府系統標案',
      description: '承接國防部、高公局等政府單位系統開發與維運專案，確保系統穩定與資安合規',
      tags: '政府標案 • 資安合規 • 公文系統',
      highlights: [
        '國防部軍民網公文交換系統',
        '高公局邊坡與隧道管理系統',
        '符合政府資安規範與稽核',
        '系統穩定運行與持續維護'
      ]
    },
    military: {
      name: '軍方資電系統',
      description: '為資電指揮部開發電子簽核表單系統，處理軍方內部文件流程與權限管理',
      tags: '軍方專案 • 電子簽核 • 權限控管',
      highlights: [
        '資電指揮部電子簽核表單系統',
        '多層級權限管理機制',
        '符合軍方資安要求',
        '支援離線與線上雙模式運作'
      ]
    }
  },

  experience: {
    title: '工作經歷',
    subtitle: '13 年技術生涯，從工程師到技術管理者的成長歷程',
    timeline: [
      {
        year: '2026/8 - 至今',
        title: '研發經理（R&D Manager）',
        company: '奇雲國際股份有限公司',
        description: '負責公司 IoT、AI 與企業應用產品之研發管理、技術架構規劃及產品發展，統籌研發資源、專案交付與技術決策，推動工程標準化、自動化及產品化，兼顧系統品質、資訊安全、營運穩定性與長期維護成本。',
        achievements: [
          '研發管理與專案交付：統籌跨產品研發團隊、資源配置、需求優先順序及專案時程，建立工項追蹤與交付驗收機制，提升研發管理透明度。',
          '產品架構與技術決策：主導 IoT、AI、Edge Computing 與雲端平台之架構設計、既有系統現代化及共用模組規劃，提升產品擴充性與可維護性。',
          '研發流程與工程治理：推動 CI/CD、DevSecOps、MLOps、AI 輔助開發及工程規範建置，建立標準化開發、測試、部署與品質控管流程。',
          '技術營運與跨部門協作：負責雲端基礎設施、資訊安全、正式環境穩定性及重大技術問題處理，協同業務與專案團隊進行需求評估、技術可行性分析及成本規劃。'
        ]
      },
      {
        year: '2022/8 - 2026/3',
        title: '技術經理 (軟體專案處處長)',
        company: '維宜科技股份有限公司',
        description: '擔任專案軟體處處長，負責管理四個部門（會計帳務、物聯網、會員、人事薪資），總人數最高達 32 人',
        achievements: [
          '負責軟體專案開發，包含政府標案與客製化軟體專案',
          '建立技術標準與開發流程，制定公版開發底層與框架',
          '持續了解執行單位工作內容，提供經驗分享與工具導入',
          '協助同仁提升產值，優化工作流程'
        ]
      },
      {
        year: '2019 - 2025/12',
        title: '技術經理 (專案部部長）',
        company: '越世實業股份有限公司',
        description: '擔任技術部門主管，負責管理與帶領專案開發部門，管理人數最多達 40 人',
        achievements: [
          '承接政府標案、客製化軟體專案、人力外包服務',
          '建立公司技術規範：公版開發底層、文件規格、專案開發流程',
          '主導開發物聯網系統、車聯網系統、電子商務系統',
          '設計系統架構因應高併發、大流量場景'
        ]
      },
      {
        year: '2016/4 - 2019',
        title: '資深工程師',
        company: '越世實業股份有限公司',
        description: '負責 Java 系統架構開發與維護，參與車聯網、電商等核心專案',
        achievements: [
          '負責納智捷車聯網系統架構開發',
          '優化系統效能，處理高併發場景',
          '使用 Spring、Hibernate、MyBatis 等技術',
          '累積系統架構設計與技術選型經驗'
        ]
      },
      {
        year: '2013/4 - 2016/3',
        title: '技術顧問 (Java 工程師)',
        company: '鴻揚科技有限公司',
        description: '擔任外包人力派遣至宏碁 Acer，進行系統的開發與維護',
        achievements: [
          '參與財稅局地方稅系統再造-土地增值稅務服務',
          '55688生活大管家系統建置',
          '外貿協會內部系統維運',
          '使用 Java、Struts2、Spring、Oracle 等技術'
        ]
      }
    ]
  },

  profile: {
    label: '13 年全端開發、架構設計與技術管理經驗',
    cover_eyebrow: 'About',
    cover_summary: '擅長把複雜系統、跨部門需求與團隊交付節奏，整理成能長期演進的技術結構。',
    intro_eyebrow: '從第一線開發到技術管理',
    description: '職涯從工程師起步，核心能力一直圍繞在系統設計、問題拆解與交付落地。從 Java 後端開發、資料庫設計，到前端、雲端與整合架構，逐步累積出一套能從需求一路走到上線的完整視角。\n\n長期處理車聯網、物聯網、會員整合、電商與政府專案等高複雜度題型。面對高流量、跨系統整合與長期維運壓力，在意的不只是功能完成，而是系統能否穩定、團隊能否持續、決策能否支撐下一階段的成長。\n\n進入管理角色後，帶領過 32 至 40 人規模的團隊，負責技術判斷、架構方向、人才培育與專案節奏校準。理想中的技術管理，不是遠離現場，而是在複雜局面裡，依然能把問題說清楚、把方向拉正、把資源放在真正有價值的位置。',
    develop: '技術開發',
    leader: '團隊領導',
    teach: '傳承分享',
    quote: '真正重要的，不只是把系統做出來，而是把複雜度整理到團隊可以持續交付，也能持續成長。',
    quote_from: '── Poyu Chen',
    sections: {
      stats: {
        title: '累積下來的工作尺度',
        subtitle: '這些數字不是履歷裝飾，而是長期在交付現場累積出來的工作痕跡。'
      },
      values: {
        title: '做事的核心方式',
        subtitle: '比起炫技，更重視問題定義、系統結構、交付品質與團隊成長是否能被一起照顧。'
      },
      projects: {
        title: '代表專案',
        subtitle: '這些專案不是技術清單，而是面對高併發、跨系統整合與長期維運時，實際採取過的處理方式。'
      },
      skills: {
        title: '技術能力',
        subtitle: '技術廣度不是為了堆疊名詞，而是為了在不同場景下，選出真正合適的方法與組合。'
      },
      experience: {
        title: '職涯脈絡',
        subtitle: '從工程師、資深開發到技術管理，角色雖然變化，核心始終是讓系統與團隊一起變穩。'
      }
    },
    project_highlights_label: '專案亮點',
    experience_achievements_label: '關鍵成果',
    pillars: {
      architecture: {
        title: '先把問題定義清楚',
        description: '先釐清需求真正要解的事情、系統邊界與風險來源，再進入技術設計，能避免團隊在模糊方向裡來回重工。'
      },
      problem_solving: {
        title: '把結構做穩，而不是只把功能做完',
        description: '架構、資料流、責任切分與維運成本需要一起思考。穩定性與可演進性，也應該從一開始就被設計進去。'
      },
      team_leadership: {
        title: '讓交付靠方法，不靠硬撐',
        description: '技術標準、決策節奏與團隊協作方式都很重要，因為真正可持續的交付，不該建立在少數人的燃燒之上。'
      },
      continuous_learning: {
        title: '持續更新視角與工具箱',
        description: '持續吸收新技術與新方法，重點不是追逐流行，而是判斷哪些工具真的能改善產品、流程與團隊能力。'
      }
    },
    timeline: {
      title1: '學習第一個程式語言 Java',
      message1: '資訊管理學系開啟程式這條路，藉著熱情寫出許許多多的小程式，也在初入門的學校課程中，接觸了傳統的 JSP Servlet，實作會員系統、購物車、商城下單...，奠定日後踏入資訊業的契機。',
      title2: '開啟網頁工程師之門 PHP',
      message2: '畢業專題做產學合作，利用 PHP、MySQL、HTML、JavaScript、jQuery、CSS 開發比賽報名與抽籤系統。在後來工作後的時間也利用 Laravel 搭配 XAMPP 開發書店系統 Web API 提供給 APP 操作。',
      title3: '五花八門技術修煉 Framework、Database、Server、OS',
      message3: '踏入資訊業界的頭年就是技術練功房，快速提升，接觸 Spring、Struts、Ajax、Hibernate、MyBatis、Crontab、Oracle、SQL Server、PostgreSQL、PL/SQL、Windows Server、Linux、Ubuntu... 透過不同的案子接觸不一樣的技術，提升經驗與能力。',
      title4: '跟上 APP 潮流 Swift',
      message4: '在資訊業界有了點資歷後，希望自己不斷進步，於是自學 Swift 4 開發 iOS APP，練習過程中依照自己的需求實作多個 APP，也因此些作品進而積極爭取到公司 APP 案的機會進行實作，先後開發上架三四個 APP。',
      title5: '跳脫舒適圈！我不寫程式了！',
      message5: '開發、維運、網頁、手機、設計、分析... 專案中的各個過程、角色、狀況都經歷過後，終於得到機會挑戰管理領導領域，並非從此不寫程式，而是要將人適才所用、因材施教，帶領工程師完成專案，給予方向與建議，並分享經驗與協助規劃職涯。',
      title6: '以身作則 Vue.js、.NET Core',
      message6: '開始帶領專案團隊後漸漸與技術有脫節，當面臨問題或是人力吃緊時會出現無法協助的情況，讓我重新正視我自己，於是將管理工作開始釋放出更多空間與權限，讓同仁有機會展現，並將多出的時間加入專案與專研技術，包含 C#、.NET Core、Vue.js、Ruby on Rails、Node.js、Golang、AWS、Azure、CDN、ELK...',
      title7: '轉型專業，提供貢獻',
      message7: '透由接軌更多新的技術後，選擇對於團隊發展最好的方向，讓團隊提供更專業的服務與解決方案，轉型個人價值與量化產值，提高部門與公司利益。',
      title8: '我的未來不是夢',
      message8: '資訊業界深如海廣如天，只有持續精進才能立足，期許未來依然跟上技術的腳步，利用資訊科技提升生活，增加娛樂與便利性。',
    },
    label3: '對任何技能的掌握，都需要一生的刻苦操練。',
    card: {
      title1: '程式語言',
      subtitle1: '',
      message1: '- Java [13+ years exp.] \n- C# / .NET [6+ years exp.] \n- PHP [3+ years exp.] \n- Swift [2+ years exp.] \n- Vue.js [5+ years exp.] \n- React [4+ years exp.] \n- SQL / PL/SQL / T-SQL \n- HTML / CSS \n- JavaScript / TypeScript / jQuery',
      title2: '框架與工具',
      subtitle2: '',
      message2: '- Spring MVC / Spring Boot [13+ years exp.] \n- Hibernate / MyBatis [10+ years exp.] \n- ASP.NET Core [6+ years exp.] \n- Entity Framework Core [6+ years exp.] \n- Laravel [3+ years exp.] \n- Quasar / Vuetify [4+ years exp.]',
      title3: '資料庫',
      subtitle3: '',
      message3: '- PostgreSQL [10+ years exp.] \n- SQL Server [10+ years exp.] \n- Oracle [8+ years exp.] \n- MySQL [8+ years exp.] \n- Redis [5+ years exp.] \n- ElastiCache [3+ years exp.]',
      title4: '其他技術',
      subtitle4: '',
      message4: '- Docker / Kubernetes \n- AWS / Azure \n- Linux / Ubuntu \n- Git / CI/CD \n- RESTful API / gRPC \n- Nginx / Load Balancer \n- ELK Stack \n- Figma / Draw.io',
    }
  },

  ...services,
  ...techarch
}
