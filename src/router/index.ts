import { createRouter, createWebHistory } from 'vue-router'
import EventListView from '../views/EventListView.vue'
import EventDetailView from '@/views/EventDetailView.vue'
import EventEditView from '@/views/event/EditView.vue'
import EventRegisterView from '@/views/event/RegisterView.vue'
import EventLayoutView from '@/views/event/LayoutView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'event-list-view',
      component: EventListView,
      props: (route) => ({
        page: parseInt(route.query.page?.toString() || '1'),
        limit: parseInt(route.query.limit?.toString() || '3')
      })
    },
    {
      path: '/event/:id',
      name:'event-layout-view',
      component: EventLayoutView,
      props:true,
      children:[
        {path: '',
          name: 'event-detail-view',
          component: EventDetailView
        },
        {
          path:'register',
          name: 'event-register-view',
          component:EventRegisterView,
        },
        {
          path:'edit',
          name: 'event-edit-view',
          component: EventEditView,
          props: true
        },
      ]},
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
  ]
})

export default router
