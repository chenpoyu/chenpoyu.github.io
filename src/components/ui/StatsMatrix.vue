<template>
  <div class="stats-matrix" :style="{ '--stats-cols': items.length }">
    <div v-for="item in items" :key="item.label" class="stats-matrix__cell">
      <div class="stats-matrix__value">
        <CounterAnimation v-if="animated" :value="item.value" />
        <span v-else>{{ item.value }}</span>
        <span v-if="item.suffix" class="stats-matrix__suffix">{{ item.suffix }}</span>
      </div>
      <div class="stats-matrix__label">{{ item.label }}</div>
    </div>
  </div>
</template>

<script setup>
import CounterAnimation from 'components/CounterAnimation.vue'

defineProps({
  // [{ value: Number, suffix?: String, label: String(已翻譯) }]
  items: { type: Array, required: true },
  animated: { type: Boolean, default: true }
})
</script>

<style scoped>
.stats-matrix {
  display: grid;
  grid-template-columns: repeat(var(--stats-cols, 4), 1fr);
  gap: 1px;
  overflow: hidden;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.stats-matrix__cell {
  padding: var(--space-3);
  background: var(--bg-surface);
}

.stats-matrix__value {
  font-family: var(--font-mono);
  font-size: clamp(28px, 5vw, 48px);
  font-weight: 700;
  line-height: 1.1;
  color: var(--text-primary);
}

.stats-matrix__suffix {
  color: var(--brand-emerald);
}

.stats-matrix__label {
  margin-top: var(--space-1);
  font-size: 13px;
  line-height: 1.4;
  color: var(--text-secondary);
}

@media (max-width: 767px) {
  .stats-matrix {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats-matrix__cell {
    padding: var(--space-2);
  }
}
</style>
