<script setup lang="ts">
import { useRouter } from 'vue-router';
import { toRefs } from 'vue'
import {type Event} from '@/types'
const router = useRouter()
const props = defineProps<{
  event: Event
}>()

const {event} = toRefs(props)
const register = () =>{
  //if the registeration API is called successful
  //push back to the event details view
  router.push({name:'event-detail-view'})
}
</script>
<template>
    <p>Register event here</p>
    <button @click="register">Register</button>
</template>