<template>
  <q-header class="hdr" :class="{ 'hdr--scrolled': isScrolled }">
    <div class="hdr__bar container">
      <div class="hdr__left">
        <button
          class="hdr__menu-btn"
          type="button"
          :aria-label="$t('header.menu')"
          :aria-expanded="leftDrawerOpen"
          @click="leftDrawerOpen = !leftDrawerOpen"
        >
          <q-icon name="menu" size="24px" />
        </button>

        <button class="hdr__brand" type="button" @click="to('/', '_self')">
          <span class="hdr__brand-mark">PC</span>
          <span class="hdr__brand-copy hdr__brand-copy--desktop">
            <span class="hdr__brand-en">{{ $t('header.brand_name_primary') }}</span>
            <span class="hdr__brand-zh">{{ $t('header.brand_name_secondary') }}</span>
          </span>
          <span class="hdr__brand-copy hdr__brand-copy--mobile">
            {{ $t('header.brand_name_secondary') }} {{ $t('header.brand_name_primary') }}
          </span>
        </button>
      </div>

      <nav class="hdr__nav" aria-label="Primary">
        <a
          v-for="menu in menus"
          :key="menu.title"
          class="hdr__link"
          :class="{ 'hdr__link--active': isActive(menu) }"
          :href="menuHref(menu)"
          @click.prevent="to(menu.to, menu.open)"
        >{{ $t(menu.title) }}</a>
      </nav>

      <div class="hdr__right">
        <a class="hdr__contact" :href="$lp('/work') + '#contact'" @click.prevent="goContact">{{ $t('header.contact') }}</a>

        <div class="hdr__lang" role="group" :aria-label="$t('header.language')">
          <button
            type="button"
            class="hdr__lang-opt"
            :class="{ 'hdr__lang-opt--active': locale === 'zh-tw' }"
            :aria-pressed="locale === 'zh-tw'"
            @click="setLocale('zh-tw')"
          >中</button>
          <button
            type="button"
            class="hdr__lang-opt"
            :class="{ 'hdr__lang-opt--active': locale === 'en-us' }"
            :aria-pressed="locale === 'en-us'"
            @click="setLocale('en-us')"
          >EN</button>
        </div>

        <button
          class="hdr__theme"
          type="button"
          :aria-label="$t('header.theme')"
          @click="toggleTheme"
        >
          <q-icon :name="isDark ? 'dark_mode' : 'light_mode'" size="20px" />
        </button>

        <span class="hdr__status">
          <span class="hdr__status-dot" aria-hidden="true" />
          {{ $t('header.status') }}
        </span>
      </div>
    </div>

  </q-header>

  <q-drawer
    v-model="leftDrawerOpen"
    :width="296"
    overlay
    bordered
    class="hdr-drawer"
  >
    <div class="hdr-drawer__inner">
      <div class="hdr-drawer__head">
        <div class="hdr-drawer__name">{{ $t('myname') }}</div>
        <div class="hdr-drawer__role">{{ $t('header.brand_role') }}</div>
      </div>

      <nav class="hdr-drawer__nav" aria-label="Drawer">
        <a
          v-for="menu in menus"
          :key="menu.title"
          class="hdr-drawer__link"
          :class="{ 'hdr-drawer__link--active': isActive(menu) }"
          :href="menuHref(menu)"
          @click.prevent="navigateFromDrawer(menu.to, menu.open)"
        >
          <q-icon :name="menu.icon" size="20px" />
          <span>{{ $t(menu.title) }}</span>
        </a>
        <a class="hdr-drawer__link" :href="$lp('/work') + '#contact'" @click.prevent="goContact">
          <q-icon name="mail" size="20px" />
          <span>{{ $t('header.contact') }}</span>
        </a>
      </nav>

      <div class="hdr-drawer__foot">
        <div class="hdr__lang" role="group" :aria-label="$t('header.language')">
          <button
            type="button"
            class="hdr__lang-opt"
            :class="{ 'hdr__lang-opt--active': locale === 'zh-tw' }"
            @click="setLocale('zh-tw')"
          >中文</button>
          <button
            type="button"
            class="hdr__lang-opt"
            :class="{ 'hdr__lang-opt--active': locale === 'en-us' }"
            @click="setLocale('en-us')"
          >EN</button>
        </div>
        <span class="hdr__status">
          <span class="hdr__status-dot" aria-hidden="true" />
          {{ $t('header.status') }}
        </span>
      </div>
    </div>
  </q-drawer>
</template>

<script>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useParamsStore } from 'stores/params'
import { useTheme } from 'src/composables/useTheme'
import { useLocalePath } from 'src/composables/useLocalePath'
import { localePath, splitLocale } from 'src/seo/pages.js'

export default {
  name: 'AppHeader',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const paramsStore = useParamsStore()
    const { locale } = useI18n()
    const { isDark, toggleTheme } = useTheme()
    const lp = useLocalePath()

    const leftDrawerOpen = ref(false)
    const isScrolled = ref(false)
    const menus = computed(() => paramsStore.getMenus)

    const onScroll = () => {
      isScrolled.value = window.scrollY > 8
    }

    onMounted(() => {
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
    })

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', onScroll)
    })

    const isActive = (menu) => {
      if (menu.to.startsWith('http')) return false
      const { path } = splitLocale(route.path)
      return menu.to === '/' ? path === '/' : path.startsWith(menu.to)
    }

    const menuHref = (menu) => (menu.to.startsWith('http') ? menu.to : lp(menu.to))

    // 切換語言就是換到另一個語系的同一頁，保留 query 與 hash
    const setLocale = (value) => {
      if (value === locale.value) return
      const { path } = splitLocale(route.path)
      router.push({ path: localePath(path, value), query: route.query, hash: route.hash })
    }

    const to = (link, open) => {
      if (link.indexOf('http') > -1 || link.indexOf('mailto') > -1) {
        if (open === '_self') {
          window.location.href = link
        } else {
          window.open(link, open)
        }
      } else {
        router.push(lp(link))
      }
    }

    const navigateFromDrawer = (link, open) => {
      leftDrawerOpen.value = false
      to(link, open)
    }

    const goContact = () => {
      leftDrawerOpen.value = false
      router.push({ path: lp('/work'), hash: '#contact' })
    }

    return {
      isScrolled,
      isDark,
      leftDrawerOpen,
      locale,
      menus,
      menuHref,
      isActive,
      navigateFromDrawer,
      goContact,
      setLocale,
      toggleTheme,
      to
    }
  }
}
</script>

<style lang="scss" scoped>
.hdr {
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
  color: var(--text-primary);
  transition: background 0.2s ease;
}

.hdr--scrolled {
  background: color-mix(in srgb, var(--bg-canvas) 94%, transparent);
}

.hdr__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  height: 64px;
}

.hdr__left,
.hdr__right {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.hdr__menu-btn {
  display: none;
  padding: 4px;
  color: var(--text-primary);
  background: transparent;
  border: 0;
  cursor: pointer;
}

.hdr__brand {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.hdr__brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--on-brand);
  background: var(--gradient-prosperity);
  border-radius: var(--radius);
}

.hdr__brand-copy--desktop {
  display: flex;
  align-items: baseline;
  gap: var(--space-1);
  white-space: nowrap;
}

.hdr__brand-copy--mobile {
  display: none;
  font-weight: 700;
  white-space: nowrap;
}

.hdr__brand-en {
  font-weight: 700;
  letter-spacing: -0.02em;
}

.hdr__brand-zh {
  font-size: 13px;
  color: var(--text-secondary);
}

.hdr__nav {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.hdr__link {
  position: relative;
  padding: 8px 12px;
  font-size: 14px;
  white-space: nowrap;
  color: var(--text-secondary);
  transition: color 0.2s ease;
}

.hdr__link:hover {
  color: var(--text-primary);
}

.hdr__link--active {
  color: var(--brand-emerald);
}

.hdr__link--active::after {
  content: '';
  position: absolute;
  right: 12px;
  bottom: -12px;
  left: 12px;
  height: 1px;
  background: var(--brand-emerald);
}

.hdr__contact {
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  color: var(--text-primary);
}

.hdr__contact:hover {
  color: var(--brand-emerald);
}

.hdr__lang {
  display: inline-flex;
  padding: 2px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-pill);
}

.hdr__lang-opt {
  padding: 2px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-secondary);
  background: transparent;
  border: 0;
  border-radius: var(--radius-pill);
  cursor: pointer;
}

.hdr__lang-opt--active {
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
}

.hdr__theme {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: var(--text-primary);
  background: transparent;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.hdr__theme:hover {
  border-color: var(--border-accent);
}

.hdr__status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 4px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  white-space: nowrap;
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius-pill);
}

.hdr__status-dot {
  width: 8px;
  height: 8px;
  background: var(--brand-emerald);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--brand-emerald);
  animation: hdr-pulse 2s ease-in-out infinite;
}

@keyframes hdr-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

@media (prefers-reduced-motion: reduce) {
  .hdr__status-dot { animation: none; }
}

/* 平板：收掉語言切換旁多餘元素，縮小連結間距避免擠壓 */
@media (max-width: 1023px) {
  .hdr__bar { gap: var(--space-2); }
  .hdr__brand-copy--desktop { display: none; }
  .hdr__link { padding: 8px; }
  .hdr__link--active::after { right: 8px; left: 8px; }
  .hdr__right { gap: var(--space-1); }
}

/* 中等寬度：先收掉狀態徽章與聯絡連結避免擠壓 */
@media (max-width: 1199px) {
  .hdr__right > .hdr__status,
  .hdr__contact { display: none; }
}

/* Mobile：漢堡 + 精簡標題 + 主題切換 */
@media (max-width: 767px) {
  .hdr__bar { height: 56px; gap: var(--space-1); }
  .hdr__menu-btn { display: inline-flex; }
  .hdr__nav,
  .hdr__right > .hdr__lang,
  .hdr__right > .hdr__status,
  .hdr__contact,
  .hdr__brand-copy--desktop { display: none; }
  .hdr__brand-copy--mobile { display: inline; font-size: 15px; }
  .hdr__brand-mark { display: none; }
}
</style>

<style lang="scss">
/* Drawer 在 q-layout 內但不受 scoped 影響，需要全域樣式 */
.hdr-drawer.q-drawer {
  background: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
}

.hdr-drawer__inner {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: var(--space-3);
  gap: var(--space-3);
}

.hdr-drawer__name {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.hdr-drawer__role {
  margin-top: 4px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-tertiary);
}

.hdr-drawer__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.hdr-drawer__link {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 12px 16px;
  color: var(--text-secondary);
  border-radius: var(--radius);
}

.hdr-drawer__link--active {
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
}

.hdr-drawer__foot {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  margin-top: auto;
}

.hdr-drawer .hdr__lang {
  display: inline-flex;
  padding: 2px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-pill);
}

.hdr-drawer .hdr__lang-opt {
  padding: 4px 16px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-secondary);
  background: transparent;
  border: 0;
  border-radius: var(--radius-pill);
}

.hdr-drawer .hdr__lang-opt--active {
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
}

.hdr-drawer .hdr__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--brand-emerald);
  background: var(--brand-emerald-soft);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius-pill);
}

.hdr-drawer .hdr__status-dot {
  width: 8px;
  height: 8px;
  background: var(--brand-emerald);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--brand-emerald);
  animation: hdr-pulse 2s ease-in-out infinite;
}
</style>
