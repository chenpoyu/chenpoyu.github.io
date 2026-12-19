<template>
  <q-page ref="servicesPageRef" class="services-page">
    <section class="page-head">
      <div class="container">
        <p class="section-eyebrow">{{ $t('servicesPage.hero.eyebrow') }}</p>
        <h1 class="page-head__title">{{ $t('servicesPage.hero.title') }}</h1>
        <p class="section-subtitle">{{ $t('servicesPage.hero.subtitle') }}</p>
        <p class="page-head__note">{{ $t('servicesPage.hero.note') }}</p>

        <div class="page-head__pills" role="group" :aria-label="$t('servicesPage.hero.eyebrow')">
          <button
            v-for="(service, index) in services"
            :key="service.title"
            type="button"
            class="pill pill--btn"
            :class="{ 'is-active': activeServiceIndex === index }"
            :aria-current="activeServiceIndex === index ? 'true' : 'false'"
            @click="jumpToService(index)"
          >{{ service.title }}</button>
        </div>

        <div class="page-head__actions">
          <button type="button" class="btn-primary" @click="scrollToSection('process')">{{ $t('servicesPage.process.title') }}</button>
          <button type="button" class="btn-ghost" @click="scrollToSection('contact')">{{ $t('servicesPage.cta.email_button') }}</button>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <BentoGrid :items="overviewItems" data-reveal="up">
          <template #cell="{ index }">
            <button type="button" class="cell-link" :aria-label="services[index].title" @click="jumpToService(index)">→</button>
          </template>
        </BentoGrid>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('servicesPage.positioning.title') }}</h2>
          <p class="section-subtitle">{{ $t('servicesPage.positioning.subtitle') }}</p>
        </div>
        <BentoGrid :items="positioningCells" data-reveal="up" />
      </div>
    </section>

    <section
      v-for="(service, index) in services"
      :id="`service-${index}`"
      :key="service.title"
      class="section service"
    >
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ String(index + 1).padStart(2, '0') }} /</p>
          <h2 class="section-title">{{ service.title }}</h2>
          <p class="section-subtitle">{{ service.description }}</p>
        </div>

        <h3 class="service__label">{{ service.offeringsTitle }}</h3>
        <BentoGrid :items="offeringItems(service)" :columns="service.offerings.length === 4 ? 2 : 3" data-reveal="up" />

        <div class="service__cols">
          <div>
            <h3 class="service__label">{{ service.benefitsTitle }}</h3>
            <ul class="service__benefits">
              <li v-for="benefit in service.benefits" :key="benefit">
                <q-icon name="check_circle" size="18px" class="service__check" />
                <span>{{ benefit }}</span>
              </li>
            </ul>
          </div>
          <div v-if="service.cases && service.cases.length">
            <h3 class="service__label">{{ service.casesTitle }}</h3>
            <div class="service__cases">
              <span v-for="caseItem in service.cases" :key="caseItem" class="service__case">{{ caseItem }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="process" class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <h2 class="section-title">{{ $t('servicesPage.process.title') }}</h2>
        </div>
        <VerticalStepper :steps="stepperSteps" data-reveal="up" />
      </div>
    </section>

    <section id="contact" class="section">
      <div class="container">
        <AdvisoryBookingCard data-reveal="up" class="cta__booking" />
      </div>
      <div class="container cta">
        <div class="cta__copy" data-reveal="up">
          <h2 class="section-title">{{ $t('servicesPage.cta.title') }}</h2>
          <p class="section-subtitle">{{ $t('servicesPage.cta.description') }}</p>
          <div class="cta__actions">
            <p class="cta__or">{{ $t('servicesPage.cta.or') }}</p>
            <button type="button" class="btn-ghost" @click="contactMe">
              <q-icon name="email" size="20px" />{{ $t('servicesPage.cta.email_button') }}
            </button>
          </div>
        </div>
        <div data-reveal="up">
          <ContactForm formspree-id="xnjbapdg" />
        </div>
      </div>
    </section>
  </q-page>
</template>

<script>
// @ts-nocheck
import { computed, defineComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import ContactForm from 'components/ContactForm.vue'
import BentoGrid from 'components/ui/BentoGrid.vue'
import VerticalStepper from 'components/ui/VerticalStepper.vue'
import AdvisoryBookingCard from 'components/ui/AdvisoryBookingCard.vue'
import { createRevealObserver } from 'src/utils/revealOnScroll'

export default defineComponent({
  name: 'ServicesPage',
  components: {
    ContactForm,
    BentoGrid,
    VerticalStepper,
    AdvisoryBookingCard
  },
  setup() {
    const { tm, locale } = useI18n()
    const servicesPageRef = ref(null)
    const activeServiceIndex = ref(0)
    let revealObserver = null
    let serviceSectionObserver = null

    const resetRevealObserver = () => {
      revealObserver?.disconnect()
      revealObserver = createRevealObserver()
      const root = servicesPageRef.value?.$el || servicesPageRef.value
      revealObserver.observe(root?.querySelectorAll('[data-reveal]'))
    }

    const resetServiceSectionObserver = () => {
      serviceSectionObserver?.disconnect()

      const serviceSections = Array.from(document.querySelectorAll('[id^="service-"]'))
      serviceSectionObserver = new IntersectionObserver(
        (entries) => {
          const visibleEntry = entries
            .filter((entry) => entry.isIntersecting)
            .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

          if (!visibleEntry) {
            return
          }

          const index = Number(String(visibleEntry.target.id).replace('service-', ''))
          if (!Number.isNaN(index)) {
            activeServiceIndex.value = index
          }
        },
        {
          threshold: [0.3, 0.45, 0.6],
          rootMargin: '-18% 0px -42% 0px'
        }
      )

      serviceSections.forEach((section) => serviceSectionObserver?.observe(section))
    }

    const services = computed(() => {
      /** @type {any[]} */
      const items = tm('servicesPage.items')

      return items.map((service) => ({
        title: service?.title || '',
        description: service?.description || '',
        icon: service?.icon || 'widgets',
        offeringsTitle: service?.offeringsTitle || '',
        benefitsTitle: service?.benefitsTitle || '',
        casesTitle: service?.casesTitle || '',
        offerings: (service?.offerings || []).map((offering) => ({
          name: offering?.name || '',
          icon: offering?.icon || 'widgets',
          description: offering?.description || ''
        })),
        benefits: [...(service?.benefits || [])],
        cases: [...(service?.cases || [])]
      }))
    })

    const processSteps = computed(() => {
      /** @type {any[]} */
      const steps = tm('servicesPage.process.steps')

      return steps.map((step) => ({
        title: step?.title || '',
        description: step?.description || ''
      }))
    })

    const positioningItems = computed(() => {
      /** @type {any[]} */
      const items = tm('servicesPage.positioning.items')

      return items.map((item) => ({
        title: item?.title || '',
        description: item?.description || ''
      }))
    })

    const overviewItems = computed(() =>
      services.value.map((service) => ({
        icon: service.icon,
        title: service.title,
        description: service.description
      }))
    )

    const positioningCells = computed(() =>
      positioningItems.value.map((item) => ({ title: item.title, description: item.description }))
    )

    const stepperSteps = computed(() =>
      processSteps.value.map((step) => ({ title: step.title, description: step.description }))
    )

    const offeringItems = (service) =>
      (Array.isArray(service.offerings) ? service.offerings : []).map((o) => ({
        icon: o.icon,
        title: o.name,
        description: o.description
      }))

    const scrollToSection = (id) => {
      const section = document.getElementById(id)
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    const jumpToService = (index) => {
      activeServiceIndex.value = index
      scrollToSection(`service-${index}`)
    }

    const contactMe = () => {
      window.location.href = 'mailto:chenpoyu1123@gmail.com?subject=技術服務諮詢&body=您好，我想了解更多關於技術服務的內容...'
    }

    onMounted(async () => {
      await nextTick()
      resetRevealObserver()
      resetServiceSectionObserver()
    })

    watch(locale, async () => {
      await nextTick()
      resetRevealObserver()
      resetServiceSectionObserver()
    })

    onBeforeUnmount(() => {
      revealObserver?.disconnect()
      serviceSectionObserver?.disconnect()
    })

    return {
      servicesPageRef,
      activeServiceIndex,
      services,
      overviewItems,
      positioningCells,
      stepperSteps,
      offeringItems,
      scrollToSection,
      jumpToService,
      contactMe
    }
  }
})
</script>
<style lang="scss" scoped>
.page-head {
  padding-block: var(--space-12) var(--space-6);
  background: var(--glow-hero);
}

.page-head__title {
  margin: var(--space-1) 0 var(--space-2);
  font-size: clamp(32px, 5vw, 56px);
  line-height: 1.15;
}

.page-head__note {
  max-width: 640px;
  margin: var(--space-2) 0 0;
  color: var(--text-secondary);
}

.page-head__pills {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-top: var(--space-4);
}

.pill--btn {
  background: transparent;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.pill--btn.is-active,
.pill--btn:hover {
  color: var(--brand-emerald);
  border-color: var(--border-accent);
  background: var(--brand-emerald-soft);
}

.page-head__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.section--tight { padding-block: var(--space-6); }

.section-head { margin-bottom: var(--space-6); }
.section-head .section-title { margin: var(--space-1) 0; }

.cell-link {
  margin-top: var(--space-2);
  padding: 0;
  font-size: 20px;
  color: var(--brand-emerald);
  background: transparent;
  border: 0;
  cursor: pointer;
}

.service__label {
  margin: var(--space-4) 0 var(--space-2);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-tertiary);
}

.service__cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
}

.service__benefits {
  margin: 0;
  padding: 0;
  list-style: none;
}

.service__benefits li {
  display: flex;
  gap: var(--space-1);
  margin-bottom: var(--space-1);
  color: var(--text-secondary);
}

.service__check {
  flex: none;
  margin-top: 4px;
  color: var(--brand-emerald);
}

.service__cases {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.service__case {
  padding: 4px 16px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--brand-gold);
  background: var(--brand-gold-soft);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-pill);
}

.cta__booking { margin-bottom: var(--space-8); }

.cta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: var(--space-8);
  align-items: start;
}

.cta__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.cta__or {
  margin: 0;
  color: var(--text-tertiary);
}

@media (max-width: 1023px) {
  .cta { grid-template-columns: 1fr; gap: var(--space-4); }
}

@media (max-width: 767px) {
  .page-head { padding-block: var(--space-6) var(--space-3); }
  .section--tight { padding-block: var(--space-4); }
  .service__cols { grid-template-columns: 1fr; gap: var(--space-2); }
  .page-head__actions .btn-primary,
  .page-head__actions .btn-ghost { width: 100%; }
}
</style>
