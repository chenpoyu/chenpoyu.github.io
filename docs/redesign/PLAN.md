# 視覺重構實作計畫（PLAN）

> 搭配 `docs/redesign/SPEC.md` 使用。**規格以 SPEC 為準**，本文件只定義順序、檔案與檢查點。
> 執行者：開始前先完整讀過 SPEC.md。每個 Phase 結束都要：`npm run build` 通過 → 回報變更摘要 → **停下等作者確認**，再進下一 Phase。
> 每個 Phase 一個 commit，訊息格式：`redesign(phase-N): <摘要>`。

---

## 環境

```bash
npm install          # 若 node_modules 不存在
npm run dev          # 開發伺服器（Quasar 預設 http://localhost:9000）
npm run build        # 驗證建置，輸出 dist/spa
npm run lint
```

RWD 測試寬度：375、390、768、1440。主題：dark、light。

---

## Phase 0｜內容更新：工作經歷（獨立、可先做）

先做這個，因為與視覺無關、風險最低。內容已由作者確認。

- [ ] 依 SPEC §5.2 在 4 個 i18n 檔（zh-tw / en-us 的 `index.js` 與 `home.js`）的 `experience.timeline` **最前面**新增奇雲國際一筆。
- [ ] `src/pages/profile/Profile.vue`：把寫死的 `experience` 常數（約 L543–590）改為 computed，從 `tm('experience.timeline')` 產生，使用 `rt()` 或直接取值渲染（注意 vue-i18n `tm` 回傳的是 message 物件，字串需用 `rt()` 解析）。
- [ ] `grep -rn "維宜\|Weyi" src` 確認沒有其他「現任」描述。
- [ ] 檢查：`/profile` 中英文皆顯示 5 筆經歷，第一筆為奇雲國際，維宜科技顯示 4 條成就。
- [ ] Commit：`content: add 2026/08 R&D Manager role at Keywin`
- [ ] 檢查：奇雲國際一筆的 4 條 achievements 中英文皆完整顯示（內容已確認，逐字使用 SPEC §5.2）

---

## Phase 1｜設計系統基礎（Tokens + 主題 + 全域樣式）

**新增**
- `src/css/theme-tokens.css`（SPEC §1.2 全文）
- `src/composables/useTheme.js`（SPEC §2）
- `src/boot/theme.js`

**修改**
- `quasar.config.js`：`boot: [..., 'theme']`
- `src/index.template.html`：`<head>` 加入防閃爍 inline script：
  ```html
  <script>
    (function () {
      var t = 'dark'
      try { t = localStorage.getItem('poyu-theme') || 'dark' } catch (e) {}
      document.documentElement.setAttribute('data-theme', t)
    })()
  </script>
  ```
- `src/css/app.scss`：
  1. 最上方 `@import './theme-tokens.css';` 與新字體 import（取代 Manrope / Noto Serif TC）
  2. 舊變數改映射新 token（SPEC §1.3 表格），`body.body--light` / `body.body--dark` 兩區塊同樣處理
  3. `body` 網格底紋（SPEC §1.5）
  4. 新增 `--radius`、`--radius-pill`、`--space-*`、`.container`、`.section*`、`.btn-primary`、`.btn-ghost`、`.pill`（SPEC §1.4、§3.8）
- `src/css/quasar.variables.scss`：SPEC §1.3 末段 Quasar 色值
- `src/layouts/Header.vue`：先只把 `isDark` 改接 `useTheme()`（完整重做在 Phase 2）

**檢查點**
- [ ] 首次開啟為深色；切到淺色後重整仍為淺色；DevTools 看 `<html data-theme>` 與 `body.body--dark/light` 同步
- [ ] 所有頁面仍可正常瀏覽（舊版面 + 新配色），無白底黑字殘留嚴重區塊（可列出殘留處，留待後續 Phase）
- [ ] build 通過 → commit → 停下確認

---

## Phase 2｜共用元件 + 導覽列

**新增**（`src/components/ui/`）
- `StatsMatrix.vue`（§3.2）
- `BentoGrid.vue`（§3.3）
- `VerticalStepper.vue`（§3.4）
- `TechStackMatrix.vue`（§3.5）
- `BrowserFrame.vue`（§3.6）
- `NodePipeline.vue`（§3.7）
- `AdvisoryBookingCard.vue`（§4.4，可延到 Phase 6 再做）

**修改**
- `src/layouts/Header.vue`：依 §3.1 重寫模板與樣式。
  - 移除 `headerStyle` 及其 25 個捲動 CSS 變數，改為 `.is-scrolled` class
  - 手機判斷改用 CSS `@media (max-width: 767px)`；若 JS 需要判斷，使用 `$q.screen.width < 768`
  - 新增「聯絡」CTA → `router.push({ path: '/work', hash: '#contact' })`
- i18n 新增：`header.status`、`header.contact`、`techMatrix.core`、`techMatrix.production`（zh-tw + en-us）
- `src/layouts/MainLayout.vue`：頁尾樣式（§4.7）

**檢查點**
- [ ] 導覽列四種寬度皆正常；<768px 只剩漢堡、標題、主題切換；抽屜內有語言切換與狀態徽章
- [ ] 捲動時毛玻璃背後內容不干擾閱讀
- [ ] 可在暫時的測試頁或直接在 Home 試放元件確認樣式（不要 commit 測試頁）
- [ ] build 通過 → commit → 停下確認

---

## Phase 3｜首頁 `src/pages/Home.vue`

- [ ] Hero 依 §4.1 重寫（glow、兩段式標題、人像柔邊、毛玻璃數據卡）
- [ ] i18n 新增 `hero.titleZh`、`hero.titleEn`
- [ ] `heroSignals` → `StatsMatrix`（13+ / 40+ / 100+ / 20+）
- [ ] 手機版：88px 圓形頭像在標題右側、2×2 矩陣、全寬 `.btn-primary`
- [ ] 其他區塊改 `BentoGrid` / `VerticalStepper` / `.section*`，清除舊 scoped 樣式中不再使用的 class
- [ ] ContactForm 外觀（§4.6）可在此一併改
- [ ] 檢查：375 / 390 標題兩行不斷字；首屏看得到 2×2 矩陣；深淺雙主題
- [ ] build 通過 → commit → 停下確認

---

## Phase 4｜關於 + 服務

**Profile.vue**
- [ ] stats → `StatsMatrix`
- [ ] values / projects → `BentoGrid`
- [ ] skills：移除 `q-linear-progress`，依 §3.5 規則（level ≥ 85 → core）轉成 `TechStackMatrix`
- [ ] experience：`q-timeline` → `VerticalStepper`（資料來自 Phase 0 的動態 computed）
- [ ] 刪除註解掉的舊 timeline 區塊與 `timelines` 常數

**Services.vue**
- [ ] hero 新排版
- [ ] 服務項目 → 3 欄 `BentoGrid`
- [ ] process → `VerticalStepper`
- [ ] `#contact` 先保留 ContactForm（預約卡在 Phase 6 接上）

**檢查點**：Profile 無進度條；兩頁四寬度雙主題；build → commit → 停下確認

---

## Phase 5｜架構案例 `src/pages/TechArchitecture.vue`

- [ ] 為每個案例資料加 `domain`，實作 Filter Pills（§4.3），i18n `techarch.filters.*`
- [ ] Mermaid 改固定深色 `themeVariables`，移除依主題重畫的邏輯
- [ ] 架構圖容器 `--diagram-bg`；<768px 橫向捲動 + 全螢幕檢視 `q-dialog maximized`
- [ ] positioning / capability → `BentoGrid`
- [ ] 檢查：淺色模式下架構圖仍深底；切換主題不重畫（可在 render 函式加 console 計數暫時驗證後移除）
- [ ] build → commit → 停下確認

---

## Phase 6｜AI 工作流 + 顧問預約

- [ ] `workflowSteps` → `NodePipeline`（Desktop 橫向 4 欄，Mobile 垂直）
- [ ] 作品封面包 `BrowserFrame`；無圖作品用漸層佔位
- [ ] story / practice / principles → `BentoGrid`
- [ ] 完成 `AdvisoryBookingCard.vue`；i18n `advisory.*`；接到 AiWorkflow 底部與 Services `#contact`
- [ ] `ContactForm.vue` 加 `prefill`（prop 或 expose 方法）；Services 頁讀 `route.query.scope` 預填
- [ ] 檢查：多選範圍 → CTA → 表單訊息欄預填正確
- [ ] build → commit → 停下確認

---

## Phase 7｜全站 RWD / 主題 QA 與清理

- [ ] Error404 套用新樣式（§4.5）
- [ ] 以 SPEC §6 驗收清單逐項檢查 5 頁 × 4 寬度 × 2 主題
- [ ] 每頁在 console 執行 `document.documentElement.scrollWidth <= innerWidth` 確認無溢位
- [ ] 搜尋殘留舊值：`grep -rn "#a38a63\|#101c2b\|Noto Serif\|Manrope\|border-radius: \(1[6-9]\|[2-9][0-9]\)px" src`，清除或換 token
- [ ] `npm run lint`、`npm run build`
- [ ] 回報：完成項目、未處理或偏離規格之處（附原因）
- [ ] commit → 停下確認（push / 部署由作者決定）

---

## 注意事項（給執行者）

- 這幾個頁面每個 1100–1700 行，scoped 樣式很多。**逐區塊替換**，改完一個區塊就刪掉對應的舊 CSS，不要一次整頁砍掉重寫導致內容遺漏。
- 刪除任何模板區塊前，確認其中的 i18n key 都已在新元件中呈現（內容不能少）。
- 若 SPEC 與實際程式碼結構不符（例如某區塊資料形狀不同），以「保留內容、達成視覺意圖」為優先，並在該 Phase 回報中說明。
- 不要 push、不要部署（`.github/workflows/deploy.yml` 會在 push master 時部署）。
