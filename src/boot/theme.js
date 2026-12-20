import { defineBoot as boot } from '#q-app'
import { initTheme } from 'src/composables/useTheme'

export default boot(() => {
  initTheme()
})
