<template>
  <!-- 代表成就卡右上角的小示意圖；卡片 hover 時虛線開始流動 -->
  <svg class="glyph" viewBox="0 0 120 56" aria-hidden="true" focusable="false">
    <!-- 車聯網：多個裝置匯集到一個中心 -->
    <g v-if="kind === 'iot'">
      <path v-for="y in [8, 20, 32, 44]" :key="y" :d="`M 10 ${y + 2} C 50 ${y + 2}, 60 28, 98 28`" class="glyph__flow" />
      <circle v-for="y in [8, 20, 32, 44]" :key="`d${y}`" cx="10" :cy="y + 2" r="3" class="glyph__dot" />
      <circle cx="102" cy="28" r="9" class="glyph__hub" />
    </g>

    <!-- 會員 SSO：多個品牌共用一把鑰匙 -->
    <g v-else-if="kind === 'identity'">
      <path v-for="y in [10, 28, 46]" :key="y" :d="`M 22 ${y} L 86 28`" class="glyph__flow" />
      <circle v-for="y in [10, 28, 46]" :key="`b${y}`" cx="14" :cy="y" r="7" class="glyph__dot glyph__dot--ring" />
      <circle cx="96" cy="28" r="10" class="glyph__hub" />
      <path d="M 92 28 h 8 M 98 28 v 4" class="glyph__key" />
    </g>

    <!-- IoT 現代化：舊資料表分批搬到新系統 -->
    <g v-else-if="kind === 'modernization'">
      <rect v-for="(y, i) in [8, 22, 36]" :key="`o${y}`" x="6" :y="y" width="30" height="10" rx="2" class="glyph__old" :style="{ opacity: 1 - i * 0.2 }" />
      <path d="M 42 28 H 76" class="glyph__flow" />
      <path d="M 72 23 L 78 28 L 72 33" class="glyph__arrow" />
      <rect v-for="y in [8, 22, 36]" :key="`n${y}`" x="84" :y="y" width="30" height="10" rx="2" class="glyph__new" />
    </g>

    <!-- AI 工程流程：七個階段，第 3、6 段是人工關卡 -->
    <g v-else-if="kind === 'workflow'">
      <path d="M 8 28 H 112" class="glyph__flow" />
      <circle
        v-for="i in 7"
        :key="i"
        :cx="8 + (i - 1) * 17.3"
        cy="28"
        :r="i === 3 || i === 6 ? 6 : 3.5"
        :class="i === 3 || i === 6 ? 'glyph__gate' : 'glyph__dot'"
      />
    </g>
  </svg>
</template>

<script setup>
defineProps({
  kind: { type: String, required: true } // iot | identity | modernization | workflow
})
</script>

<style scoped>
.glyph {
  width: 120px;
  height: 56px;
  overflow: visible;
}

.glyph__flow {
  fill: none;
  stroke: var(--brand-emerald);
  stroke-width: 1.2;
  stroke-opacity: 0.6;
  stroke-dasharray: 3 4;
}

.glyph__dot {
  fill: var(--bg-surface);
  stroke: var(--brand-emerald);
  stroke-width: 1.4;
}

.glyph__dot--ring { stroke: var(--brand-gold); }

.glyph__hub {
  fill: var(--brand-emerald-soft);
  stroke: var(--brand-emerald);
  stroke-width: 1.6;
}

.glyph__key,
.glyph__arrow {
  fill: none;
  stroke: var(--brand-emerald);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.glyph__old {
  fill: none;
  stroke: var(--text-tertiary);
  stroke-width: 1.2;
}

.glyph__new {
  fill: var(--brand-emerald-soft);
  stroke: var(--brand-emerald);
  stroke-width: 1.2;
}

.glyph__gate {
  fill: var(--brand-gold-soft);
  stroke: var(--brand-gold);
  stroke-width: 1.6;
}

/* 虛線一直緩慢流動；卡片 hover 或鍵盤聚焦時加快 */
.glyph__flow {
  animation: glyph-flow 2.6s linear infinite;
}

:global(.highlight:hover) .glyph__flow,
:global(.highlight:focus-visible) .glyph__flow {
  animation-duration: 0.8s;
}

.glyph__hub,
.glyph__gate {
  transform-box: fill-box;
  transform-origin: center;
  animation: glyph-breathe 2.6s ease-in-out infinite;
}

@keyframes glyph-flow {
  to { stroke-dashoffset: -14; }
}

@keyframes glyph-breathe {
  50% { transform: scale(1.12); }
}

@media (prefers-reduced-motion: reduce) {
  .glyph__flow,
  .glyph__hub,
  .glyph__gate,
  :global(.highlight:hover) .glyph__flow,
  :global(.highlight:focus-visible) .glyph__flow { animation: none; }
}
</style>
