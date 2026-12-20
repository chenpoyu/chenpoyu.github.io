<template>
  <ol class="pipeline" :style="{ '--pipe-cols': cols }">
    <li
      v-for="(node, i) in nodes"
      :key="i"
      class="pipeline__node"
      :class="{ 'pipeline__node--row-end': (i + 1) % cols === 0, 'pipeline__node--gate': node.gate, 'is-open': openIndex === i }"
    >
      <span class="pipeline__index">{{ String(i + 1).padStart(2, '0') }}</span>
      <h3 class="pipeline__title">{{ node.title }}</h3>
      <!-- 手機版：只顯示步驟名稱，點開才看說明 -->
      <button
        v-if="node.summary"
        type="button"
        class="pipeline__toggle"
        :aria-expanded="openIndex === i"
        :aria-controls="`${uid}-summary-${i}`"
        @click="toggle(i)"
      >
        <span class="pipeline__index">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="pipeline__toggle-title">{{ node.title }}</span>
        <q-icon name="expand_more" size="20px" class="pipeline__chevron" aria-hidden="true" />
      </button>
      <p v-if="node.summary" :id="`${uid}-summary-${i}`" class="pipeline__summary">{{ node.summary }}</p>
      <p v-if="node.gate" class="pipeline__gate">
        <q-icon name="verified_user" size="16px" aria-hidden="true" />
        <span>{{ node.gate }}</span>
      </p>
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
import { computed, ref, useId } from 'vue'

const props = defineProps({
  // [{ title, summary?, gate?: string（人工關卡說明）, meta?: [{ label, value }] }]（文字已翻譯）
  nodes: { type: Array, required: true }
})

// 最多 4 欄；超過 4 個節點時挑讓最後一列不孤單的欄數（5、6 → 3 欄，7、8 → 4 欄），換行處不畫箭頭
const cols = computed(() => {
  const n = props.nodes.length
  if (n <= 4) return n
  return n % 4 === 0 || n % 4 === 3 ? 4 : 3
})

const uid = useId()
const openIndex = ref(-1)
const toggle = (i) => {
  openIndex.value = openIndex.value === i ? -1 : i
}
</script>

<style scoped>
.pipeline__gate {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: var(--space-2) 0 0;
  padding: 2px 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--brand-gold);
  background: var(--brand-gold-soft);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-pill);
}

.pipeline__node.pipeline__node--gate {
  border-color: var(--border-gold);
}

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

.pipeline__toggle {
  display: none;
  background: none;
  border: 0;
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
    gap: var(--space-2);
  }

  .pipeline__node {
    padding: 0;
  }

  .pipeline__node > .pipeline__index,
  .pipeline__title {
    display: none;
  }

  .pipeline__toggle {
    display: flex;
    gap: var(--space-2);
    align-items: center;
    width: 100%;
    min-height: 56px;
    padding: var(--space-1) var(--space-2);
    font: inherit;
    font-size: 16px;
    font-weight: 600;
    text-align: left;
    color: var(--text-primary);
    background: none;
    border: 0;
    cursor: pointer;
  }

  .pipeline__toggle-title {
    flex: 1;
  }

  .pipeline__chevron {
    color: var(--text-secondary);
    transition: transform 0.2s ease;
  }

  .is-open .pipeline__chevron {
    transform: rotate(180deg);
  }

  .pipeline__summary {
    display: none;
    padding: 0 var(--space-2) var(--space-2);
  }

  .is-open .pipeline__summary {
    display: block;
  }

  .pipeline__gate {
    margin: 0 var(--space-2) var(--space-2);
  }

  .pipeline__arrow {
    top: 100%;
    left: 24px;
    width: 1px;
    height: var(--space-2);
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
