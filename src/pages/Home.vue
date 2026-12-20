<template>
  <q-page ref="homePageRef" class="home-page">
    <section class="hero">
      <div class="container hero__grid">
        <div class="hero__head">
          <p class="section-eyebrow">{{ $t('hero.eyebrow') }}</p>
          <h1 class="hero__title">
            <span class="hero__title-zh">{{ $t('hero.titleZh') }}</span>
            <span class="hero__title-en">{{ $t('hero.titleEn') }}</span>
          </h1>
        </div>

        <div class="hero__portrait">
          <img src="~/assets/poyu.jpg" alt="Poyu Chen" class="hero__img" />
          <div class="hero__glass">
            <div class="hero__glass-item" aria-hidden="true">
              <span class="hero__glass-value">13+</span>
              <span class="hero__glass-label">{{ $t('stats.years') }}</span>
            </div>
            <div class="hero__glass-item" aria-hidden="true">
              <span class="hero__glass-value">40+</span>
              <span class="hero__glass-label">{{ $t('stats.team') }}</span>
            </div>
          </div>
        </div>

        <div class="hero__body">
          <h2 class="hero__subtitle">{{ $t('hero.subtitle') }}</h2>
          <p class="hero__text">{{ $t('hero.description') }}</p>
          <p class="hero__note">{{ $t('hero.note') }}</p>
        </div>

        <div class="hero__stats">
          <StatsMatrix :items="statItems" />
        </div>

        <div class="hero__actions">
          <button type="button" class="btn-primary" @click="scrollToContact">{{ $t('hero.cta_primary') }}</button>
          <router-link :to="$lp('/profile')" class="btn-ghost">{{ $t('hero.cta_secondary') }}</router-link>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container editorial">
        <div class="editorial__intro" data-reveal="up">
          <p class="section-eyebrow">{{ $t('curation.badge') }}</p>
          <h2 class="section-title">{{ $t('curation.title') }}</h2>
          <p class="section-subtitle">{{ $t('curation.subtitle') }}</p>
          <p class="editorial__note">{{ $t('curation.note') }}</p>
        </div>
        <BentoGrid :items="curationItems" :columns="1" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('domains.badge') }}</p>
          <h2 class="section-title">
            <span v-for="line in getTitleLines('domainsTitle', 'domains.title')" :key="line" class="title-line">{{ line }}</span>
          </h2>
          <p class="section-subtitle">{{ $t('domains.subtitle') }}</p>
        </div>
        <BentoGrid :items="domainItems" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('services.badge') }}</p>
          <h2 class="section-title">
            <span v-for="line in getTitleLines('servicesTitle', 'services.title')" :key="line" class="title-line">{{ line }}</span>
          </h2>
          <p class="section-subtitle">{{ $t('services.subtitle') }}</p>
        </div>
        <BentoGrid :items="serviceItems" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('pathways.badge') }}</p>
          <h2 class="section-title">
            <span v-for="line in getTitleLines('pathwaysTitle', 'pathways.title')" :key="line" class="title-line">{{ line }}</span>
          </h2>
          <p class="section-subtitle">{{ $t('pathways.subtitle') }}</p>
        </div>
        <BentoGrid :items="pathwayItems" data-reveal="up">
          <template #cell="{ item }">
            <router-link :to="$lp(item.to)" class="pathway-link">{{ item.button }} <span aria-hidden="true">→</span></router-link>
          </template>
        </BentoGrid>
      </div>
    </section>

    <section id="contact" class="section contact">
      <div class="container contact__grid">
        <div class="contact__copy" data-reveal="up">
          <p class="section-eyebrow">{{ $t('contact.title') }}</p>
          <h2 class="section-title">{{ $t('contact.subtitle') }}</h2>
          <p class="section-subtitle">{{ $t('contact_form.subtitle') }}</p>
          <div class="contact__actions">
            <button type="button" class="btn-primary" @click="sendEmail">
              <q-icon name="email" size="20px" />{{ $t('contact.email') }}
            </button>
            <button type="button" class="btn-ghost" @click="openGitHub">
              <q-icon name="fab fa-github" size="20px" />{{ $t('contact.github') }}
            </button>
          </div>
        </div>
        <div class="contact__form" data-reveal="up">
          <ContactForm formspree-id="xnjbapdg" />
        </div>
      </div>
    </section>
  </q-page>
</template>

<script>
import { computed, defineComponent, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { personSchema, professionalServiceSchema, websiteSchema } from 'src/utils/structuredData'
import ContactForm from 'components/ContactForm.vue'
import StatsMatrix from 'components/ui/StatsMatrix.vue'
import BentoGrid from 'components/ui/BentoGrid.vue'
import { createRevealObserver } from 'src/utils/revealOnScroll'

export default defineComponent({
  name: 'HomePage',
  components: {
    ContactForm,
    StatsMatrix,
    BentoGrid
  },

  setup() {
    const { locale, t } = useI18n()
    const structuredDataScripts = []
    const homePageRef = ref(null)
    let revealObserver = null

    const titleLineMap = {
      'zh-tw': {
        domainsTitle: ['我最能發揮價值的', '三種場景'],
        servicesTitle: ['我提供的合作方式'],
        pathwaysTitle: ['從三個角度快速判斷，', '我能如何幫上忙']
      },
      'en-us': {
        domainsTitle: ['Three environments where', 'I create the most leverage'],
        servicesTitle: ['How I usually engage'],
        pathwaysTitle: ['Three quick ways to understand', 'how I can help']
      }
    }

    const currentTitleLines = computed(() => titleLineMap[locale.value] || titleLineMap['en-us'])

    const getTitleLines = (key, fallbackKey) => {
      const lines = currentTitleLines.value[key]
      return Array.isArray(lines) && lines.length ? lines : [t(fallbackKey)]
    }

    onMounted(async () => {
      ;[personSchema, professionalServiceSchema, websiteSchema].forEach((schema, index) => {
        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.id = `home-structured-data-${index}`
        script.text = JSON.stringify(schema)
        document.head.appendChild(script)
        structuredDataScripts.push(script)
      })

      await nextTick()
      revealObserver = createRevealObserver()
      const root = homePageRef.value?.$el || homePageRef.value
      revealObserver.observe(root?.querySelectorAll('[data-reveal]'))
    })

    onBeforeUnmount(() => {
      revealObserver?.disconnect()
      structuredDataScripts.forEach((script) => {
        if (script.parentNode) {
          script.parentNode.removeChild(script)
        }
      })
    })

    const statItems = computed(() => [
      { value: 13, suffix: '+', label: t('stats.years') },
      { value: 100, suffix: '+', label: t('stats.projects') },
      { value: 40, suffix: '+', label: t('stats.team') },
      { value: 20, suffix: '+', label: t('stats.technologies') }
    ])

    const curationItems = computed(() => [
      { icon: 'diamond', title: t('curation.items.positioning.title'), description: t('curation.items.positioning.description') },
      { icon: 'account_tree', title: t('curation.items.systems.title'), description: t('curation.items.systems.description') },
      { icon: 'workspace_premium', title: t('curation.items.leadership.title'), description: t('curation.items.leadership.description') }
    ])

    const domainItems = computed(() => [
      { icon: 'sensors', title: t('domains.items.iot.title'), description: t('domains.items.iot.description') },
      { icon: 'shopping_bag', title: t('domains.items.commerce.title'), description: t('domains.items.commerce.description') },
      { icon: 'manage_accounts', title: t('domains.items.integration.title'), description: t('domains.items.integration.description') }
    ])

    const serviceItems = computed(() =>
      [
        ['architecture', 'architecture'],
        ['code', 'consulting'],
        ['groups_3', 'team_building']
      ].map(([icon, key]) => ({
        icon,
        title: t(`services.items.${key}.title`),
        description: t(`services.items.${key}.description`),
        bullets: [0, 1, 2, 3].map((i) => t(`services.items.${key}.features.${i}`))
      }))
    )

    const pathwayItems = computed(() =>
      [
        ['person_outline', 'about', '/profile'],
        ['work_outline', 'services', '/work'],
        ['auto_awesome', 'workflow', '/ai-workflow']
      ].map(([icon, key, to]) => ({
        icon,
        to,
        title: t(`pathways.items.${key}.title`),
        description: t(`pathways.items.${key}.description`),
        meta: [t(`pathways.items.${key}.tag`)],
        button: t(`pathways.items.${key}.button`)
      }))
    )

    const scrollToContact = () => {
      const element = document.getElementById('contact')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }

    const sendEmail = () => {
      window.location.href = 'mailto:chenpoyu1123@gmail.com'
    }

    const openGitHub = () => {
      window.open('https://github.com/chenpoyu', '_blank', 'noopener,noreferrer')
    }

    return {
      getTitleLines,
      homePageRef,
      statItems,
      curationItems,
      domainItems,
      serviceItems,
      pathwayItems,
      scrollToContact,
      sendEmail,
      openGitHub
    }
  }
})
</script>
<style lang="scss" scoped>
.home-page {
  position: relative;
}

/* ---------- Hero ---------- */
.hero {
  position: relative;
  padding-block: var(--space-12) var(--space-8);
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--glow-hero);
  -webkit-mask-image: linear-gradient(to bottom, #000 60%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 60%, transparent 100%);
  pointer-events: none;
}

.hero__grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  grid-template-areas:
    'head portrait'
    'body portrait'
    'actions portrait'
    'stats stats';
  column-gap: var(--space-8);
  row-gap: var(--space-3);
  align-items: start;
}

.hero__head { grid-area: head; }
.hero__body { grid-area: body; }
.hero__actions { grid-area: actions; }
.hero__stats { grid-area: stats; margin-top: var(--space-6); }

.hero__title {
  margin: var(--space-2) 0 0;
  font-size: clamp(40px, 6vw, 72px);
  line-height: 1.1;
}

.hero__title-zh,
.hero__title-en {
  display: block;
  white-space: nowrap;
}

.hero__title-en {
  width: fit-content;
  background: var(--gradient-prosperity);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero__subtitle {
  margin: 0 0 var(--space-2);
  font-size: clamp(20px, 2.4vw, 28px);
  line-height: 1.4;
  color: var(--text-primary);
}

.hero__text,
.hero__note {
  max-width: 560px;
  margin: 0 0 var(--space-2);
  color: var(--text-secondary);
}

.hero__note { color: var(--text-secondary); }

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-1);
}

.hero__portrait {
  position: relative;
  grid-area: portrait;
  align-self: stretch;
  min-height: 480px;
}

.hero__img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 480px;
  max-height: 560px;
  object-fit: cover;
  object-position: center top;
  border-radius: var(--radius);
  -webkit-mask-image: radial-gradient(ellipse 80% 75% at 50% 42%, #000 55%, transparent 100%);
  mask-image: radial-gradient(ellipse 80% 75% at 50% 42%, #000 55%, transparent 100%);
}

.hero__glass {
  position: absolute;
  right: var(--space-2);
  bottom: var(--space-3);
  display: flex;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.hero__glass-item {
  display: flex;
  flex-direction: column;
}

.hero__glass-value {
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 700;
  line-height: 1.1;
  color: var(--brand-emerald);
}

.hero__glass-label {
  font-size: 12px;
  color: var(--text-secondary);
}

/* ---------- Sections ---------- */
.section-head {
  margin-bottom: var(--space-6);
}

.section-head .section-title,
.editorial__intro .section-title {
  margin: var(--space-1) 0 var(--space-2);
}

.title-line {
  display: block;
}

.editorial {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: var(--space-8);
  align-items: start;
}

.editorial__note {
  margin-top: var(--space-3);
  max-width: 520px;
  color: var(--text-secondary);
}

.pathway-link {
  display: inline-block;
  margin-top: var(--space-2);
  font-weight: 600;
  color: var(--brand-emerald);
}

.pathway-link:hover { text-decoration: underline; }

.contact__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: var(--space-8);
  align-items: start;
}

.contact__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.contact .section-title { margin: var(--space-1) 0 var(--space-2); }

/* ---------- Tablet ---------- */
@media (max-width: 1023px) {
  .hero__grid {
    grid-template-columns: minmax(0, 1fr) 280px;
    grid-template-areas:
      'head portrait'
      'body portrait'
      'actions actions'
      'stats stats';
    column-gap: var(--space-4);
  }

  .hero__portrait { min-height: 0; }
  .hero__img { min-height: 0; height: 360px; }
  .hero__glass { right: var(--space-1); bottom: var(--space-1); gap: var(--space-2); padding: var(--space-1) var(--space-2); }
  .editorial,
  .contact__grid { grid-template-columns: 1fr; gap: var(--space-4); }
}

/* ---------- Mobile ---------- */
@media (max-width: 767px) {
  .hero { padding-block: var(--space-4) var(--space-4); }

  .hero__grid {
    grid-template-columns: minmax(0, 1fr) 88px;
    grid-template-areas:
      'head portrait'
      'body body'
      'stats stats'
      'actions actions';
    column-gap: var(--space-2);
    row-gap: var(--space-2);
    align-items: center;
  }

  .hero__title { font-size: clamp(32px, 9vw, 40px); margin-top: var(--space-1); }

  .hero__portrait {
    width: 88px;
    height: 88px;
    min-height: 0;
    align-self: center;
  }

  .hero__img {
    width: 88px;
    height: 88px;
    min-height: 0;
    max-height: none;
    border-radius: 50%;
    border: 1px solid var(--border-accent);
    -webkit-mask-image: none;
    mask-image: none;
  }

  .hero__glass { display: none; }
  .hero__stats { margin-top: 0; }
  .hero__actions { flex-direction: column; margin-top: 0; }
  .hero__actions .btn-primary,
  .hero__actions .btn-ghost { width: 100%; }
}
</style>
