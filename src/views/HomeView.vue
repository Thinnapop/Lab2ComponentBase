<script setup lang="ts">
import EventCard from '@/components/EventCard.vue';
import type { Event } from '@/types';
import {ref} from  'vue'
const events = ref<Event[]>([
  {
  id: 5928101,
  category: 'animal welfare',
  title: 'Cat Adoption Day',
  description: 'Find your new feline friend at this event.',
  location: 'Meow Town',
  date: 'January 28, 2026',
  time: '12:00',
  petAllowed: true,
  organizer: 'Kat Laydee'
  },
  {
  id: 4582797,
  category: 'Food',
  title: 'Community Gardening',
  description: 'Join us as we tend to the community edible plants',
  location: 'Flora City',
  date: 'July 22, 2026',
  time: '11:00',
  petAllowed: false,
  organizer: 'Carey Wales'
  },
  {
  id: 8419988,
  category: 'sustainability',
  title: 'Beach Cleanup',
  description: 'Help pick up trash along the shore.',
  location: 'Playa Del Carmen',
  date: 'July 22, 2026',
  time: '11:00',
  petAllowed: false,
  organizer: 'Carey Wales'
  }
])
</script>

<template>
  <div class="home">
<EventCard v-for="event in events" :key="event.id" :event="event"></EventCard>
  </div>
</template>
<style scoped>
.events{
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
