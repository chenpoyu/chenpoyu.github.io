<template>
  <q-page class="arch-page">
    <section class="page-head">
      <div class="container head__grid">
        <div>
          <p class="section-eyebrow">{{ $t('techarch.hero.eyebrow') }}</p>
          <div class="head__badges">
            <span v-for="badge in heroBadges" :key="badge" class="pill">{{ badge }}</span>
          </div>
          <h1 class="page-head__title">
            <span v-for="line in heroTitleLines" :key="line" class="title-line">{{ line }}</span>
          </h1>
          <p class="section-subtitle">{{ $t('techarch.hero.subtitle') }}</p>
          <p class="head__text">{{ $t('techarch.hero.description') }}</p>
          <p class="head__note">{{ $t('techarch.hero.note') }}</p>
          <div class="head__actions">
            <router-link to="/work" class="btn-primary">{{ $t('techarch.hero.primaryCta') }}</router-link>
            <router-link to="/ai-workflow" class="btn-ghost">{{ $t('techarch.hero.secondaryCta') }}</router-link>
          </div>
        </div>

        <aside class="board">
          <p class="section-eyebrow">{{ $t('techarch.hero.panelEyebrow') }}</p>
          <h2 class="board__title">{{ $t('techarch.hero.panelTitle') }}</h2>
          <p class="board__note">{{ $t('techarch.hero.panelNote') }}</p>
          <ul class="board__list">
            <li v-for="point in heroPanelPoints" :key="point">{{ point }}</li>
          </ul>
          <ol class="board__cases">
            <li v-for="(item, index) in cases" :key="`${item.key}-hero`">
              <span class="board__idx">{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <p class="board__kicker">{{ item.kicker }}</p>
                <p class="board__case-title">{{ item.title }}</p>
                <p class="board__fit">{{ item.heroFit }}</p>
              </div>
            </li>
          </ol>
        </aside>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <BentoGrid :items="proofItems" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <p class="section-eyebrow">{{ $t('techarch.positioning.eyebrow') }}</p>
          <h2 class="section-title">
            <span v-for="line in positioningTitleLines" :key="line" class="title-line">{{ line }}</span>
          </h2>
          <p class="section-subtitle">{{ $t('techarch.positioning.subtitle') }}</p>
        </div>
        <BentoGrid :items="positioningCells" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <p class="section-eyebrow">{{ $t('techarch.casesIntro.eyebrow') }}</p>
          <h2 class="section-title">
            <span v-for="line in casesIntroTitleLines" :key="line" class="title-line">{{ line }}</span>
          </h2>
          <p class="section-subtitle">{{ $t('techarch.casesIntro.subtitle') }}</p>
        </div>

        <div class="filters" role="group" :aria-label="$t('techarch.filters.label')">
          <button
            v-for="key in filterKeys"
            :key="key"
            type="button"
            class="pill pill--btn"
            :class="{ 'is-active': activeFilter === key }"
            :aria-pressed="activeFilter === key"
            @click="activeFilter = key"
          >{{ $t(`techarch.filters.${key}`) }}</button>
        </div>

        <p v-if="!filteredCases.length" class="filters__empty">{{ $t('techarch.filters.empty') }}</p>

        <article v-for="item in filteredCases" :key="item.key" class="case">
          <header class="case__head">
            <div>
              <span class="case__kicker">{{ item.kicker }}</span>
              <h3 class="case__title">{{ item.title }}</h3>
              <p class="case__summary">{{ item.summary }}</p>
            </div>
            <div class="case__index">{{ String(caseOrder.indexOf(item.key) + 1).padStart(2, '0') }}</div>
          </header>

          <div class="diagram">
            <div class="diagram__meta">
              <div>
                <h4 class="diagram__title">{{ item.diagramTitle }}</h4>
                <p class="diagram__caption">{{ item.diagramCaption }}</p>
              </div>
              <button type="button" class="diagram__zoom" @click="openDiagram(item)">
                <q-icon name="fullscreen" size="18px" />{{ $t('techarch.diagram.fullscreen') }}
              </button>
            </div>
            <div class="diagram__scroll">
              <!-- eslint-disable-next-line vue/no-v-html -->
              <div class="diagram__canvas" v-html="renderedDiagrams[item.key] || ''"></div>
            </div>
          </div>

          <div class="case__grid">
            <div class="case__col">
              <div class="case__block">
                <h4 class="case__label">{{ item.contextTitle }}</h4>
                <p>{{ item.context }}</p>
              </div>
              <div class="case__block">
                <h4 class="case__label">{{ item.roleTitle }}</h4>
                <p>{{ item.role }}</p>
              </div>
              <div class="case__block">
                <h4 class="case__label">{{ item.stackTitle }}</h4>
                <div class="chips">
                  <span v-for="stackItem in item.stack" :key="stackItem" class="chip chip--core">{{ stackItem }}</span>
                </div>
              </div>
            </div>
            <div class="case__col">
              <div class="case__block">
                <h4 class="case__label">{{ item.decisionsTitle }}</h4>
                <ul class="case__list">
                  <li v-for="decision in item.decisions" :key="decision">
                    <q-icon name="north_east" size="16px" class="case__ico case__ico--gold" /><span>{{ decision }}</span>
                  </li>
                </ul>
              </div>
              <div class="case__block">
                <h4 class="case__label">{{ item.outcomesTitle }}</h4>
                <ul class="case__list">
                  <li v-for="outcome in item.outcomes" :key="outcome">
                    <q-icon name="check_circle" size="16px" class="case__ico" /><span>{{ outcome }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <p class="section-eyebrow">{{ $t('techarch.capability.eyebrow') }}</p>
          <h2 class="section-title">
            <span v-for="line in capabilityTitleLines" :key="line" class="title-line">{{ line }}</span>
          </h2>
          <p class="section-subtitle">{{ $t('techarch.capability.subtitle') }}</p>
        </div>
        <BentoGrid :items="capabilityCells" :columns="capabilityCells.length % 3 === 0 ? 3 : 2" />
      </div>
    </section>

    <section class="section">
      <div class="container closing">
        <div>
          <p class="section-eyebrow">{{ $t('techarch.closing.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('techarch.closing.title') }}</h2>
          <p class="section-subtitle">{{ $t('techarch.closing.description') }}</p>
        </div>
        <div class="closing__actions">
          <router-link to="/work" class="btn-primary">{{ $t('techarch.closing.primaryCta') }}</router-link>
          <button type="button" class="btn-ghost" @click="sendEmail">{{ $t('techarch.closing.secondaryCta') }}</button>
        </div>
      </div>
    </section>

    <q-dialog v-model="dialogOpen" maximized>
      <div class="dialog">
        <div class="dialog__bar">
          <span class="dialog__title">{{ dialogTitle }}</span>
          <button type="button" class="diagram__zoom" @click="dialogOpen = false">
            <q-icon name="close" size="18px" />{{ $t('techarch.diagram.close') }}
          </button>
        </div>
        <div class="dialog__body">
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div class="diagram__canvas diagram__canvas--full" v-html="dialogSvg"></div>
        </div>
      </div>
    </q-dialog>
  </q-page>
</template>

<script>
import { computed, defineComponent, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import mermaid from 'mermaid'
import BentoGrid from 'components/ui/BentoGrid.vue'

const caseOrder = ['iotPlatform', 'memberIdentity', 'commerceScale']

// 篩選用領域標籤（一個案例可屬於多個領域）
const caseDomains = {
  iotPlatform: ['iot'],
  memberIdentity: ['sso'],
  commerceScale: ['commerce', 'logistics']
}

const filterKeys = ['all', 'iot', 'sso', 'commerce', 'logistics']

const caseDiagrams = {
  iotPlatform: `graph TB
    Device[Vehicle / IoT Device] --> Gateway[API Gateway]
    Gateway --> Api[Backend API]
    Api --> StepFn[AWS Step Functions]
    Api --> Redis[Redis]
    StepFn --> Redis
    StepFn --> Postgres[(PostgreSQL)]
    StepFn --> S3[(AWS S3)]
    Ops[Operation Console] --> Gateway
    Ops --> Postgres`,
  memberIdentity: `sequenceDiagram
    participant Brand as Brand App
    participant Gateway as API Gateway
    participant Redis as Redis
    participant Member as Member API
    participant DB as Member DB

    Brand->>Gateway: Access protected page
    Gateway->>Gateway: Validate JWT
    Gateway->>Redis: Check token / session state
    Redis-->>Gateway: Session state
    Gateway->>Member: Request member profile
    Member->>DB: Query member data
    DB-->>Member: Member identity and roles
    Member-->>Gateway: Member response
    Gateway-->>Brand: Authorized response`,
  commerceScale: `graph LR
    Client[Web / App Users] --> CDN[CDN]
    CDN --> Gateway[API Gateway]
    Gateway --> Api[Backend API]
    Api --> Redis[Redis]
    Api --> Primary[(PostgreSQL)]
    Api --> Job[Scheduled Job / Batch]
    Job --> Primary`
}

export default defineComponent({
  name: 'TechArchitecture',
  components: { BentoGrid },

  setup() {
    const { tm } = useI18n()
    const renderedDiagrams = ref({})
    const activeFilter = ref('all')
    const dialogOpen = ref(false)
    const dialogTitle = ref('')
    const dialogSvg = ref('')

    const normalizeLines = (value, fallback) => {
      if (Array.isArray(value) && value.length > 0) {
        return value
      }
      return [fallback]
    }

    const heroBadges = computed(() => tm('techarch.hero.badges'))
    const heroProof = computed(() => tm('techarch.hero.proof'))
    const heroPanelPoints = computed(() => tm('techarch.hero.panelPoints'))
    const heroTitleLines = computed(() => normalizeLines(tm('techarch.hero.titleLines'), tm('techarch.hero.title')))
    const positioningTitleLines = computed(() => normalizeLines(tm('techarch.positioning.titleLines'), tm('techarch.positioning.title')))
    const casesIntroTitleLines = computed(() => normalizeLines(tm('techarch.casesIntro.titleLines'), tm('techarch.casesIntro.title')))
    const capabilityTitleLines = computed(() => normalizeLines(tm('techarch.capability.titleLines'), tm('techarch.capability.title')))
    const positioningItems = computed(() => tm('techarch.positioning.items'))
    const capabilityItems = computed(() => tm('techarch.capability.items'))

    const toCells = (list, icon) =>
      (list || []).map((item) => ({ icon, title: item.title, description: item.description }))

    const proofItems = computed(() => toCells(heroProof.value, 'verified'))
    const positioningCells = computed(() => toCells(positioningItems.value, 'track_changes'))
    const capabilityCells = computed(() => toCells(capabilityItems.value, 'engineering'))

    const cases = computed(() => {
      const source = tm('techarch.cases')
      return caseOrder.map((key) => ({
        key,
        diagram: caseDiagrams[key],
        ...source[key]
      }))
    })

    const filteredCases = computed(() =>
      cases.value.filter((c) => activeFilter.value === 'all' || caseDomains[c.key].includes(activeFilter.value))
    )

    // 架構圖固定深墨玉底色（深淺主題皆同），只在掛載時渲染一次
    const renderMermaid = async () => {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        securityLevel: 'strict',
        deterministicIds: false,
        themeVariables: {
          background: '#0F1412',
          primaryColor: '#131715',
          primaryTextColor: '#F4F5F4',
          primaryBorderColor: '#10B981',
          lineColor: '#D4AF37',
          secondaryColor: '#1A201D',
          tertiaryColor: '#1A201D',
          mainBkg: '#131715',
          nodeBorder: '#10B981',
          textColor: '#F4F5F4',
          clusterBkg: '#131715',
          clusterBorder: 'rgba(16,185,129,0.35)',
          actorBkg: '#131715',
          actorBorder: '#10B981',
          actorTextColor: '#F4F5F4',
          actorLineColor: '#D4AF37',
          signalColor: '#D4AF37',
          signalTextColor: '#F4F5F4',
          fontFamily: 'JetBrains Mono, monospace'
        },
        flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
        sequence: {
          diagramMarginX: 30,
          diagramMarginY: 12,
          actorMargin: 44,
          width: 180,
          height: 60,
          boxMargin: 8,
          boxTextMargin: 5,
          noteMargin: 10,
          messageMargin: 28,
          mirrorActors: false,
          useMaxWidth: true
        }
      })

      try {
        // 先載入等寬字體，避免節點依 fallback 字體量測後被裁切
        await document.fonts.load('400 16px "JetBrains Mono"')
        await document.fonts.ready
      } catch (e) {
        // 字體載入失敗不阻擋渲染
      }

      try {
        const results = await Promise.all(
          caseOrder.map(async (key) => {
            const result = await mermaid.render(`case-diagram-${key}`, caseDiagrams[key])
            return [key, result.svg]
          })
        )
        renderedDiagrams.value = Object.fromEntries(results)
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to render architecture diagrams', error)
      }
    }

    onMounted(() => {
      renderMermaid()
    })

    const openDiagram = (item) => {
      dialogTitle.value = item.diagramTitle
      // 換成獨立 id，避免與頁面上的同一張圖產生重複 id
      dialogSvg.value = (renderedDiagrams.value[item.key] || '').split(`case-diagram-${item.key}`).join(`case-diagram-${item.key}-full`)
      dialogOpen.value = true
    }

    const sendEmail = () => {
      window.location.href = 'mailto:chenpoyu1123@gmail.com?subject=架構案例合作諮詢'
    }

    return {
      caseOrder,
      heroBadges,
      heroPanelPoints,
      heroTitleLines,
      positioningTitleLines,
      casesIntroTitleLines,
      capabilityTitleLines,
      proofItems,
      positioningCells,
      capabilityCells,
      cases,
      filteredCases,
      filterKeys,
      activeFilter,
      renderedDiagrams,
      dialogOpen,
      dialogTitle,
      dialogSvg,
      openDiagram,
      sendEmail
    }
  }
})
</script>

<style lang="scss" scoped>
.page-head {
  padding-block: var(--space-12) var(--space-6);
}

.head__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: var(--space-8);
  align-items: start;
}

.head__badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin: var(--space-2) 0;
}

.page-head__title {
  margin: 0 0 var(--space-2);
  font-size: clamp(30px, 4.4vw, 52px);
  line-height: 1.2;
}

.title-line { display: block; }

.head__text,
.head__note {
  max-width: 640px;
  margin: var(--space-2) 0 0;
  color: var(--text-secondary);
}

.head__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.board {
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.board__title { margin: var(--space-1) 0; font-size: 22px; }
.board__note { margin: 0 0 var(--space-2); color: var(--text-secondary); }

.board__list {
  margin: 0 0 var(--space-3);
  padding-left: var(--space-3);
  color: var(--text-secondary);
}

.board__cases {
  display: grid;
  gap: 1px;
  margin: 0;
  padding: 0;
  list-style: none;
  overflow: hidden;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.board__cases li {
  display: flex;
  gap: var(--space-2);
  padding: var(--space-2);
  background: var(--bg-surface-elevated);
}

.board__idx {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--brand-emerald);
}

.board__kicker {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-tertiary);
}

.board__case-title { margin: 0; font-weight: 700; }
.board__fit { margin: 4px 0 0; font-size: 14px; color: var(--text-secondary); }

.section--tight { padding-block: var(--space-4); }
.section-head { margin-bottom: var(--space-6); }
.section-head .section-title { margin: var(--space-1) 0; }

.pill--btn {
  background: transparent;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.pill--btn.is-active,
.pill--btn:hover {
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
  border-color: var(--border-accent);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-bottom: var(--space-4);
}

.filters__empty { color: var(--text-secondary); }

/* ---------- Case ---------- */
.case {
  margin-bottom: var(--space-8);
  padding-bottom: var(--space-8);
  border-bottom: 1px solid var(--border-subtle);
}

.case:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: 0; }

.case__head {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.case__kicker {
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--brand-gold);
}

.case__title { margin: var(--space-1) 0; font-size: clamp(22px, 3vw, 30px); }
.case__summary { max-width: 720px; margin: 0; color: var(--text-secondary); }

.case__index {
  font-family: var(--font-mono);
  font-size: 40px;
  font-weight: 700;
  line-height: 1;
  color: var(--text-tertiary);
}

/* 架構圖：深淺主題皆為固定深墨玉底 */
.diagram {
  margin-bottom: var(--space-4);
  padding: var(--space-3);
  background: var(--diagram-bg);
  border: 1px solid rgba(16, 185, 129, 0.25);
  border-radius: var(--radius);
  color: #f4f5f4;
}

.diagram__meta {
  display: flex;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
}

.diagram__title { margin: 0; font-size: 16px; color: #f4f5f4; }
.diagram__caption { margin: 4px 0 0; font-size: 14px; color: #a3aba6; }

.diagram__zoom {
  display: inline-flex;
  flex: none;
  align-items: center;
  align-self: flex-start;
  gap: 4px;
  padding: 4px 12px;
  font-size: 13px;
  color: #10b981;
  background: transparent;
  border: 1px solid rgba(16, 185, 129, 0.35);
  border-radius: var(--radius);
  cursor: pointer;
}

.diagram__scroll { overflow-x: auto; }

.diagram__canvas {
  display: flex;
}

/* auto margin 置中：內容比容器寬時不會被裁掉左側 */
.diagram__canvas :deep(svg) {
  flex: none;
  max-width: 100%;
  height: auto;
  margin-inline: auto;
}

.case__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
}

.case__block { margin-bottom: var(--space-3); }
.case__block p { margin: 0; color: var(--text-secondary); }

.case__label {
  margin: 0 0 var(--space-1);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-tertiary);
}

.chips { display: flex; flex-wrap: wrap; gap: var(--space-1); }

.chip {
  padding: 4px 16px;
  font-family: var(--font-mono);
  font-size: 13px;
  border-radius: var(--radius-pill);
}

.chip--core {
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
  border: 1px solid var(--border-accent);
}

.case__list { margin: 0; padding: 0; list-style: none; }

.case__list li {
  display: flex;
  gap: var(--space-1);
  margin-bottom: var(--space-1);
  color: var(--text-secondary);
}

.case__ico { flex: none; margin-top: 4px; color: var(--brand-emerald); }
.case__ico--gold { color: var(--brand-gold); }

.closing {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-6);
  background: var(--bg-surface);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius);
}

.closing__actions { display: flex; flex-wrap: wrap; gap: var(--space-2); }

.dialog {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background: var(--diagram-bg);
}

.dialog__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2) var(--space-3);
  border-bottom: 1px solid rgba(16, 185, 129, 0.25);
}

.dialog__title { font-weight: 700; color: #f4f5f4; }
.dialog__body { flex: 1; padding: var(--space-3); overflow: auto; }
.diagram__canvas--full :deep(svg) { width: max(900px, 100%); max-width: none; }

@media (max-width: 1023px) {
  .head__grid,
  .case__grid { grid-template-columns: 1fr; gap: var(--space-4); }
  .closing { flex-direction: column; align-items: flex-start; }
}

@media (max-width: 767px) {
  .page-head { padding-block: var(--space-6) var(--space-3); }
  .board { padding: var(--space-2); }
  .diagram { padding: var(--space-2); }
  .diagram__canvas :deep(svg) { min-width: 720px; max-width: none; }
  .case__index { display: none; }
  .closing { padding: var(--space-3); }
  .closing__actions .btn-primary,
  .closing__actions .btn-ghost { width: 100%; }
  .head__actions .btn-primary,
  .head__actions .btn-ghost { width: 100%; }
}
</style>
