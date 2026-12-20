<template>
  <q-page class="ai-page">
    <section class="page-head">
      <div class="container head__grid">
        <div>
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.hero.eyebrow') }}</p>
          <h1 class="page-head__title">{{ $t('aiWorkflowPage.hero.title') }}</h1>
          <p class="head__subtitle">{{ $t('aiWorkflowPage.hero.subtitle') }}</p>
          <p class="head__text">{{ $t('aiWorkflowPage.hero.description') }}</p>
          <div class="head__actions">
            <button type="button" class="btn-primary" @click="scrollToSection('workflow')">{{ $t('aiWorkflowPage.hero.primaryCta') }}</button>
            <button type="button" class="btn-ghost" @click="scrollToSection('portfolio')">{{ $t('aiWorkflowPage.hero.secondaryCta') }}</button>
          </div>
        </div>

        <aside class="aside">
          <div class="aside__panel">
            <p class="section-eyebrow">{{ $t('aiWorkflowPage.hero.panelLabel') }}</p>
            <h2 class="aside__title">{{ $t('aiWorkflowPage.hero.panelTitle') }}</h2>
            <p class="aside__body">{{ $t('aiWorkflowPage.hero.panelBody') }}</p>
          </div>
          <ul class="signals">
            <li v-for="(item, index) in roles" :key="index" class="signals__item">
              <span class="signals__value">{{ item.value }}</span>
              <div>
                <p class="signals__label">{{ item.label }}</p>
                <p class="signals__caption">{{ item.caption }}</p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.states.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.states.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.states.subtitle') }}</p>
        </div>
        <BentoGrid :items="stateCells" :columns="2" data-reveal="up" />
      </div>
    </section>

    <section id="workflow" class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.pipeline.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.pipeline.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.pipeline.subtitle') }}</p>
        </div>
        <NodePipeline :nodes="pipelineNodes" data-reveal="up" />
        <div class="coda" data-reveal="up">
          <p class="coda__label">{{ $t('aiWorkflowPage.pipeline.codaLabel') }}</p>
          <p class="coda__text">{{ $t('aiWorkflowPage.pipeline.codaText') }}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.tracks.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.tracks.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.tracks.subtitle') }}</p>
        </div>

        <div class="tracks">
          <article v-for="track in tracks" :key="track.title" class="track" data-reveal="up">
            <p class="section-eyebrow">{{ track.eyebrow }}</p>
            <h3 class="track__title">{{ track.title }}</h3>
            <ul class="track__list">
              <li v-for="(bullet, bi) in track.bullets" :key="bi">{{ bullet }}</li>
            </ul>
            <div class="track__closing">
              <p class="track__closing-label">{{ $t('aiWorkflowPage.tracks.closingLabel') }}</p>
              <p class="track__closing-text">{{ track.closing }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.lessons.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.lessons.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.lessons.subtitle') }}</p>
        </div>
        <BentoGrid :items="lessonCells" :columns="2" data-reveal="up">
          <template #cell="{ item }">
            <div class="lesson__fix">
              <p class="lesson__fix-label">{{ $t('aiWorkflowPage.lessons.fixLabel') }}</p>
              <p class="lesson__fix-text">{{ item.fix }}</p>
            </div>
          </template>
        </BentoGrid>
      </div>
    </section>

    <section id="cases" class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.cases.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.cases.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.cases.subtitle') }}</p>
        </div>

        <div class="cases">
          <article v-for="item in cases" :key="item.title" class="case" data-reveal="up">
            <div class="case__head">
              <p class="case__eyebrow">{{ item.eyebrow }}</p>
              <span class="case__status">{{ item.status }}</span>
            </div>
            <h3 class="case__title">{{ item.title }}</h3>
            <dl class="case__stats">
              <div v-for="stat in item.stats" :key="stat.label" class="case__stat">
                <dt class="case__stat-value">{{ stat.value }}</dt>
                <dd class="case__stat-label">{{ stat.label }}</dd>
              </div>
            </dl>
            <ul class="case__list">
              <li v-for="(bullet, bi) in item.bullets" :key="bi">{{ bullet }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.adoption.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.adoption.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.adoption.subtitle') }}</p>
        </div>

        <p class="block-label" data-reveal="up">{{ $t('aiWorkflowPage.adoption.typesLabel') }}</p>
        <div class="types" data-reveal="up">
          <div v-for="type in adoptionTypes" :key="type.title" class="type" :class="{ 'type--highlight': type.highlight }">
            <h3 class="type__title">{{ type.title }}</h3>
            <p class="type__desc">{{ type.description }}</p>
          </div>
        </div>

        <div class="adoption__grid">
          <div data-reveal="up">
            <p class="block-label">{{ $t('aiWorkflowPage.adoption.stepsLabel') }}</p>
            <VerticalStepper :steps="adoptionSteps" />
          </div>
          <div class="standards" data-reveal="up">
            <p class="block-label">{{ $t('aiWorkflowPage.adoption.standardsLabel') }}</p>
            <ul class="standards__list">
              <li v-for="(item, si) in adoptionStandards" :key="si">
                <q-icon name="check_circle" size="20px" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="portfolio" class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.portfolio.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.portfolio.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.portfolio.subtitle') }}</p>
        </div>

        <div class="projects">
          <article v-for="item in portfolioItems" :key="item.id" class="project" data-reveal="up">
            <BrowserFrame :url="frameUrl(item.url)">
              <img
                v-if="item.image && !failedImages[item.id]"
                :src="item.image"
                :alt="item.title"
                loading="lazy"
                @error="onImageError(item.id)"
              />
              <div v-else class="project__placeholder">
                <q-icon :name="getSectionIcon(item.group)" size="48px" />
              </div>
              <span class="project__status project__status--live">{{ $t('aiWorkflowPage.status.live') }}</span>
            </BrowserFrame>

            <p class="project__group">{{ item.groupTitle }}</p>
            <h3 class="project__title">{{ item.title }}</h3>
            <p class="project__desc">{{ item.description }}</p>

            <dl class="project__facts">
              <dt>{{ $t('aiWorkflowPage.labels.aiRole') }}</dt>
              <dd>{{ item.aiRole }}</dd>
              <dt>{{ $t('aiWorkflowPage.labels.impact') }}</dt>
              <dd>{{ item.impact }}</dd>
            </dl>

            <div class="project__tags">
              <span v-for="tag in item.tags" :key="tag" class="project__tag">{{ tag }}</span>
            </div>

            <div class="project__actions">
              <router-link v-if="item.url === '/'" :to="$lp('/')" class="btn-ghost project__btn">
                <q-icon name="home" size="18px" />{{ $t('aiWorkflowPage.cta.visit') }}
              </router-link>
              <button v-else type="button" class="btn-ghost project__btn" @click="openProject(item.url)">
                <q-icon name="open_in_new" size="18px" />{{ $t('aiWorkflowPage.cta.visit') }}
              </button>
              <button v-if="item.sourceUrl" type="button" class="btn-ghost project__btn" @click="openProject(item.sourceUrl)">
                <q-icon name="code" size="18px" />{{ $t('aiWorkflowPage.cta.source') }}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="tools" data-reveal="up">
          <div class="tools__head">
            <div>
              <p class="section-eyebrow">{{ $t('aiWorkflowPage.tools.eyebrow') }}</p>
              <h2 class="tools__title">{{ $t('aiWorkflowPage.tools.title') }}</h2>
            </div>
            <span class="tools__date">{{ $t('aiWorkflowPage.tools.asOf') }}</span>
          </div>
          <table class="tools__table">
            <thead>
              <tr>
                <th scope="col">{{ $t('aiWorkflowPage.tools.roleLabel') }}</th>
                <th scope="col">{{ $t('aiWorkflowPage.tools.toolLabel') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in toolRows" :key="row.role">
                <td>{{ row.role }}</td>
                <td class="tools__name">{{ row.tools }}</td>
              </tr>
            </tbody>
          </table>
          <p class="tools__note">{{ $t('aiWorkflowPage.tools.note') }}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <AdvisoryBookingCard data-reveal="up" />
      </div>
    </section>
  </q-page>
</template>

<script>
import { createRevealObserver } from 'src/utils/revealOnScroll'
import { absoluteUrl } from 'src/seo/pages.js'
import BentoGrid from 'components/ui/BentoGrid.vue'
import VerticalStepper from 'components/ui/VerticalStepper.vue'
import NodePipeline from 'components/ui/NodePipeline.vue'
import BrowserFrame from 'components/ui/BrowserFrame.vue'
import AdvisoryBookingCard from 'components/ui/AdvisoryBookingCard.vue'

export default {
  name: 'AiWorkflowPage',

  components: { BentoGrid, VerticalStepper, NodePipeline, BrowserFrame, AdvisoryBookingCard },

  data() {
    return {
      structuredDataScript: null,
      revealObserver: null,
      revealFallbackTimer: null,
      failedImages: {}
    }
  },

  computed: {
    roles() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.roles')).map((item) => ({
        value: this.toText(item.value),
        label: this.toText(item.label),
        caption: this.toText(item.caption)
      }))
    },

    stateCells() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.states.items')).map((item) => ({
        title: this.toText(item.title),
        description: this.toText(item.description)
      }))
    },

    pipelineNodes() {
      const gate = `${this.$t('aiWorkflowPage.pipeline.gateLabel')}・${this.$t('aiWorkflowPage.pipeline.gateText')}`
      return this.normalizeArray(this.$tm('aiWorkflowPage.pipeline.steps')).map((step) => ({
        title: this.toText(step.title),
        summary: this.toText(step.summary),
        gate: step.gate === true ? gate : ''
      }))
    },

    tracks() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.tracks.items')).map((track) => ({
        eyebrow: this.toText(track.eyebrow),
        title: this.toText(track.title),
        bullets: this.normalizeArray(track.bullets).map((bullet) => this.toText(bullet)),
        closing: this.toText(track.closing)
      }))
    },

    lessonCells() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.lessons.items')).map((item) => ({
        title: this.toText(item.problem),
        fix: this.toText(item.fix)
      }))
    },

    cases() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.cases.items')).map((item) => ({
        eyebrow: this.toText(item.eyebrow),
        title: this.toText(item.title),
        status: this.toText(item.status),
        bullets: this.normalizeArray(item.bullets).map((bullet) => this.toText(bullet)),
        stats: this.normalizeArray(item.stats).map((stat) => ({
          value: this.toText(stat.value),
          label: this.toText(stat.label)
        }))
      }))
    },

    adoptionTypes() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.adoption.types')).map((item) => ({
        title: this.toText(item.title),
        description: this.toText(item.description),
        highlight: item.highlight === true
      }))
    },

    adoptionSteps() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.adoption.steps')).map((item) => ({
        title: this.toText(item.title),
        description: this.toText(item.description)
      }))
    },

    adoptionStandards() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.adoption.standards')).map((item) => this.toText(item))
    },

    toolRows() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.tools.rows')).map((row) => ({
        role: this.toText(row.role),
        tools: this.toText(row.tools)
      }))
    },

    // 分類只當作卡片上的小標，作品放在同一個格線裡
    portfolioItems() {
      return Object.entries(this.normalizeObject(this.$tm('aiWorkflowPage.portfolio.groups'))).flatMap(([key, group]) =>
        this.normalizeArray(group.items).map((item, index) => ({
          id: `${key}-${index}`,
          group: key,
          groupTitle: this.toText(group.title),
          title: this.toText(item.title),
          description: this.toText(item.description),
          aiRole: this.toText(item.aiRole),
          impact: this.toText(item.impact),
          tags: this.normalizeArray(item.tags).map((tag) => String(tag)),
          image: this.toText(item.image),
          url: this.toText(item.url),
          sourceUrl: this.toText(item.sourceUrl)
        }))
      )
    }
  },

  mounted() {
    this.injectStructuredData()
    this.initRevealObserver()
  },

  updated() {
    this.initRevealObserver()
  },

  beforeUnmount() {
    if (this.revealObserver) {
      this.revealObserver.disconnect()
      this.revealObserver = null
    }
    if (this.revealFallbackTimer) {
      window.clearTimeout(this.revealFallbackTimer)
      this.revealFallbackTimer = null
    }
    this.removeStructuredData()
  },

  methods: {
    normalizeArray(value) {
      return Array.isArray(value) ? value : []
    },

    normalizeObject(value) {
      return value && typeof value === 'object' ? value : {}
    },

    toText(value) {
      return typeof value === 'string' ? value : ''
    },

    getCurrentLocale() {
      const locale = this.$i18n?.locale
      if (typeof locale === 'string') {
        return locale
      }
      if (locale && typeof locale.value === 'string') {
        return locale.value
      }
      return 'zh-tw'
    },

    initRevealObserver() {
      this.$nextTick(() => {
        if (this.revealObserver) {
          this.revealObserver.disconnect()
        }

        if (this.revealFallbackTimer) {
          window.clearTimeout(this.revealFallbackTimer)
        }

        this.revealObserver = createRevealObserver()
        const targets = this.$el?.querySelectorAll('[data-reveal]') || []

        Array.from(targets).forEach((target) => {
          target.classList.add('reveal-ready')
        })

        this.revealObserver.observe(targets)

        // Fallback: never leave content hidden if intersection timing is missed.
        this.revealFallbackTimer = window.setTimeout(() => {
          Array.from(targets).forEach((target) => {
            target.classList.add('is-visible')
          })
        }, 700)
      })
    },

    injectStructuredData() {
      this.removeStructuredData()
      const pageUrl = absoluteUrl('/ai-workflow', this.getCurrentLocale())

      const workflowSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: this.$t('aiWorkflowPage.seo.collectionName'),
        description: this.$t('aiWorkflowPage.seo.description'),
        url: pageUrl,
        image: 'https://chenpoyu.github.io/images/portfolio/og-portfolio.png',
        author: {
          '@type': 'Person',
          name: 'Poyu Chen',
          alternateName: '陳柏妤',
          url: 'https://chenpoyu.github.io/'
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: this.portfolioItems.slice(0, 6).map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.title,
            url: item.url === '/' ? absoluteUrl('/', this.getCurrentLocale()) : item.url || pageUrl
          }))
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: absoluteUrl('/', this.getCurrentLocale())
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: this.$t('aiWorkflowPage.seo.breadcrumbName'),
              item: pageUrl
            }
          ]
        },
        inLanguage: this.getCurrentLocale() === 'zh-tw' ? 'zh-TW' : 'en-US'
      }

      const structuredDataScript = document.createElement('script')
      structuredDataScript.type = 'application/ld+json'
      structuredDataScript.textContent = JSON.stringify(workflowSchema)
      structuredDataScript.id = 'ai-workflow-structured-data'
      document.head.appendChild(structuredDataScript)
      this.structuredDataScript = structuredDataScript
    },

    removeStructuredData() {
      if (this.structuredDataScript && this.structuredDataScript.parentNode) {
        this.structuredDataScript.parentNode.removeChild(this.structuredDataScript)
      }
      this.structuredDataScript = null
    },

    getSectionIcon(key) {
      const iconMap = {
        educationalWebsites: 'school',
        games: 'sports_esports',
        customWebsites: 'language'
      }
      return iconMap[key] || 'auto_awesome'
    },

    frameUrl(url) {
      if (!url) return ''
      if (url === '/') return 'chenpoyu.github.io'
      return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
    },

    openProject(url) {
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer')
      }
    },

    onImageError(key) {
      this.failedImages = { ...this.failedImages, [key]: true }
    },

    scrollToSection(id) {
      const section = document.getElementById(id)
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }
}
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

.page-head__title {
  margin: var(--space-1) 0 var(--space-2);
  font-size: clamp(32px, 5vw, 56px);
  line-height: 1.15;
  text-wrap: balance;
}

.head__subtitle {
  margin: 0 0 var(--space-2);
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 600;
  color: var(--text-primary);
}

.head__text {
  max-width: 640px;
  margin: 0;
  color: var(--text-secondary);
}

.head__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.aside__panel {
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.aside__title { margin: var(--space-1) 0; font-size: 22px; line-height: 1.35; }
.aside__body { margin: 0; color: var(--text-secondary); }

.signals {
  display: grid;
  gap: 1px;
  margin: var(--space-3) 0 0;
  padding: 0;
  list-style: none;
  overflow: hidden;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.signals__item {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: var(--space-2);
  align-items: center;
  padding: var(--space-2) var(--space-3);
  background: var(--bg-surface);
}

.signals__value {
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--brand-emerald);
  overflow-wrap: anywhere;
}

.signals__label { margin: 0; font-weight: 600; color: var(--text-primary); }
.signals__caption { margin: 0; font-size: 14px; color: var(--text-secondary); }

.section-head { margin-bottom: var(--space-6); }
.section-head .section-title { margin: var(--space-1) 0; }

.coda {
  max-width: 720px;
  margin: var(--space-4) 0 0;
  padding: var(--space-2) var(--space-3);
  background: var(--brand-emerald-soft);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius);
}

.coda p { margin: 0; }
.coda__label { font-family: var(--font-mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--brand-emerald); }
.coda__text { margin-top: 4px; color: var(--text-primary); }

.tracks {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
}

.track {
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.track__title { margin: var(--space-1) 0; font-size: 24px; }

.track__closing {
  margin-top: var(--space-4);
  padding-top: var(--space-2);
  border-top: 1px solid var(--border-subtle);
}

.track__closing p { margin: 0; }
.track__closing-label { font-family: var(--font-mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--brand-gold); }
.track__closing-text { margin-top: 4px; color: var(--text-secondary); }

.track__list {
  display: grid;
  gap: var(--space-1);
  margin: var(--space-2) 0 0;
  padding-left: var(--space-3);
  color: var(--text-secondary);
}

/* ---------- Lessons ---------- */
.lesson__fix {
  margin-top: var(--space-2);
  padding-top: var(--space-2);
  border-top: 1px solid var(--border-subtle);
}

.lesson__fix p { margin: 0; }
.lesson__fix-label { font-family: var(--font-mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--brand-emerald); }
.lesson__fix-text { margin-top: 4px; color: var(--text-secondary); }

/* ---------- Cases ---------- */
.cases {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.case {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.case__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-1);
}

.case__eyebrow { margin: 0; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.04em; color: var(--brand-gold); }

.case__status {
  padding: 2px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--brand-emerald);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius-pill);
}

.case__title { margin: var(--space-2) 0; font-size: 22px; }

.case__stats {
  display: grid;
  gap: var(--space-2);
  margin: 0 0 var(--space-3);
  padding: var(--space-2) 0;
  border-block: 1px solid var(--border-subtle);
}

.case__stat { margin: 0; }
.case__stat-value { font-family: var(--font-mono); font-size: 28px; font-weight: 700; line-height: 1.2; color: var(--brand-emerald); }
.case__stat-label { margin: 2px 0 0; font-size: 14px; color: var(--text-secondary); }

.case__list {
  display: grid;
  gap: var(--space-1);
  margin: 0;
  padding-left: var(--space-3);
  font-size: 15px;
  color: var(--text-secondary);
}

/* ---------- Adoption ---------- */
.block-label {
  margin: 0 0 var(--space-2);
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--brand-gold);
}

.types {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-2);
  margin-bottom: var(--space-6);
}

.type {
  padding: var(--space-3);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.type--highlight {
  background: var(--brand-emerald-soft);
  border-color: var(--border-accent);
}

.type__title { margin: 0 0 var(--space-1); font-size: 18px; }
.type__desc { margin: 0; color: var(--text-secondary); }

.adoption__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: var(--space-6);
  align-items: start;
}

.standards {
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.standards__list {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.standards__list li {
  display: flex;
  gap: var(--space-1);
  align-items: flex-start;
  color: var(--text-secondary);
}

.standards__list .q-icon { flex: none; margin-top: 2px; color: var(--brand-emerald); }

/* ---------- Tools ---------- */
.tools {
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.tools__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.tools__title { margin: var(--space-1) 0 0; font-size: 24px; }
.tools__date { font-family: var(--font-mono); font-size: 13px; color: var(--text-secondary); }

.tools__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
}

.tools__table th,
.tools__table td {
  padding: var(--space-1) var(--space-2);
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--border-subtle);
}

.tools__table th {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.tools__table td { color: var(--text-secondary); }
.tools__table .tools__name { font-weight: 600; color: var(--text-primary); }
.tools__note { margin: var(--space-2) 0 0; font-size: 14px; color: var(--text-secondary); }

/* ---------- Portfolio ---------- */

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
  color: var(--brand-gold);
  background: var(--bg-glass);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-pill);
  backdrop-filter: blur(12px);
}

.project__status--live {
  color: var(--brand-emerald);
  border-color: var(--border-accent);
}

.project__group { margin: var(--space-2) 0 0; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.04em; color: var(--brand-gold); }
.project__title { margin: 4px 0 var(--space-1); font-size: 20px; }
.project__desc { margin: 0; color: var(--text-secondary); }

.project__facts {
  margin: var(--space-2) 0 0;
  font-size: 14px;
}

.project__facts dt {
  margin-top: var(--space-1);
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

@media (max-width: 1023px) {
  .head__grid,
  .tracks,
  .cases,
  .adoption__grid { grid-template-columns: 1fr; gap: var(--space-4); }
  .projects { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 767px) {
  .page-head { padding-block: var(--space-6) var(--space-3); }
  .projects,
  .types { grid-template-columns: minmax(0, 1fr); }
  .track,
  .case,
  .standards,
  .tools { padding: var(--space-3); }
  .tools__table th,
  .tools__table td { padding-inline: var(--space-1); }
  .head__actions .btn-primary,
  .head__actions .btn-ghost { width: 100%; }
}
</style>
