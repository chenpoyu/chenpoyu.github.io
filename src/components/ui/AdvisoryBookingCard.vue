<template>
  <div class="advisory">
    <div class="advisory__scopes">
      <p class="advisory__label">{{ $t('advisory.scopesLabel') }}</p>
      <div class="advisory__pills" role="group" :aria-label="$t('advisory.scopesLabel')">
        <button
          v-for="scope in scopes"
          :key="scope.key"
          type="button"
          class="advisory__pill"
          :class="{ 'is-selected': selected.includes(scope.key) }"
          :aria-pressed="selected.includes(scope.key)"
          @click="toggle(scope.key)"
        >{{ scope.label }}</button>
      </div>
    </div>

    <div class="advisory__cta">
      <h3 class="advisory__title">{{ $t('advisory.title') }}</h3>
      <p class="advisory__desc">{{ $t('advisory.description') }}</p>
      <button type="button" class="btn-primary advisory__btn" @click="book">{{ $t('advisory.cta') }}</button>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { localePath } from 'src/seo/pages.js'
import { useRoute, useRouter } from 'vue-router'

const { t, locale } = useI18n()
const router = useRouter()
const route = useRoute()

const SCOPE_KEYS = ['architecture', 'aiWorkflow', 'teamManagement', 'highConcurrency']
const selected = ref([])

const scopes = computed(() => SCOPE_KEYS.map((key) => ({ key, label: t(`advisory.scopes.${key}`) })))

// 從其他頁帶 ?scope= 進來時，還原已選範圍
onMounted(() => {
  const scope = route.query && route.query.scope
  if (typeof scope === 'string' && scope) {
    const labels = scope.split('|')
    selected.value = scopes.value.filter((s) => labels.includes(s.label)).map((s) => s.key)
  }
})

const toggle = (key) => {
  selected.value = selected.value.includes(key)
    ? selected.value.filter((k) => k !== key)
    : [...selected.value, key]
}

// 同頁有聯絡表單：直接預填並捲動；否則導向 /work#contact 並帶 scope query
const book = () => {
  const labels = scopes.value.filter((s) => selected.value.includes(s.key)).map((s) => s.label)
  const form = document.getElementById('contact-form')
  if (form) {
    window.dispatchEvent(new CustomEvent('poyu:prefill-contact', { detail: { scopes: labels } }))
    form.scrollIntoView({ behavior: 'smooth', block: 'center' })
  } else {
    router.push({ path: localePath('/work', locale.value), hash: '#contact-form', query: labels.length ? { scope: labels.join('|') } : {} })
  }
}
</script>

<style scoped>
.advisory {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  overflow: hidden;
  background: var(--bg-surface);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius);
}

.advisory__scopes,
.advisory__cta {
  padding: var(--space-4);
}

.advisory__scopes {
  border-right: 1px solid var(--border-subtle);
}

.advisory__label {
  margin: 0 0 var(--space-2);
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-tertiary);
}

.advisory__pills {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.advisory__pill {
  padding: 8px 16px;
  font-size: 14px;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.advisory__pill:hover {
  border-color: var(--border-accent);
}

.advisory__pill.is-selected {
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
  border-color: var(--border-accent);
}

.advisory__title {
  margin: 0 0 var(--space-1);
  font-size: 24px;
}

.advisory__desc {
  margin: 0 0 var(--space-3);
  color: var(--text-secondary);
}

@media (max-width: 767px) {
  .advisory {
    grid-template-columns: 1fr;
  }

  .advisory__scopes {
    border-right: 0;
    border-bottom: 1px solid var(--border-subtle);
  }

  .advisory__scopes,
  .advisory__cta {
    padding: var(--space-3);
  }

  .advisory__btn {
    width: 100%;
  }
}
</style>
