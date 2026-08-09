import { createRouter, createWebHistory } from 'vue-router'
import EventListView from '../views/EventListView.vue'
import EventDetailView from '@/views/EventDetailView.vue'
import { useEventStore} from '@/stores/event'
import EventEditView from '@/views/event/EditView.vue'
import EventRegisterView from '@/views/event/RegisterView.vue'
import EventLayoutView from '@/views/event/LayoutView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import nProgress from 'nprogress'
import 'nprogress/nprogress.css'
import NetworkErrorView from '@/views/NetworkErrorView.vue'
import EventService from '@/services/EventService.ts'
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
      beforeEnter: (to) =>{
        const id = parseInt(to.params.id as string)
        const eventStore = useEventStore()
        return EventService.getEvent(id)
        .then((response)=>{
          eventStore.setEvent(response.data)
        })
        .catch((error)=>{
          if(error.response && error.response.status === 404){
            return {
              name: '404-resource-view',
              params:{ resource:'event'}
            }
          } else {
            return { name: 'network-error-view'}
          }
        })
      },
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
    {
      path:'/:catchAll(.*)',
      name:'not-found',
      component: NotFoundView
    },
    {
      path:'/404/:resource',
      name: '404-resource-view',
      component: NotFoundView,
      props:true
    },
    {
      path: '/network-error',
      name: 'network-error-view',
      component: NetworkErrorView
    },
  ],
  scrollBehavior(to,from,savedPosition){
  if(savedPosition){
    return savedPosition
  } else{
    return {top:0}
  }
}})
router.beforeEach(()=>{
  nProgress.start()
})
router.afterEach(()=>{
  nProgress.done()
})

export default router
