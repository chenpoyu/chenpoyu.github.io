<template>
  <!-- 數字進入畫面時從 0 跳到實際數值；沒有數字的文字（例如「數萬台」）直接顯示 -->
  <span ref="el">{{ display }}</span>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  duration: { type: Number, default: 1200 }
})

const el = ref(null)
const progress = ref(1)
let observer = null
let frame = 0

// 「2,210 萬筆」→ 前綴 ''、數字 2210、後綴 ' 萬筆'
const parts = computed(() => {
  const m = /^(\D*?)(\d[\d,]*)(.*)$/s.exec(props.text)
  if (!m) return null
  return { prefix: m[1], value: Number(m[2].replaceAll(',', '')), comma: m[2].includes(','), suffix: m[3] }
})

const display = computed(() => {
  const p = parts.value
  if (!p || progress.value >= 1) return props.text
  const n = Math.round(p.value * progress.value)
  return `${p.prefix}${p.comma ? n.toLocaleString('en-US') : n}${p.suffix}`
})

const run = () => {
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min((now - start) / props.duration, 1)
    progress.value = 1 - Math.pow(1 - t, 3) // ease-out
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}

const start = () => {
  if (!parts.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  progress.value = 0
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect()
        run()
      }
    },
    { threshold: 0.4 }
  )
  observer.observe(el.value)
}

onMounted(start)

// 切換語言時文字改變，直接顯示新數值
watch(
  () => props.text,
  () => {
    cancelAnimationFrame(frame)
    progress.value = 1
  }
)

onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>
