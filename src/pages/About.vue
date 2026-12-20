<template>
  <q-page ref="pageRef" class="about-page">
    <section class="page-head">
      <div class="container intro">
        <picture>
          <source media="(max-width: 767px)" srcset="~assets/poyu-avatar.jpg" />
          <img src="~assets/poyu.jpg" alt="Poyu Chen" class="intro__avatar" />
        </picture>
        <div>
          <p class="section-eyebrow">{{ $t('aboutPage.head.eyebrow') }}</p>
          <h1 class="page-head__title">{{ $t('myname') }}</h1>
          <p class="intro__summary">{{ $t('aboutPage.head.summary') }}</p>
          <p v-for="line in intro" :key="line" class="intro__text">{{ line }}</p>
          <blockquote class="intro__quote">{{ $t('aboutPage.quote') }}</blockquote>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('aboutPage.experience.title') }}</h2>
          <p class="section-subtitle">{{ $t('aboutPage.experience.subtitle') }}</p>
        </div>
        <VerticalStepper :steps="experienceSteps" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('aboutPage.skills.title') }}</h2>
        </div>
        <div class="skills" data-reveal="up">
          <div v-for="group in skillGroups" :key="group.title" class="skills__group">
            <h3 class="skills__title">{{ group.title }}</h3>
            <ul class="skills__list">
              <li v-for="skill in group.items" :key="skill" class="skills__item">{{ skill }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="section contact">
      <div class="container contact__grid">
        <div data-reveal="up">
          <p class="section-eyebrow">{{ $t('aboutPage.contact.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('aboutPage.contact.title') }}</h2>
          <p class="section-subtitle">{{ $t('aboutPage.contact.text') }}</p>
          <a :href="`mailto:${EMAIL}`" class="btn-primary contact__email">
            <q-icon name="mail" size="20px" aria-hidden="true" />{{ $t('aboutPage.contact.emailCta') }}
          </a>
          <p class="contact__address">{{ EMAIL }}</p>
          <div class="contact__links">
            <a href="https://github.com/chenpoyu" target="_blank" rel="noopener noreferrer">{{ $t('aboutPage.contact.github') }}</a>
            <a href="https://www.cakeresume.com/s--fkE0VpVyvPEpE4luBEqmjw--/poyu.chen" target="_blank" rel="noopener noreferrer">{{ $t('aboutPage.contact.resume') }}</a>
          </div>
        </div>
        <ContactForm formspree-id="xnjbapdg" data-reveal="up" />
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import VerticalStepper from 'components/ui/VerticalStepper.vue'
import ContactForm from 'components/ContactForm.vue'
import { useReveal } from 'src/composables/useReveal'

const EMAIL = 'chenpoyu1123@gmail.com'

const { tm } = useI18n()
const pageRef = ref(null)

useReveal(pageRef)

const list = (value) => (Array.isArray(value) ? value : [])

const intro = computed(() => list(tm('aboutPage.intro')))
const skillGroups = computed(() => list(tm('aboutPage.skills.groups')))

// 「小標：內容」格式的成果，小標加粗；每段經歷最多列 3 點
const ACHIEVEMENT_HEAD = /^([^：:，,。.]{2,60}[：:])\s*(.*)$/s

const experienceSteps = computed(() =>
  list(tm('experience.timeline')).map((item) => {
    const texts = list(item.achievements).slice(0, 3)
    const parts = texts.map((text) => ACHIEVEMENT_HEAD.exec(text))
    const useHeads = parts.length > 0 && parts.every(Boolean)
    return {
      title: item.title,
      meta: item.year,
      subtitle: item.company,
      description: item.description,
      bullets: texts.map((text, i) => (useHeads ? { head: parts[i][1], body: parts[i][2] } : { head: '', body: text }))
    }
  })
)
</script>

<style lang="scss" scoped>
.page-head {
  padding-block: var(--space-12) var(--space-4);
}

.intro {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: var(--space-6);
  align-items: start;
}

.intro__avatar {
  width: 240px;
  height: 300px;
  object-fit: cover;
  object-position: 50% 12%;
  border: 1px solid var(--border-accent);
  border-radius: var(--radius);
}

.page-head__title {
  margin: var(--space-1) 0 var(--space-2);
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1.15;
}

.intro__summary {
  max-width: 720px;
  margin: 0 0 var(--space-3);
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 600;
  line-height: 1.5;
  color: var(--text-primary);
}

.intro__text { max-width: 720px; margin: 0 0 var(--space-1); color: var(--text-secondary); }

.intro__quote {
  max-width: 720px;
  margin: var(--space-3) 0 0;
  padding-left: var(--space-2);
  font-style: italic;
  color: var(--text-secondary);
  border-left: 2px solid var(--brand-gold);
}

.section-head { margin-bottom: var(--space-4); }
.section-head .section-title { margin: 0 0 var(--space-1); }

.skills {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  overflow: hidden;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.skills__group { padding: var(--space-3); background: var(--bg-surface); }
.skills__title { margin: 0 0 var(--space-2); font-size: 16px; }

.skills__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.skills__item {
  padding: 2px 12px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius-pill);
}

.contact { scroll-margin-top: 80px; }

.contact__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: var(--space-8);
  align-items: start;
}

.contact .section-title { margin: var(--space-1) 0 var(--space-2); }
.contact__email { margin-top: var(--space-3); gap: var(--space-1); }
.contact__address { margin: var(--space-1) 0 0; font-family: var(--font-mono); font-size: 14px; color: var(--text-secondary); }

.contact__links {
  display: flex;
  gap: var(--space-3);
  margin-top: var(--space-3);
}

.contact__links a { font-weight: 600; color: var(--brand-emerald); }
.contact__links a:hover { text-decoration: underline; }

@media (max-width: 1023px) {
  .skills { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .contact__grid { grid-template-columns: 1fr; gap: var(--space-4); }
}

@media (max-width: 767px) {
  .page-head { padding-block: var(--space-6) var(--space-2); }
  .intro { grid-template-columns: 1fr; gap: var(--space-3); }
  .intro__avatar { width: 96px; height: 96px; border-radius: 50%; }
  .skills { grid-template-columns: 1fr; }
  .contact__email { width: 100%; }
}
</style>
