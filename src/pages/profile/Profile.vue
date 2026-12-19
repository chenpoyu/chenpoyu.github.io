<template>
  <q-page ref="profilePageRef" class="profile-page">
    <section class="page-head">
      <div class="container">
        <p class="section-eyebrow">{{ $t('profile.cover_eyebrow') }}</p>
        <h1 class="page-head__title">{{ $t('myname') }}</h1>
        <p class="section-subtitle">{{ $t('profile.cover_summary') }}</p>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container intro" data-reveal="up">
        <img src="~assets/poyu.jpg" alt="Poyu Chen" class="intro__avatar" />
        <div class="intro__copy">
          <p class="section-eyebrow">{{ $t('profile.intro_eyebrow') }}</p>
          <p class="intro__desc">{{ $t('profile.description') }}</p>
          <blockquote class="intro__quote">
            <p>{{ $t('profile.quote') }}</p>
            <footer>{{ $t('profile.quote_from') }}</footer>
          </blockquote>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('profile.sections.stats.title') }}</h2>
          <p class="section-subtitle">{{ $t('profile.sections.stats.subtitle') }}</p>
        </div>
        <StatsMatrix :items="statItems" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('profile.sections.values.title') }}</h2>
          <p class="section-subtitle">{{ $t('profile.sections.values.subtitle') }}</p>
        </div>
        <BentoGrid :items="valueItems" :columns="2" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('profile.sections.projects.title') }}</h2>
          <p class="section-subtitle">{{ $t('profile.sections.projects.subtitle') }}</p>
        </div>
        <BentoGrid :items="projectItems" :columns="2" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('profile.sections.skills.title') }}</h2>
          <p class="section-subtitle">{{ $t('profile.sections.skills.subtitle') }}</p>
        </div>
        <TechStackMatrix :groups="techGroups" data-reveal="up" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('profile.sections.experience.title') }}</h2>
          <p class="section-subtitle">{{ $t('profile.sections.experience.subtitle') }}</p>
        </div>
        <VerticalStepper :steps="experienceSteps" data-reveal="up" />
      </div>
    </section>
  </q-page>
</template>

<script>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import StatsMatrix from 'components/ui/StatsMatrix.vue'
import BentoGrid from 'components/ui/BentoGrid.vue'
import TechStackMatrix from 'components/ui/TechStackMatrix.vue'
import VerticalStepper from 'components/ui/VerticalStepper.vue'
import { createRevealObserver } from 'src/utils/revealOnScroll'

const projects = {
  luxgen: {
    name: 'projects.luxgen.name',
    description: 'projects.luxgen.description',
    tags: 'projects.luxgen.tags',
    highlights: [
      'projects.luxgen.highlights.0',
      'projects.luxgen.highlights.1',
      'projects.luxgen.highlights.2',
      'projects.luxgen.highlights.3'
    ]
  },
  parking: {
    name: 'projects.parking.name',
    description: 'projects.parking.description',
    tags: 'projects.parking.tags',
    highlights: [
      'projects.parking.highlights.0',
      'projects.parking.highlights.1',
      'projects.parking.highlights.2',
      'projects.parking.highlights.3'
    ]
  },
  nitori: {
    name: 'projects.nitori.name',
    description: 'projects.nitori.description',
    tags: 'projects.nitori.tags',
    highlights: [
      'projects.nitori.highlights.0',
      'projects.nitori.highlights.1',
      'projects.nitori.highlights.2',
      'projects.nitori.highlights.3'
    ]
  },
  charging: {
    name: 'projects.charging.name',
    description: 'projects.charging.description',
    tags: 'projects.charging.tags',
    highlights: [
      'projects.charging.highlights.0',
      'projects.charging.highlights.1',
      'projects.charging.highlights.2',
      'projects.charging.highlights.3'
    ]
  },
  seven: {
    name: 'projects.seven.name',
    description: 'projects.seven.description',
    tags: 'projects.seven.tags',
    highlights: [
      'projects.seven.highlights.0',
      'projects.seven.highlights.1',
      'projects.seven.highlights.2',
      'projects.seven.highlights.3'
    ]
  },
  unimember: {
    name: 'projects.unimember.name',
    description: 'projects.unimember.description',
    tags: 'projects.unimember.tags',
    highlights: [
      'projects.unimember.highlights.0',
      'projects.unimember.highlights.1',
      'projects.unimember.highlights.2',
      'projects.unimember.highlights.3'
    ]
  },
  government: {
    name: 'projects.government.name',
    description: 'projects.government.description',
    tags: 'projects.government.tags',
    highlights: [
      'projects.government.highlights.0',
      'projects.government.highlights.1',
      'projects.government.highlights.2',
      'projects.government.highlights.3'
    ]
  },
  military: {
    name: 'projects.military.name',
    description: 'projects.military.description',
    tags: 'projects.military.tags',
    highlights: [
      'projects.military.highlights.0',
      'projects.military.highlights.1',
      'projects.military.highlights.2',
      'projects.military.highlights.3'
    ]
  }
}

const skillCategories = [
  {
    name: 'skills.categories.0.name',
    icon: 'architecture',
    itemKeys: [0, 1, 2, 3, 4] // UML, 需求分析, 架構設計, API設計, 資料庫設計
  },
  {
    name: 'skills.categories.1.name',
    icon: 'devices',
    itemKeys: [5, 6, 7, 8] // Vue.js, React, iOS/Swift, Flutter
  },
  {
    name: 'skills.categories.2.name',
    icon: 'dns',
    itemKeys: [9, 10, 11, 12, 13] // Java, .NET, PHP, Microservices, Message Queue
  },
  {
    name: 'skills.categories.3.name',
    icon: 'storage',
    itemKeys: [14, 15, 16] // PostgreSQL, SQL Server, Redis
  },
  {
    name: 'skills.categories.4.name',
    icon: 'cloud',
    itemKeys: [17, 18, 19, 20] // AWS, Azure, Docker, CI/CD
  }
]

const skillLevelsAndYears = [
  { level: 90, years: 8 },   // 0: UML/系統建模
  { level: 80, years: 4 },   // 1: 需求分析
  { level: 90, years: 6 },   // 2: 架構設計
  { level: 95, years: 10 },  // 3: API 設計
  { level: 95, years: 10 },  // 4: 資料庫設計
  { level: 80, years: 6 },   // 5: Vue.js
  { level: 85, years: 5 },   // 6: React
  { level: 70, years: 2 },   // 7: iOS/Swift
  { level: 65, years: 2 },   // 8: Flutter
  { level: 95, years: 13 },  // 9: Java/Spring Boot
  { level: 95, years: 6 },   // 10: .NET Core/C#
  { level: 80, years: 8 },   // 11: PHP/Laravel
  { level: 90, years: 8 },   // 12: Microservices
  { level: 85, years: 8 },   // 13: Message Queue
  { level: 95, years: 10 },  // 14: PostgreSQL
  { level: 95, years: 10 },  // 15: SQL Server
  { level: 90, years: 10 },  // 16: Redis
  { level: 90, years: 5 },   // 17: AWS
  { level: 85, years: 3 },   // 18: Azure
  { level: 90, years: 6 },   // 19: Docker
  { level: 90, years: 7 }    // 20: CI/CD
]

export default {
  name: 'ProfilePage',
  components: {
    StatsMatrix,
    BentoGrid,
    TechStackMatrix,
    VerticalStepper
  },
  setup() {
    const { tm, t } = useI18n()
    const profilePageRef = ref(null)
    let revealObserver = null

    onMounted(async () => {
      await nextTick()
      revealObserver = createRevealObserver()
      const root = profilePageRef.value?.$el || profilePageRef.value
      revealObserver.observe(root?.querySelectorAll('[data-reveal]'))
    })

    onBeforeUnmount(() => {
      revealObserver?.disconnect()
    })

    const statItems = computed(() => [
      { value: 13, suffix: '+', label: t('stats.years') },
      { value: 100, suffix: '+', label: t('stats.projects') },
      { value: 40, suffix: '+', label: t('stats.team') },
      { value: 20, suffix: '+', label: t('stats.technologies') }
    ])

    const valueItems = computed(() =>
      [
        ['rocket_launch', 'architecture'],
        ['verified', 'problem_solving'],
        ['bolt', 'team_leadership'],
        ['trending_up', 'continuous_learning']
      ].map(([icon, key]) => ({
        icon,
        title: t(`profile.pillars.${key}.title`),
        description: t(`profile.pillars.${key}.description`)
      }))
    )

    const projectItems = computed(() =>
      Object.values(projects).map((project) => ({
        icon: 'bookmark',
        title: t(project.name),
        description: t(project.description),
        bullets: project.highlights.map((h) => t(h)),
        meta: [t(project.tags)]
      }))
    )

    // level >= 85 視為核心主力 (core)，其餘為實戰擴展 (production)
    const techGroups = computed(() => {
      return skillCategories.map((category) => ({
        title: t(category.name),
        items: category.itemKeys.map((key) => ({
          name: t(`skills.items.${key}.name`),
          tier: skillLevelsAndYears[key].level >= 85 ? 'core' : 'production',
          note: `${t(`skills.items.${key}.name`)} · ${skillLevelsAndYears[key].years} ${t('tech.years_exp')}`
        }))
      }))
    })

    const ACHIEVEMENT_HEAD = /^([^：:，,。.]{2,60}[：:])\s*(.*)$/s
    const splitAchievement = (text) => {
      const m = ACHIEVEMENT_HEAD.exec(text)
      return m ? { head: m[1], body: m[2] } : null
    }

    // 由 i18n 資料動態產生，新增經歷時不需再改程式
    const experience = computed(() => {
      const list = tm('experience.timeline') || []
      return list.map((item, idx) => {
        const texts = (item.achievements || []).map((_, aidx) => t(`experience.timeline.${idx}.achievements.${aidx}`))
        const parts = texts.map(splitAchievement)
        // 同一筆經歷只有「每一條」都有小標時才加粗，避免舊經歷中偶有冒號的句子被單獨加粗
        const useHeads = parts.length > 0 && parts.every(Boolean)
        return {
          title: `experience.timeline.${idx}.title`,
          year: `experience.timeline.${idx}.year`,
          company: `experience.timeline.${idx}.company`,
          description: `experience.timeline.${idx}.description`,
          achievements: texts.map((text, i) => (useHeads ? parts[i] : { head: '', body: text }))
        }
      })
    })

    const experienceSteps = computed(() =>
      experience.value.map((exp) => ({
        title: t(exp.title),
        meta: t(exp.year),
        subtitle: t(exp.company),
        description: t(exp.description),
        bullets: exp.achievements
      }))
    )

    return {
      profilePageRef,
      statItems,
      valueItems,
      projectItems,
      techGroups,
      experienceSteps
    }
  }
}
</script>

<style lang="scss" scoped>
.page-head {
  padding-block: var(--space-12) var(--space-6);
  background: var(--glow-hero);
}

.page-head__title {
  margin: var(--space-1) 0 var(--space-2);
  font-size: clamp(36px, 6vw, 64px);
  line-height: 1.1;
}

.section--tight {
  padding-block: var(--space-6);
}

.section-head {
  margin-bottom: var(--space-6);
}

.section-head .section-title {
  margin: 0 0 var(--space-1);
}

.intro {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: var(--space-6);
  align-items: center;
}

.intro__avatar {
  display: block;
  width: 200px;
  height: 200px;
  object-fit: cover;
  border: 1px solid var(--border-accent);
  border-radius: 50%;
}

.intro__desc {
  max-width: 720px;
  margin: var(--space-1) 0 var(--space-3);
  color: var(--text-secondary);
}

.intro__quote {
  max-width: 720px;
  margin: 0;
  padding-left: var(--space-3);
  border-left: 2px solid var(--brand-gold);
}

.intro__quote p {
  margin: 0;
  font-size: 18px;
  color: var(--text-primary);
}

.intro__quote footer {
  margin-top: var(--space-1);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-tertiary);
}

@media (max-width: 767px) {
  .page-head { padding-block: var(--space-6) var(--space-3); }
  .section--tight { padding-block: var(--space-4); }

  .intro {
    grid-template-columns: 1fr;
    gap: var(--space-3);
    justify-items: start;
  }

  .intro__avatar { width: 120px; height: 120px; }
}
</style>
