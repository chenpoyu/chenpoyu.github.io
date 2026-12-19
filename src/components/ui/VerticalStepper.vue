<template>
  <ol class="vstepper">
    <li v-for="(step, i) in steps" :key="i" class="vstepper__item">
      <span class="vstepper__node" :style="{ '--node-color': nodeColor(i) }" aria-hidden="true" />
      <div class="vstepper__body">
        <div class="vstepper__meta">
          <span class="vstepper__index">{{ String(i + 1).padStart(2, '0') }}</span>
          <span v-if="step.meta" class="vstepper__period">{{ step.meta }}</span>
        </div>
        <h3 class="vstepper__title">{{ step.title }}</h3>
        <p v-if="step.subtitle" class="vstepper__subtitle">{{ step.subtitle }}</p>
        <p v-if="step.description" class="vstepper__desc">{{ step.description }}</p>
        <ul v-if="step.bullets && step.bullets.length" class="vstepper__bullets">
          <li v-for="(b, bi) in step.bullets" :key="bi">
            <strong v-if="b.head">{{ b.head }}</strong>{{ b.body ?? (typeof b === 'string' ? b : '') }}
          </li>
        </ul>
      </div>
    </li>
  </ol>
</template>

<script setup>
const props = defineProps({
  // [{ title, subtitle?, description?, meta?, bullets?: (string | {head, body})[] }]（文字已翻譯）
  steps: { type: Array, required: true }
})

// 從翠綠漸進到金色
const nodeColor = (i) => {
  const n = Math.max(props.steps.length - 1, 1)
  const pct = Math.round((i / n) * 100)
  return `color-mix(in srgb, var(--brand-gold) ${pct}%, var(--brand-emerald))`
}
</script>

<style scoped>
.vstepper {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}

.vstepper::before {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 7px;
  width: 2px;
  background: var(--gradient-prosperity);
  border-radius: 2px;
}

.vstepper__item {
  position: relative;
  padding: 0 0 var(--space-6) var(--space-6);
}

.vstepper__item:last-child {
  padding-bottom: 0;
}

.vstepper__node {
  position: absolute;
  top: 4px;
  left: 0;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  background: var(--bg-canvas);
  border: 2px solid var(--node-color);
  border-radius: 50%;
  box-shadow: 0 0 0 4px var(--brand-emerald-soft);
}

.vstepper__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: baseline;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-tertiary);
}

.vstepper__index {
  color: var(--brand-emerald);
  font-weight: 700;
}

.vstepper__title {
  margin: 4px 0 0;
  font-size: 22px;
  line-height: 1.3;
  color: var(--text-primary);
}

.vstepper__subtitle {
  margin: 4px 0 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--brand-gold);
}

.vstepper__desc {
  margin: var(--space-1) 0 0;
  max-width: 720px;
  color: var(--text-secondary);
}

.vstepper__bullets {
  margin: var(--space-2) 0 0;
  padding-left: var(--space-3);
  max-width: 720px;
  font-size: 15px;
  color: var(--text-secondary);
}

.vstepper__bullets li + li {
  margin-top: 4px;
}

.vstepper__bullets strong {
  color: var(--text-primary);
}

@media (max-width: 767px) {
  .vstepper__item {
    padding-left: var(--space-4);
    padding-bottom: var(--space-4);
  }

  .vstepper__title {
    font-size: 18px;
  }
}

@supports not (color: color-mix(in srgb, red, red)) {
  .vstepper__node {
    border-color: var(--brand-emerald);
  }
}
</style>
