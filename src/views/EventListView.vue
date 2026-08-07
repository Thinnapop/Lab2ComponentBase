<script setup lang="ts">
import EventCard from '@/components/EventCard.vue';
import type { Event } from '@/types';
import { ref, onMounted, watchEffect, computed } from 'vue'
import { useRouter } from 'vue-router'
import 'nprogress/nprogress.css'
import EventService from '@/services/EventService'

const router = useRouter()

const props = defineProps({
  page: {
    type: Number,
    default: 1
  },
  limit: {
    type: Number,
    default: 3
  }
})

const events = ref<Event[]>([])
const totalEvents = ref<number>(0)

onMounted(() => {
  events.value = []
  watchEffect(() => {
    EventService.getEvents(props.limit, props.page)
      .then((response) => {
        events.value = response.data
        totalEvents.value = response.headers['x-total-count']
      })
      .catch(() => {
        router.push({ name: 'network-error-view' })
      })
  })
})


const hasNextPage = computed(() => {
  const totalPages = Math.ceil(totalEvents.value / props.limit)
  return props.page < totalPages
})
</script>
<template>
  <div class="home">
    <EventCard v-for="event in events" :key="event.id" :event="event"></EventCard>
  </div>
  <div class="pagination">
    <RouterLink :to="{ name: 'event-list-view', query: { page: page - 1, limit } }"
      rel="prev" v-if="page != 1">Prev Page</RouterLink>
    <RouterLink :to="{ name: 'event-list-view', query: { page: page + 1, limit } }"
      rel="next" v-if="hasNextPage">Next Page</RouterLink>
  </div>
  <div class="page-size">
    Events per page:
    <RouterLink :to="{ name: 'event-list-view', query: { page: 1, limit: 1 } }">1</RouterLink>
    <RouterLink :to="{ name: 'event-list-view', query: { page: 1, limit: 2 } }">2</RouterLink>
    <RouterLink :to="{ name: 'event-list-view', query: { page: 1, limit: 3 } }">3</RouterLink>
  </div>
</template>
<style scoped>
.events {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.pagination {
  display: flex;
  width: 290px;
  margin: 0 auto;
}
.pagination a {
  flex: 1;
  text-decoration: none;
  color: #2c3e50;
}
</style>
