<template>
  <q-layout view="hHh LpR lFr">
    <q-page-container>
      <AppHeader />
      <q-page>
        <router-view />
      </q-page>
      <div class="row footer">
        {{ $t('footer') }}
      </div>
    </q-page-container>
  </q-layout>
</template>

<script>
import AppHeader from 'layouts/Header.vue'

export default {
  name: 'MainLayout',
  components: {
    AppHeader,
  },
}
</script>
