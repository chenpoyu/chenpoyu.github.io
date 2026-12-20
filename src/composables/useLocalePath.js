import { useI18n } from 'vue-i18n'
import { localePath } from 'src/seo/pages.js'

/** 依目前語系產生站內網址，例如英文時 '/work' → '/en/work' */
export function useLocalePath() {
  const { locale } = useI18n()
  return (path) => localePath(path, locale.value)
}
