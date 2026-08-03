<script setup lang="ts">
import EventCard from '@/components/EventCard.vue';
import type { Event } from '@/types';
import { ref, onMounted, watch , watchEffect, computed} from 'vue'
import EventService from '@/services/EventService'
const event = ref<Event | null >(null)
const totalEvents = ref<number>(0)
const props = defineProps({
  page: {
    type: Number,
    default: 1
  }
})

const page = computed(()=> props.page)
onMounted(()=>{
    watchEffect(()=>{
        event.value = null
        EventService.getEvents(2,page.value)
        .then((response)=>{
            event.value = response.data
        })
    })
    })
const hasNextPage = computed(()=>{
  const totalPages = Math.ceil(totalEvents.value / 2)
  return page.value < totalPages
})

const events = ref<Event[]>([])

function fetchEvents() {
  EventService.getEvents(3, props.page)
    .then((response) => {
      events.value = response.data
      totalEvents.value = response.headers['x-total-count']
    })
    .catch((error) => {
      console.error('There was an error!', error)
    })
}

onMounted(fetchEvents)
watch(() => props.page, fetchEvents)
</script>
<template>
  <div class="home">
<EventCard v-for="event in events" :key="event.id" :event="event"></EventCard>
</div>
  <div class="pagination">
  <RouterLink :to="{name:'event-list-view', query:{page: page-1}}"
  rel = "prev" v-if="page != 1"> Prev Page</RouterLink>
  <RouterLink :to="{name: 'event-list-view', query:{page:page+1}}" rel="next" v-if="hasNextPage"> Next Page</RouterLink>
  
</div>
</template>
<style scoped>
.events{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.pagination{
  display: flex;
  width: 290px;
  margin: 0 auto;
}
.pagination a {
  flex: 1;
  text-decoration: none;
  color: #2c3e50;
}
#page-prev{
  text-align: left;
}
#page-next{
  text-align: right;
}
</style>
