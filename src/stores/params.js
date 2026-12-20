import { defineStore } from 'pinia'

export const useParamsStore = defineStore('params', {
  state: () => ({
    menus: [
      {
        title: 'menu.home',
        caption: '',
        icon: 'home',
        to: '/',
        open: '_self'
      },
      {
        title: 'menu.profile',
        caption: '',
        icon: 'person',
        to: '/profile',
        open: '_self'
      },
      {
        title: 'menu.work',
        caption: '',
        icon: 'work',
        to: '/work',
        open: '_self'
      },
      {
        title: 'menu.techarch',
        caption: '',
        icon: 'architecture',
        to: '/tech-architecture',
        open: '_self'
      },
      {
        title: 'menu.aiWorkflow',
        caption: '',
        icon: 'collections',
        to: '/ai-workflow',
        open: '_self'
      },
      {
        title: 'menu.blog',
        caption: '',
        icon: 'article',
        to: 'https://poyu-chen.pyvot.uk/my-blog/',
        open: '_self'
      }
    ]
  }),

  getters: {
    getMenus: (state) => state.menus
  }
})
