<template>
  <ol class="pipeline" :style="{ '--pipe-cols': cols }">
    <li
      v-for="(node, i) in nodes"
      :key="i"
      class="pipeline__node"
      :class="{ 'pipeline__node--row-end': (i + 1) % cols === 0 }"
    >
      <span class="pipeline__index">{{ String(i + 1).padStart(2, '0') }}</span>
      <h3 class="pipeline__title">{{ node.title }}</h3>
      <p v-if="node.summary" class="pipeline__summary">{{ node.summary }}</p>
      <dl v-if="node.meta && node.meta.length" class="pipeline__meta">
        <div v-for="m in node.meta" :key="m.label" class="pipeline__meta-row">
          <dt>{{ m.label }}</dt>
          <dd>{{ m.value }}</dd>
        </div>
      </dl>
      <span v-if="i < nodes.length - 1" class="pipeline__arrow" aria-hidden="true" />
    </li>
  </ol>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // [{ title, summary?, meta?: [{ label, value }] }]（文字已翻譯）
  nodes: { type: Array, required: true }
})

// 最多 4 欄；超過 4 個節點時改 3 欄，換行處不畫箭頭
const cols = computed(() => (props.nodes.length <= 4 ? props.nodes.length : 3))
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

.pipeline__meta {
  margin: var(--space-2) 0 0;
}

.pipeline__meta-row {
  margin-top: var(--space-1);
  padding-top: var(--space-1);
  border-top: 1px solid var(--border-subtle);
}

.pipeline__meta dt {
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-tertiary);
}

.pipeline__meta dd {
  margin: 4px 0 0;
  font-size: 14px;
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

@media (min-width: 768px) {
  .pipeline__node--row-end .pipeline__arrow {
    display: none;
  }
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
