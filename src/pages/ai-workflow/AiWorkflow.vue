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
          <blockquote class="manifesto">
            <p class="manifesto__label">{{ $t('aiWorkflowPage.hero.signatureLabel') }}</p>
            <p class="manifesto__text">{{ $t('aiWorkflowPage.hero.signatureText') }}</p>
          </blockquote>
        </div>

        <aside class="aside">
          <div class="aside__panel">
            <p class="section-eyebrow">{{ $t('aiWorkflowPage.hero.panelLabel') }}</p>
            <h2 class="aside__title">{{ $t('aiWorkflowPage.hero.panelTitle') }}</h2>
            <p class="aside__body">{{ $t('aiWorkflowPage.hero.panelBody') }}</p>
          </div>
          <ul class="signals">
            <li v-for="(item, index) in highlights" :key="index" class="signals__item">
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
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.story.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.story.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.story.subtitle') }}</p>
          <blockquote class="quote">
            <p>{{ $t('aiWorkflowPage.story.quote') }}</p>
          </blockquote>
        </div>
        <BentoGrid :items="storyCells" :columns="storyCells.length % 3 === 0 ? 3 : 2" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.practice.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.practice.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.practice.subtitle') }}</p>
        </div>

        <div class="tracks">
          <article v-for="track in practiceTracks" :key="track.title" class="track" data-reveal="up">
            <p class="section-eyebrow">{{ track.eyebrow }}</p>
            <h3 class="track__title">{{ track.title }}</h3>
            <p class="track__subtitle">{{ track.subtitle }}</p>
            <VerticalStepper
              :steps="track.phases.map((ph) => ({ title: ph.name, subtitle: ph.model, description: ph.detail }))"
            />
            <div class="track__closing">
              <p class="track__closing-label">{{ $t('aiWorkflowPage.practice.closingLabel') }}</p>
              <p class="track__closing-text">{{ track.closing }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="workflow" class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.workflow.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.workflow.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.workflow.subtitle') }}</p>
        </div>
        <div class="coda" data-reveal="up">
          <p class="coda__label">{{ $t('aiWorkflowPage.workflow.codaLabel') }}</p>
          <p class="coda__text">{{ $t('aiWorkflowPage.workflow.codaText') }}</p>
        </div>
        <NodePipeline :nodes="pipelineNodes" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.principles.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.principles.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.principles.subtitle') }}</p>
          <div class="coda">
            <p class="coda__label">{{ $t('aiWorkflowPage.principles.featureLabel') }}</p>
            <p class="coda__text">{{ $t('aiWorkflowPage.principles.featureText') }}</p>
          </div>
        </div>
        <BentoGrid :items="principleCells" :columns="principleCells.length % 3 === 0 ? 3 : 2" data-reveal="up" />
      </div>
    </section>

    <section id="portfolio" class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('aiWorkflowPage.portfolio.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aiWorkflowPage.portfolio.title') }}</h2>
          <p class="section-subtitle">{{ $t('aiWorkflowPage.portfolio.subtitle') }}</p>
        </div>

        <section v-for="section in portfolioSections" :key="section.key" class="group">
          <div class="group__head">
            <h3 class="group__title">{{ section.title }}</h3>
            <p class="group__subtitle">{{ section.subtitle }}</p>
          </div>

          <div class="projects">
            <article v-for="(item, index) in section.items" :key="`${section.key}-${index}`" class="project">
              <BrowserFrame :url="item.url ? item.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''">
                <img
                  v-if="item.image && !failedImages[`${section.key}-${index}`]"
                  :src="item.image"
                  :alt="item.title"
                  loading="lazy"
                  @error="onImageError(`${section.key}-${index}`)"
                />
                <div v-else class="project__placeholder">
                  <q-icon :name="getSectionIcon(section.key)" size="48px" />
                </div>
                <span class="project__status" :class="`project__status--${item.status}`">{{ $t(`aiWorkflowPage.status.${item.status}`) }}</span>
              </BrowserFrame>

              <h4 class="project__title">{{ item.title }}</h4>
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
                <template v-if="item.status === 'live' && item.url">
                  <button type="button" class="btn-ghost project__btn" @click="openProject(item.url)">
                    <q-icon name="open_in_new" size="18px" />{{ $t('aiWorkflowPage.cta.visit') }}
                  </button>
                  <button v-if="item.sourceUrl" type="button" class="btn-ghost project__btn" @click="openProject(item.sourceUrl)">
                    <q-icon name="code" size="18px" />{{ $t('aiWorkflowPage.cta.source') }}
                  </button>
                </template>
                <button v-else type="button" class="btn-ghost project__btn" disabled>
                  <q-icon name="schedule" size="18px" />{{ $t('aiWorkflowPage.cta.comingSoon') }}
                </button>
              </div>
            </article>
          </div>
        </section>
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
    highlights() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.highlights')).map((item) => ({
        value: this.toText(item.value),
        label: this.toText(item.label),
        caption: this.toText(item.caption)
      }))
    },

    storyChapters() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.story.chapters')).map((chapter) => ({
        title: this.toText(chapter.title),
        description: this.toText(chapter.description),
        bullets: this.normalizeArray(chapter.bullets).map((bullet) => String(bullet))
      }))
    },

    workflowSteps() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.workflow.steps')).map((step) => ({
        title: this.toText(step.title),
        summary: this.toText(step.summary),
        tools: this.toText(step.tools),
        outcome: this.toText(step.outcome)
      }))
    },

    practiceTracks() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.practice.tracks')).map((track) => ({
        eyebrow: this.toText(track.eyebrow),
        title: this.toText(track.title),
        subtitle: this.toText(track.subtitle),
        closing: this.toText(track.closing),
        phases: this.normalizeArray(track.phases).map((phase) => ({
          name: this.toText(phase.name),
          model: this.toText(phase.model),
          detail: this.toText(phase.detail)
        }))
      }))
    },

    principles() {
      return this.normalizeArray(this.$tm('aiWorkflowPage.principles.items')).map((principle) => ({
        title: this.toText(principle.title),
        description: this.toText(principle.description)
      }))
    },

    portfolioSections() {
      return Object.entries(this.normalizeObject(this.$tm('aiWorkflowPage.portfolio.groups')))
        .map(([key, group]) => ({
          key,
          title: this.toText(group.title),
          subtitle: this.toText(group.subtitle),
          items: this.normalizeArray(group.items).map((item) => ({
            title: this.toText(item.title),
            description: this.toText(item.description),
            aiRole: this.toText(item.aiRole),
            impact: this.toText(item.impact),
            tags: this.normalizeArray(item.tags).map((tag) => String(tag)),
            image: this.toText(item.image),
            url: this.toText(item.url),
            status: this.toText(item.status) || 'wip',
            sourceUrl: this.toText(item.sourceUrl)
          }))
        }))
    },

    portfolioItems() {
      return this.portfolioSections.flatMap((section) => section.items)
    },

    storyCells() {
      return this.storyChapters.map((c) => ({ title: c.title, description: c.description, bullets: c.bullets }))
    },

    pipelineNodes() {
      return this.workflowSteps.map((step) => ({
        title: step.title,
        summary: step.summary,
        meta: [
          { label: this.$t('aiWorkflowPage.labels.tools'), value: step.tools },
          { label: this.$t('aiWorkflowPage.labels.outcome'), value: step.outcome }
        ]
      }))
    },

    principleCells() {
      return this.principles.map((p) => ({ title: p.title, description: p.description }))
    },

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

      const workflowSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: this.$t('aiWorkflowPage.seo.collectionName'),
        description: this.$t('aiWorkflowPage.seo.description'),
        url: 'https://chenpoyu.github.io/#/ai-workflow',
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
            url: item.url || 'https://chenpoyu.github.io/#/ai-workflow'
          }))
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://chenpoyu.github.io/'
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: this.$t('aiWorkflowPage.seo.breadcrumbName'),
              item: 'https://chenpoyu.github.io/#/ai-workflow'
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

    getStatusColor(status) {
      const colorMap = {
        live: 'positive',
        coming: 'warning',
        wip: 'info'
      }
      return colorMap[status] || 'grey'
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
  background: var(--glow-hero);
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

.manifesto {
  max-width: 640px;
  margin: var(--space-4) 0 0;
  padding-left: var(--space-3);
  border-left: 2px solid var(--brand-gold);
}

.manifesto p { margin: 0; }
.manifesto__label { font-family: var(--font-mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-tertiary); }
.manifesto__text { margin-top: 4px; color: var(--text-primary); }

.aside__panel {
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.aside__title { margin: var(--space-1) 0; font-size: 22px; }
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

.quote {
  max-width: 720px;
  margin: var(--space-3) 0 0;
  padding-left: var(--space-3);
  border-left: 2px solid var(--brand-emerald);
}

.quote p { margin: 0; font-size: 18px; color: var(--text-primary); }

.coda {
  max-width: 720px;
  margin: var(--space-3) 0;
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
.track__subtitle { margin: 0 0 var(--space-4); color: var(--text-secondary); }

.track__closing {
  margin-top: var(--space-4);
  padding-top: var(--space-2);
  border-top: 1px solid var(--border-subtle);
}

.track__closing p { margin: 0; }
.track__closing-label { font-family: var(--font-mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--brand-gold); }
.track__closing-text { margin-top: 4px; color: var(--text-secondary); }

/* ---------- Portfolio ---------- */
.group { margin-bottom: var(--space-8); }
.group:last-child { margin-bottom: 0; }
.group__head { margin-bottom: var(--space-3); }
.group__title { margin: 0; font-size: 24px; }
.group__subtitle { margin: 4px 0 0; color: var(--text-secondary); }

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

.project__title { margin: var(--space-2) 0 var(--space-1); font-size: 20px; }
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
.project__btn[disabled] { opacity: 0.5; cursor: not-allowed; }

@media (max-width: 1023px) {
  .head__grid,
  .tracks { grid-template-columns: 1fr; gap: var(--space-4); }
  .projects { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 767px) {
  .page-head { padding-block: var(--space-6) var(--space-3); }
  .projects { grid-template-columns: minmax(0, 1fr); }
  .track { padding: var(--space-3); }
  .head__actions .btn-primary,
  .head__actions .btn-ghost { width: 100%; }
}
</style>
