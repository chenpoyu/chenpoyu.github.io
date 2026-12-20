import { onMounted, ref } from 'vue'
import { SITE_URL } from 'src/seo/pages.js'

export const BLOG_URL = `${SITE_URL}/my-blog/`

// 部落格（Jekyll）和本站同網域，直接讀它的 Atom feed 取最新文章
export function useBlogPosts(limit = 3) {
  const posts = ref([])
  const status = ref('loading') // loading | ready | error

  onMounted(async () => {
    try {
      const response = await fetch('/my-blog/feed.xml')
      if (!response.ok) throw new Error(`feed ${response.status}`)
      const xml = new DOMParser().parseFromString(await response.text(), 'application/xml')
      posts.value = Array.from(xml.querySelectorAll('entry'))
        .slice(0, limit)
        .map((entry) => ({
          title: entry.querySelector('title')?.textContent?.trim() || '',
          date: (entry.querySelector('published')?.textContent || '').slice(0, 10),
          // feed 裡是舊網域，換成目前的網域
          url: (entry.querySelector('link')?.getAttribute('href') || BLOG_URL).replace('https://chenpoyu.github.io', SITE_URL)
        }))
        .filter((post) => post.title)
      status.value = posts.value.length ? 'ready' : 'error'
    } catch {
      status.value = 'error'
    }
  })

  return { posts, status }
}
