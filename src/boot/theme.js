import { boot } from 'quasar/wrappers'
import { initTheme } from 'src/composables/useTheme'

export default boot(() => {
  initTheme()
})
