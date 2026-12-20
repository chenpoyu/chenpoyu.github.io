<template>
  <q-page ref="pageRef" class="home-page">
    <section class="hero">
      <div class="container hero__grid">
        <HeroSystemMap class="hero__map" />
        <div class="hero__head">
          <p class="section-eyebrow">{{ $t('homePage.hero.eyebrow') }}</p>
          <h1 class="hero__title">
            <span class="hero__title-zh">陳柏妤</span>
            <span class="hero__title-en">Poyu Chen</span>
          </h1>
        </div>

        <div class="hero__portrait">
          <picture>
            <source media="(max-width: 767px)" srcset="~/assets/poyu-avatar.jpg" />
            <img src="~/assets/poyu.jpg" alt="Poyu Chen" class="hero__img" />
          </picture>
          <!-- 手機版：頭像外圈的軌道光點（桌機版是背景的系統圖） -->
          <span class="hero__orbit" aria-hidden="true">
            <span class="hero__orbit-dot" />
            <span class="hero__orbit-dot hero__orbit-dot--gold" />
          </span>
        </div>

        <div class="hero__body">
          <p class="hero__lead">{{ $t('homePage.hero.lead') }}</p>
          <p class="hero__note">{{ $t('homePage.hero.note') }}</p>
        </div>

        <div class="hero__actions">
          <router-link :to="$lp('/cases')" class="btn-primary">{{ $t('homePage.hero.ctaCases') }}</router-link>
          <a :href="BLOG_URL" class="btn-ghost">{{ $t('homePage.hero.ctaBlog') }}</a>
        </div>
      </div>

      <div class="container">
        <dl class="stats">
          <div v-for="stat in stats" :key="stat.label" class="stats__item">
            <dt class="stats__value"><CountUp :text="stat.value" /></dt>
            <dd class="stats__label">{{ stat.label }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('homePage.highlights.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('homePage.highlights.title') }}</h2>
          <p class="section-subtitle">{{ $t('homePage.highlights.subtitle') }}</p>
        </div>

        <div class="highlights">
          <router-link
            v-for="item in highlights"
            :key="item.id"
            :to="{ path: $lp('/cases'), hash: `#${item.id}` }"
            class="highlight"
            data-reveal="up"
          >
            <HighlightGlyph :kind="item.id" class="highlight__glyph" />
            <p class="highlight__kicker">{{ item.kicker }}</p>
            <h3 class="highlight__title">{{ item.title }}</h3>
            <p class="highlight__metric">{{ item.metric }}</p>
            <p class="highlight__desc">{{ item.description }}</p>
            <span class="highlight__more">{{ $t('homePage.highlights.more') }} <span aria-hidden="true">→</span></span>
          </router-link>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <p class="section-eyebrow">{{ $t('homePage.approach.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('homePage.approach.title') }}</h2>
        </div>
        <BentoGrid :items="approach" data-reveal="up" />
        <router-link :to="{ path: $lp('/cases'), hash: '#workflow' }" class="text-link" data-reveal="up">
          {{ $t('homePage.approach.more') }} <span aria-hidden="true">→</span>
        </router-link>
      </div>
    </section>

    <section class="section">
      <div class="container writing">
        <div data-reveal="up">
          <p class="section-eyebrow">{{ $t('homePage.writing.eyebrow') }}</p>
          <h2 class="section-title">{{ $t('homePage.writing.title') }}</h2>
          <p class="section-subtitle">{{ $t('homePage.writing.subtitle') }}</p>
          <a :href="BLOG_URL" class="btn-ghost writing__more">{{ $t('homePage.writing.more') }}</a>
        </div>

        <div data-reveal="up">
          <ul v-if="postStatus !== 'error'" class="posts" :aria-busy="postStatus === 'loading'">
            <template v-if="postStatus === 'ready'">
              <li v-for="post in posts" :key="post.url">
                <a :href="post.url" class="post">
                  <time class="post__date" :datetime="post.date">{{ post.date.replaceAll('-', '/') }}</time>
                  <span class="post__title">{{ post.title }}</span>
                </a>
              </li>
            </template>
            <template v-else>
              <li v-for="n in 3" :key="n" class="post post--skeleton" aria-hidden="true" />
            </template>
          </ul>
          <p v-else class="writing__fallback">{{ $t('homePage.writing.unavailable') }}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="closing" data-reveal="up">
          <div>
            <h2 class="closing__title">{{ $t('homePage.closing.title') }}</h2>
            <p class="closing__text">{{ $t('homePage.closing.text') }}</p>
          </div>
          <router-link :to="{ path: $lp('/about'), hash: '#contact' }" class="btn-primary">{{ $t('homePage.closing.cta') }}</router-link>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import BentoGrid from 'components/ui/BentoGrid.vue'
import HeroSystemMap from 'components/ui/HeroSystemMap.vue'
import HighlightGlyph from 'components/ui/HighlightGlyph.vue'
import CountUp from 'components/ui/CountUp.vue'
import { useReveal } from 'src/composables/useReveal'
import { useBlogPosts, BLOG_URL } from 'src/composables/useBlogPosts'

const { tm } = useI18n()
const pageRef = ref(null)

useReveal(pageRef)
const { posts, status: postStatus } = useBlogPosts(3)

const list = (key) => (Array.isArray(tm(key)) ? tm(key) : [])

const stats = computed(() => list('homePage.stats'))
const highlights = computed(() => list('homePage.highlights.items'))
const approach = computed(() =>
  list('homePage.approach.items').map((item, i) => ({
    icon: ['manage_search', 'account_tree', 'fact_check'][i],
    title: item.title,
    description: item.description
  }))
)
</script>

<style lang="scss" scoped>
/* ---------- Hero ---------- */
.hero {
  position: relative;
  padding-block: var(--space-12) var(--space-6);
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--glow-hero);
  -webkit-mask-image: linear-gradient(to bottom, #000 60%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 60%, transparent 100%);
  pointer-events: none;
}

.hero__grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  grid-template-areas:
    'head portrait'
    'body portrait'
    'actions portrait';
  column-gap: var(--space-8);
  row-gap: var(--space-3);
  align-items: start;
}

.hero__head { grid-area: head; }
.hero__body { grid-area: body; }
.hero__actions { grid-area: actions; display: flex; flex-wrap: wrap; gap: var(--space-2); }
.hero__head,
.hero__body,
.hero__actions,
.hero__portrait { position: relative; z-index: 1; }

/* 開頭文字依序淡入 */
.hero__head,
.hero__body,
.hero__actions,
.stats {
  animation: hero-rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.hero__body { animation-delay: 0.12s; }
.hero__actions { animation-delay: 0.24s; }
.stats { animation-delay: 0.36s; }

@keyframes hero-rise {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
}

.hero__orbit { display: none; }

@media (prefers-reduced-motion: reduce) {
  .hero__head,
  .hero__body,
  .hero__actions,
  .stats { animation: none; }
}

.hero__title {
  margin: var(--space-2) 0 0;
  font-size: clamp(40px, 6vw, 72px);
  line-height: 1.1;
}

.hero__title-zh,
.hero__title-en {
  display: block;
  white-space: nowrap;
}

.hero__title-en {
  width: fit-content;
  background: var(--gradient-prosperity);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero__lead {
  max-width: 600px;
  margin: 0 0 var(--space-2);
  font-size: clamp(20px, 2.4vw, 26px);
  font-weight: 600;
  line-height: 1.5;
  color: var(--text-primary);
}

.hero__note {
  max-width: 560px;
  margin: 0;
  color: var(--text-secondary);
}

.hero__portrait picture { display: contents; }

.hero__portrait {
  position: relative;
  grid-area: portrait;
  align-self: stretch;
  min-height: 420px;
}

.hero__img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 420px;
  max-height: 520px;
  object-fit: cover;
  object-position: 50% 12%;
  border-radius: var(--radius);
  -webkit-mask-image: radial-gradient(ellipse 80% 75% at 50% 42%, #000 55%, transparent 100%);
  mask-image: radial-gradient(ellipse 80% 75% at 50% 42%, #000 55%, transparent 100%);
}

.stats {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin: var(--space-6) 0 0;
  overflow: hidden;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.stats__item {
  padding: var(--space-3);
  background: var(--bg-surface);
}

.stats__value {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 700;
  line-height: 1.2;
  color: var(--brand-emerald);
}

.stats__label {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--text-secondary);
}

/* ---------- Sections ---------- */
.section-head { margin-bottom: var(--space-6); }
.section-head .section-title { margin: var(--space-1) 0; }

.highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

.highlight {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: var(--space-4);
  color: inherit;
  text-decoration: none;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
}

.highlight:hover,
.highlight:focus-visible {
  border-color: var(--border-accent);
  box-shadow: 0 12px 32px -12px var(--brand-emerald-soft), 0 0 24px var(--brand-emerald-soft);
  transform: translateY(-3px);
}

.highlight__glyph {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
}

@media (prefers-reduced-motion: reduce) {
  .highlight:hover,
  .highlight:focus-visible { transform: none; }
}

.highlight__kicker {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--brand-gold);
}

.highlight__title { margin: var(--space-1) 0; padding-right: 128px; font-size: 22px; line-height: 1.35; }

.highlight__metric {
  margin: 0 0 var(--space-2);
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 700;
  color: var(--brand-emerald);
}

.highlight__desc { margin: 0; color: var(--text-secondary); }

.highlight__more {
  margin-top: auto;
  padding-top: var(--space-2);
  font-size: 14px;
  font-weight: 600;
  color: var(--brand-emerald);
}

.text-link {
  display: inline-block;
  margin-top: var(--space-3);
  font-weight: 600;
  color: var(--brand-emerald);
}

.text-link:hover { text-decoration: underline; }

/* ---------- Writing ---------- */
.writing {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  gap: var(--space-8);
  align-items: start;
}

.writing .section-title { margin: var(--space-1) 0; }
.writing__more { margin-top: var(--space-3); }
.writing__fallback { margin: 0; color: var(--text-secondary); }

.posts {
  display: grid;
  gap: 1px;
  margin: 0;
  padding: 0;
  list-style: none;
  overflow: hidden;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
}

.post {
  display: grid;
  gap: 4px;
  padding: var(--space-3);
  color: inherit;
  text-decoration: none;
  background: var(--bg-surface);
  transition: background 0.2s ease;
}

.post:hover,
.post:focus-visible { background: var(--bg-surface-elevated); }

.post__date { font-family: var(--font-mono); font-size: 13px; color: var(--text-tertiary); }
.post__title { font-size: 17px; font-weight: 600; line-height: 1.5; color: var(--text-primary); }

.post--skeleton { min-height: 84px; }

/* ---------- Closing ---------- */
.closing {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-6);
  background: var(--bg-surface);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius);
}

.closing__title { margin: 0 0 var(--space-1); font-size: clamp(22px, 3vw, 28px); }
.closing__text { margin: 0; color: var(--text-secondary); }

/* ---------- Tablet ---------- */
@media (max-width: 1023px) {
  .hero__grid {
    grid-template-columns: minmax(0, 1fr) 260px;
    grid-template-areas:
      'head portrait'
      'body portrait'
      'actions actions';
    column-gap: var(--space-4);
  }

  .hero__portrait { min-height: 0; }
  .hero__img { min-height: 0; height: 340px; }
  .hero__map { display: none; }
  .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .writing { grid-template-columns: 1fr; gap: var(--space-4); }
}

/* ---------- Mobile ---------- */
@media (max-width: 767px) {
  .hero { padding-block: var(--space-4); }

  .hero__grid {
    grid-template-columns: minmax(0, 1fr) 88px;
    grid-template-areas:
      'head portrait'
      'body body'
      'actions actions';
    column-gap: var(--space-2);
    row-gap: var(--space-2);
    align-items: center;
  }

  .hero__title { font-size: clamp(32px, 9vw, 40px); margin-top: var(--space-1); }

  .hero__portrait {
    width: 88px;
    height: 88px;
    min-height: 0;
  }

  .hero__img {
    width: 88px;
    height: 88px;
    min-height: 0;
    max-height: none;
    border-radius: 50%;
    border: 1px solid var(--border-accent);
    -webkit-mask-image: none;
    mask-image: none;
    animation: avatar-glow 3.2s ease-in-out infinite;
  }

  .hero__orbit {
    position: absolute;
    inset: -9px;
    display: block;
    border: 1px dashed var(--border-accent);
    border-radius: 50%;
    animation: orbit-spin 9s linear infinite;
  }

  .hero__orbit-dot {
    position: absolute;
    top: -4px;
    left: 50%;
    width: 7px;
    height: 7px;
    margin-left: -3.5px;
    background: var(--brand-emerald);
    border-radius: 50%;
    box-shadow: 0 0 8px var(--brand-emerald);
  }

  .hero__orbit-dot--gold {
    top: auto;
    bottom: -4px;
    background: var(--brand-gold);
    box-shadow: 0 0 8px var(--brand-gold);
  }

  @keyframes orbit-spin {
    to { transform: rotate(360deg); }
  }

  @keyframes avatar-glow {
    0%, 100% { box-shadow: 0 0 0 0 var(--brand-emerald-soft); }
    50% { box-shadow: 0 0 18px 2px var(--brand-emerald-soft); }
  }

  .hero__actions { flex-direction: column; }
  .hero__actions .btn-primary,
  .hero__actions .btn-ghost { width: 100%; }

  .stats { margin-top: var(--space-4); }
  .stats__item { padding: var(--space-2); }

  .highlights { grid-template-columns: 1fr; gap: var(--space-2); }
  .highlight { padding: var(--space-3); }
  .highlight__glyph { position: static; width: 96px; height: 44px; margin-bottom: var(--space-1); }
  .highlight__title { padding-right: 0; }

  .closing { flex-direction: column; align-items: stretch; padding: var(--space-3); }
}

@media (max-width: 767px) and (prefers-reduced-motion: reduce) {
  .hero__img,
  .hero__orbit { animation: none; }
}
</style>
