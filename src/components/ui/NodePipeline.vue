<template>
  <ol class="pipeline" :style="{ '--pipe-cols': Math.min(nodes.length, 4) }">
    <li v-for="(node, i) in nodes" :key="i" class="pipeline__node">
      <span class="pipeline__index">{{ String(i + 1).padStart(2, '0') }}</span>
      <h3 class="pipeline__title">{{ node.title }}</h3>
      <p v-if="node.summary" class="pipeline__summary">{{ node.summary }}</p>
      <span v-if="i < nodes.length - 1" class="pipeline__arrow" aria-hidden="true" />
    </li>
  </ol>
</template>

<script setup>
defineProps({
  // [{ title, summary? }]（文字已翻譯）
  nodes: { type: Array, required: true }
})
</script>

<style scoped>
.pipeline {
  display: grid;
  grid-template-columns: repeat(var(--pipe-cols, 4), 1fr);
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.pipeline__node {
  position: relative;
  padding: var(--space-3);
  background: var(--bg-surface);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius);
  transition: box-shadow 0.2s ease;
}

.pipeline__node:hover {
  box-shadow: 0 0 24px var(--brand-emerald-soft);
}

.pipeline__index {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--brand-emerald);
}

.pipeline__title {
  margin: var(--space-1) 0;
  font-size: 18px;
  line-height: 1.3;
  color: var(--text-primary);
}

.pipeline__summary {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-secondary);
}

/* 連線 + 箭頭 */
.pipeline__arrow {
  position: absolute;
  top: 32px;
  left: 100%;
  width: var(--space-4);
  height: 1px;
  background: var(--gradient-prosperity);
}

.pipeline__arrow::after {
  content: '';
  position: absolute;
  top: -3px;
  right: 0;
  width: 6px;
  height: 6px;
  border-top: 1px solid var(--brand-gold);
  border-right: 1px solid var(--brand-gold);
  transform: rotate(45deg);
}

@media (max-width: 767px) {
  .pipeline {
    grid-template-columns: 1fr;
  }

  .pipeline__arrow {
    top: 100%;
    left: 24px;
    width: 1px;
    height: var(--space-4);
    background: linear-gradient(to bottom, var(--brand-emerald), var(--brand-gold));
  }

  .pipeline__arrow::after {
    top: auto;
    right: auto;
    bottom: 0;
    left: -3px;
    transform: rotate(135deg);
  }
}
</style>
