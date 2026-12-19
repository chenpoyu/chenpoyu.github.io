<template>
  <div class="techmatrix">
    <div class="techmatrix__legend">
      <span class="techmatrix__tag techmatrix__tag--core">{{ $t('techMatrix.core') }}</span>
      <span class="techmatrix__tag techmatrix__tag--production">{{ $t('techMatrix.production') }}</span>
    </div>
    <div class="techmatrix__groups">
      <section v-for="group in groups" :key="group.title" class="techmatrix__group">
        <h3 class="techmatrix__group-title">{{ group.title }}</h3>
        <div class="techmatrix__tags">
          <span
            v-for="item in group.items"
            :key="item.name"
            class="techmatrix__tag"
            :class="`techmatrix__tag--${item.tier}`"
            :title="item.note || item.name"
          >{{ item.name }}</span>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
defineProps({
  // [{ title, items: [{ name, tier: 'core'|'production', note? }] }]
  groups: { type: Array, required: true }
})
</script>

<style scoped>
.techmatrix__legend {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-bottom: var(--space-3);
}

.techmatrix__groups {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1px;
  overflow: hidden;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.techmatrix__group {
  padding: var(--space-3);
  background: var(--bg-surface);
}

.techmatrix__group-title {
  margin: 0 0 var(--space-2);
  font-size: 16px;
  color: var(--text-primary);
}

.techmatrix__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.techmatrix__tag {
  display: inline-block;
  padding: 4px 16px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.6;
  border-radius: var(--radius-pill);
}

.techmatrix__tag--core {
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
  border: 1px solid var(--border-accent);
}

.techmatrix__tag--production {
  color: var(--brand-gold);
  background: var(--brand-gold-soft);
  border: 1px solid var(--border-gold);
}

/* 奇數組數時最後一格橫跨整列，避免出現空白格 */
.techmatrix__group:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

@media (max-width: 767px) {
  .techmatrix__groups {
    grid-template-columns: 1fr;
  }

  .techmatrix__group {
    padding: var(--space-2);
  }
}
</style>
