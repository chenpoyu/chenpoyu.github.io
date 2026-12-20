<template>
  <q-page ref="pageRef" class="cases-page">
    <section class="page-head">
      <div class="container">
        <p class="section-eyebrow">{{ $t('casesPage.head.eyebrow') }}</p>
        <h1 class="page-head__title">{{ $t('casesPage.head.title') }}</h1>
        <p class="section-subtitle">{{ $t('casesPage.head.subtitle') }}</p>
      </div>
    </section>

    <section class="section section--first">
      <div class="container cases">
        <article v-for="item in cases" :id="item.id" :key="item.id" class="case" data-reveal="up">
          <header class="case__head">
            <p class="case__kicker">
              {{ item.kicker }}
              <span v-if="item.status" class="case__status">{{ item.status }}</span>
            </p>
            <h2 class="case__title">{{ item.title }}</h2>
            <p class="case__metric">
              <span class="case__metric-value"><CountUp :text="item.metric.value" /></span>
              <span class="case__metric-label">{{ item.metric.label }}</span>
            </p>
            <button v-if="item.diagram" type="button" class="case__diagram-btn" @click="openDiagram(item)">
              <q-icon name="schema" size="18px" aria-hidden="true" />{{ $t('casesPage.labels.diagram') }}
            </button>
          </header>

          <dl class="case__story">
            <div v-for="part in ['situation', 'approach', 'result']" :key="part" class="case__row">
              <dt>{{ $t(`casesPage.labels.${part}`) }}</dt>
              <dd>{{ item[part] }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>

    <section id="workflow" class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('casesPage.workflow.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('casesPage.workflow.title') }}</h2>
          <p class="section-subtitle">{{ $t('casesPage.workflow.subtitle') }}</p>
        </div>
        <NodePipeline :nodes="pipelineNodes" data-reveal="up" />
      </div>
    </section>

    <section id="shipped" class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('casesPage.shipped.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('casesPage.shipped.title') }}</h2>
          <p class="section-subtitle">{{ $t('casesPage.shipped.subtitle') }}</p>
        </div>

        <div class="projects">
          <article v-for="item in projects" :key="item.id" class="project" data-reveal="up">
            <BrowserFrame :url="frameUrl(item.url)">
              <img
                v-if="item.image && !failedImages[item.id]"
                :src="item.image"
                :alt="item.title"
                loading="lazy"
                @error="failedImages[item.id] = true"
              />
              <div v-else class="project__placeholder">
                <q-icon :name="groupIcons[item.group] || 'auto_awesome'" size="48px" />
              </div>
              <span class="project__status">{{ $t('casesPage.shipped.live') }}</span>
            </BrowserFrame>

            <p class="project__group">{{ item.groupTitle }}</p>
            <h3 class="project__title">{{ item.title }}</h3>
            <p class="project__desc">{{ item.description }}</p>

            <dl v-if="item.aiRole" class="project__facts">
              <dt>{{ $t('casesPage.shipped.aiRole') }}</dt>
              <dd>{{ item.aiRole }}</dd>
            </dl>

            <div class="project__tags">
              <span v-for="tag in item.tags" :key="tag" class="project__tag">{{ tag }}</span>
            </div>

            <div class="project__actions">
              <router-link v-if="item.url === '/'" :to="$lp('/')" class="btn-ghost project__btn">
                <q-icon name="home" size="18px" />{{ $t('casesPage.shipped.visit') }}
              </router-link>
              <a v-else :href="item.url" target="_blank" rel="noopener noreferrer" class="btn-ghost project__btn">
                <q-icon name="open_in_new" size="18px" />{{ $t('casesPage.shipped.visit') }}
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <q-dialog v-model="dialog.open" maximized>
      <div class="dialog">
        <div class="dialog__bar">
          <span class="dialog__title">{{ dialog.title }}</span>
          <button type="button" class="case__diagram-btn" @click="dialog.open = false">
            <q-icon name="close" size="18px" aria-hidden="true" />{{ $t('casesPage.labels.close') }}
          </button>
        </div>
        <div class="dialog__body">
          <q-spinner v-if="!dialog.svg" color="positive" size="40px" class="dialog__spinner" />
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div v-else class="dialog__canvas" v-html="dialog.svg"></div>
        </div>
      </div>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import NodePipeline from 'components/ui/NodePipeline.vue'
import BrowserFrame from 'components/ui/BrowserFrame.vue'
import CountUp from 'components/ui/CountUp.vue'
import { useReveal } from 'src/composables/useReveal'
import { useJsonLd } from 'src/composables/useJsonLd'
import { renderDiagram } from 'src/utils/caseDiagrams'
import { SITE_URL, absoluteUrl } from 'src/seo/pages.js'

const { t, tm, locale } = useI18n()
const pageRef = ref(null)
const failedImages = reactive({})
const dialog = reactive({ open: false, title: '', svg: '' })

useReveal(pageRef)

const list = (value) => (Array.isArray(value) ? value : [])

const cases = computed(() => list(tm('casesPage.items')))

const pipelineNodes = computed(() =>
  list(tm('casesPage.workflow.steps')).map((step) => ({
    title: step.title,
    summary: step.summary,
    gate: step.gate === true ? t('casesPage.workflow.gate') : ''
  }))
)

const groupIcons = { educationalWebsites: 'school', games: 'sports_esports', customWebsites: 'language' }

// 分類只當作卡片上的小標，作品放在同一個格線裡
const projects = computed(() =>
  Object.entries(tm('casesPage.shipped.groups') || {}).flatMap(([group, data]) =>
    list(data.items).map((item, index) => ({
      id: `${group}-${index}`,
      group,
      groupTitle: data.title,
      title: item.title,
      description: item.description,
      aiRole: item.aiRole || '',
      tags: list(item.tags),
      image: item.image || '',
      url: item.url || ''
    }))
  )
)

const frameUrl = (url) => (url === '/' ? SITE_URL.replace(/^https?:\/\//, '') : url.replace(/^https?:\/\//, '').replace(/\/$/, ''))

const openDiagram = async (item) => {
  Object.assign(dialog, { open: true, title: `${item.title}・${item.diagramTitle}`, svg: '' })
  try {
    dialog.svg = await renderDiagram(item.diagram)
  } catch (error) {
    console.error('Failed to render diagram', error)
    dialog.open = false
  }
}

useJsonLd(() => {
  const pageUrl = absoluteUrl('/cases', locale.value)
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t('casesPage.head.title'),
      description: t('casesPage.head.subtitle'),
      url: pageUrl,
      inLanguage: locale.value === 'zh-tw' ? 'zh-TW' : 'en-US',
      author: { '@type': 'Person', name: 'Poyu Chen', alternateName: '陳柏妤', url: absoluteUrl('/', locale.value) },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projects.value.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.title,
          url: item.url === '/' ? absoluteUrl('/', locale.value) : item.url
        }))
      }
    }
  ]
})
</script>

<style lang="scss" scoped>
.page-head {
  padding-block: var(--space-12) var(--space-4);
}

.page-head__title {
  margin: var(--space-1) 0 var(--space-2);
  font-size: clamp(32px, 5vw, 56px);
  line-height: 1.15;
}

.section--first { padding-top: var(--space-4); }
.section-head { margin-bottom: var(--space-6); }
.section-head .section-title { margin: var(--space-1) 0; }

/* ---------- Cases ---------- */
.cases {
  display: grid;
  gap: var(--space-3);
}

.case {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr);
  gap: var(--space-6);
  padding: var(--space-4);
  scroll-margin-top: 88px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.case__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1);
  margin: 0;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--brand-gold);
}

.case__status {
  padding: 2px 10px;
  color: var(--brand-emerald);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius-pill);
}

.case__title { margin: var(--space-1) 0 var(--space-2); font-size: clamp(22px, 2.6vw, 28px); line-height: 1.3; }

.case__metric { display: grid; gap: 2px; margin: 0; }

.case__metric-value {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: clamp(28px, 3.4vw, 36px);
  font-weight: 700;
  line-height: 1.15;
  color: var(--brand-emerald);
}

.case__metric-label { font-size: 14px; color: var(--text-secondary); }

.case__diagram-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: var(--space-3);
  padding: 6px 14px;
  font: inherit;
  font-size: 14px;
  color: var(--brand-emerald);
  background: transparent;
  border: 1px solid var(--border-accent);
  border-radius: var(--radius);
  cursor: pointer;
}

.case__diagram-btn:hover { background: var(--brand-emerald-soft); }

.case__story { margin: 0; }

.case__row {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  gap: var(--space-2);
  padding-block: var(--space-2);
  border-top: 1px solid var(--border-subtle);
}

.case__row:first-child { padding-top: 0; border-top: 0; }

.case__row dt {
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.04em;
  color: var(--text-tertiary);
}

.case__row dd { margin: 0; color: var(--text-secondary); }
.case__row:last-child dd { color: var(--text-primary); }

/* ---------- Shipped work ---------- */
.projects {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.project {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.project__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: var(--brand-emerald);
  background: linear-gradient(135deg, var(--brand-emerald-soft), var(--brand-gold-soft));
}

.project__status {
  position: absolute;
  top: var(--space-1);
  right: var(--space-1);
  padding: 2px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--brand-emerald);
  background: var(--bg-glass);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius-pill);
  backdrop-filter: blur(12px);
}

.project__group { margin: var(--space-2) 0 0; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.04em; color: var(--brand-gold); }
.project__title { margin: 4px 0 var(--space-1); font-size: 20px; }
.project__desc { margin: 0; color: var(--text-secondary); }

.project__facts { margin: var(--space-2) 0 0; font-size: 14px; }

.project__facts dt {
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-tertiary);
}

.project__facts dd { margin: 4px 0 0; color: var(--text-secondary); }

.project__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-top: var(--space-2);
}

.project__tag {
  padding: 2px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius-pill);
}

.project__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-top: auto;
  padding-top: var(--space-2);
}

.project__btn { height: 40px; padding: 0 var(--space-2); font-size: 14px; }

/* ---------- Diagram dialog（深淺主題皆為固定深墨玉底） ---------- */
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
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-bottom: 1px solid rgba(16, 185, 129, 0.25);
}

.dialog__bar .case__diagram-btn { margin-top: 0; color: #10b981; }
.dialog__title { font-weight: 700; color: #f4f5f4; }
.dialog__body { position: relative; flex: 1; padding: var(--space-3); overflow: auto; }
.dialog__spinner { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }
.dialog__canvas { display: flex; }
.dialog__canvas :deep(svg) { flex: none; width: max(900px, 100%); max-width: none; height: auto; margin-inline: auto; }

/* ---------- Responsive ---------- */
@media (max-width: 1023px) {
  .case { grid-template-columns: 1fr; gap: var(--space-3); }
  .projects { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 767px) {
  .page-head { padding-block: var(--space-6) var(--space-2); }
  .case { padding: var(--space-3); }
  .case__row { grid-template-columns: 1fr; gap: 4px; }

  /* 手機版作品改成橫向滑動，一次看一張半 */
  .projects {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: 78%;
    gap: var(--space-2);
    overflow-x: auto;
    padding-bottom: var(--space-2);
    scroll-snap-type: x mandatory;
    overscroll-behavior-x: contain;
  }

  .project { scroll-snap-align: start; }

  /* 手機版作品卡只留名稱、簡介與連結 */
  .project__facts,
  .project__tags { display: none; }

  .project__desc {
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .project__actions { padding-top: var(--space-1); }
}
</style>
