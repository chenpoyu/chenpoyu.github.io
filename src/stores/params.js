import { defineStore } from 'pinia'

export const useParamsStore = defineStore('params', {
  state: () => ({
    menus: [
      { title: 'nav.home', icon: 'home', to: '/', open: '_self' },
      { title: 'nav.cases', icon: 'work', to: '/cases', open: '_self' },
      { title: 'nav.about', icon: 'person', to: '/about', open: '_self' },
      { title: 'nav.blog', icon: 'article', to: 'https://poyu-chen.pyvot.uk/my-blog/', open: '_self' }
    ]
  }),

  getters: {
    getMenus: (state) => state.menus
  }
})
