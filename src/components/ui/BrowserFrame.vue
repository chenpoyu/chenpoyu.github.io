<template>
  <div class="bframe">
    <div class="bframe__bar">
      <span class="bframe__dot bframe__dot--r" />
      <span class="bframe__dot bframe__dot--y" />
      <span class="bframe__dot bframe__dot--g" />
      <span v-if="url" class="bframe__url">{{ url }}</span>
    </div>
    <div class="bframe__body">
      <slot>
        <div class="bframe__placeholder"><q-icon name="web" size="48px" /></div>
      </slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  url: { type: String, default: '' }
})
</script>

<style scoped>
.bframe {
  overflow: hidden;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.bframe__bar {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  height: 32px;
  padding: 0 var(--space-2);
  background: var(--bg-surface-elevated);
  border-bottom: 1px solid var(--border-subtle);
}

.bframe__dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.bframe__dot--r { background: #ff5f57; }
.bframe__dot--y { background: #febc2e; }
.bframe__dot--g { background: #28c840; }

[data-theme='light'] .bframe__dot { background: var(--text-tertiary); opacity: 0.6; }

.bframe__url {
  margin-left: var(--space-1);
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-tertiary);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.bframe__body {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.bframe__body :deep(img) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bframe__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: var(--brand-emerald);
  background: var(--gradient-prosperity);
}

.bframe__placeholder::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--bg-surface);
  opacity: 0.88;
}

.bframe__placeholder .q-icon {
  position: relative;
}
</style>
