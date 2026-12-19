<template>
  <div class="bento" :class="{ 'bento--single': columns < 2, 'bento--two': columns === 2 }" :style="{ '--bento-cols': columns }">
    <article v-for="(item, i) in items" :key="i" class="bento__cell">
      <div class="bento__head">
        <q-icon v-if="item.icon" :name="item.icon" size="24px" class="bento__icon" />
        <span class="bento__index">{{ String(i + 1).padStart(2, '0') }} /</span>
      </div>
      <h3 class="bento__title">{{ item.title }}</h3>
      <p v-if="item.description" class="bento__desc">{{ item.description }}</p>
      <ul v-if="item.bullets && item.bullets.length" class="bento__bullets">
        <li v-for="(b, bi) in item.bullets" :key="bi">{{ b }}</li>
      </ul>
      <div v-if="item.meta && item.meta.length" class="bento__meta">
        <span v-for="(m, mi) in item.meta" :key="mi" class="bento__tag">{{ m }}</span>
      </div>
      <slot name="cell" :item="item" :index="i" />
    </article>
  </div>
</template>

<script setup>
defineProps({
  // [{ icon?, title, description?, bullets?: string[], meta?: string[] }]（文字已翻譯）
  items: { type: Array, required: true },
  columns: { type: Number, default: 3 }
})
</script>

<style scoped>
.bento {
  display: grid;
  grid-template-columns: repeat(var(--bento-cols, 3), 1fr);
  gap: 1px;
  overflow: hidden;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.bento__cell {
  padding: var(--space-4);
  background: var(--bg-surface);
  transition: background 0.2s ease;
}

.bento__cell:hover {
  background: var(--bg-surface-elevated);
}

.bento__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
}

.bento__icon {
  color: var(--brand-emerald);
}

.bento__index {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-tertiary);
}

.bento__title {
  margin: 0 0 var(--space-1);
  font-size: 20px;
  line-height: 1.3;
  color: var(--text-primary);
}

.bento__desc {
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
}

.bento__bullets {
  margin: var(--space-2) 0 0;
  padding-left: var(--space-3);
  font-size: 14px;
  color: var(--text-secondary);
}

.bento__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-top: var(--space-2);
}

.bento__tag {
  padding: 2px 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

/* 兩欄且最後一格落單時橫跨整列 */
.bento--two .bento__cell:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

@media (max-width: 1023px) {
  .bento {
    grid-template-columns: repeat(2, 1fr);
  }

  /* 兩欄時最後一格落單則橫跨整列，避免空白格 */
  .bento:not(.bento--single) .bento__cell:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
}

@media (max-width: 1023px) {
  .bento--single {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .bento {
    grid-template-columns: 1fr;
  }

  .bento__cell {
    padding: var(--space-3);
  }
}
</style>
