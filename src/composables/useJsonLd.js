import { onBeforeUnmount, onMounted } from 'vue'

// 掛載時把 JSON-LD 結構化資料加到 <head>，離開頁面時移除
export function useJsonLd(getSchemas) {
  let scripts = []

  onMounted(() => {
    scripts = getSchemas().map((schema) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.text = JSON.stringify(schema)
      document.head.appendChild(script)
      return script
    })
  })

  onBeforeUnmount(() => {
    scripts.forEach((script) => script.remove())
    scripts = []
  })
}
