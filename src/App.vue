<template>
  <div id="q-app">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { personSchema, websiteSchema } from './utils/structuredData'

// 全站共用的結構化資料：本人與網站
onMounted(() => {
  for (const schema of [personSchema, websiteSchema]) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(schema)
    document.head.appendChild(script)
  }
})
</script>
