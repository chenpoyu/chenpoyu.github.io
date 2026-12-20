<template>
  <div class="e404">
    <div class="e404__inner">
      <div class="e404__code">404</div>
      <p class="e404__text">{{ $t('error404.title') }}</p>
      <router-link :to="$lp('/')" class="btn-ghost">{{ $t('error404.home') }}</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Error404'
}
</script>

<style scoped>
.e404 {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: var(--space-3);
  text-align: center;
  background: var(--glow-hero);
}

.e404__code {
  font-family: var(--font-mono);
  font-size: clamp(96px, 24vw, 200px);
  font-weight: 700;
  line-height: 1;
  background: var(--gradient-prosperity);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.e404__text {
  margin: var(--space-2) 0 var(--space-4);
  color: var(--text-secondary);
}
</style>
