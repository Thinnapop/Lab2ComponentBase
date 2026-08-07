<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useMessageStore } from '@/stores/message';
import { toRefs } from 'vue'
import {type Event} from '@/types'
const router = useRouter()
const store = useMessageStore()
const props = defineProps<{
  event: Event
}>()

const {event} = toRefs(props)
const register = () =>{
  store.updateMessage(`You are successfully registered for the ${props.event.title}!`)
  setTimeout(()=>{
    store.resetMessage()
  }, 3000)
  router.push({ name:'event-detail-view', params:{id: props.event.id}})
}
</script>
<template>
    <p>Register event here</p>
    <button @click="register">Register</button>
</template>