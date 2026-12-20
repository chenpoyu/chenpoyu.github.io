import { nextTick, onBeforeUnmount, onMounted } from 'vue'
import { createRevealObserver } from 'src/utils/revealOnScroll'

// 進場動畫：觀察 rootRef 底下所有 [data-reveal] 元素。
// 0.7 秒後一律顯示，避免錯過觀察時機時內容一直是隱藏的。
export function useReveal(rootRef) {
  let observer = null
  let fallbackTimer = null

  onMounted(async () => {
    await nextTick()
    const root = rootRef.value?.$el || rootRef.value
    const targets = Array.from(root?.querySelectorAll('[data-reveal]') || [])
    observer = createRevealObserver()
    observer.observe(targets)
    fallbackTimer = window.setTimeout(() => {
      targets.forEach((target) => target.classList.add('is-visible'))
    }, 700)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    window.clearTimeout(fallbackTimer)
  })
}
