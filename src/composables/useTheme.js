import { ref, computed } from 'vue'
import { Dark } from 'quasar'

const STORAGE_KEY = 'poyu-theme'

function readStored () {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'light' || v === 'dark' ? v : 'dark'
  } catch (e) {
    return 'dark'
  }
}

// 模組層級單例：所有元件共用同一份狀態
const theme = ref(readStored())

function apply (t) {
  document.documentElement.setAttribute('data-theme', t)
  Dark.set(t === 'dark')
  try {
    localStorage.setItem(STORAGE_KEY, t)
  } catch (e) {
    // localStorage 不可用時忽略
  }
}

export function useTheme () {
  const isDark = computed(() => theme.value === 'dark')
  const setTheme = (t) => {
    theme.value = t === 'light' ? 'light' : 'dark'
    apply(theme.value)
  }
  const toggleTheme = () => setTheme(isDark.value ? 'light' : 'dark')
  return { theme, isDark, setTheme, toggleTheme }
}

export function initTheme () {
  apply(theme.value)
}
