<script setup lang="ts">
import { toRefs } from 'vue'
import { type Event } from '@/types'
import { useMessageStore } from '@/stores/message';
import router from '@/router';
const store = useMessageStore()
const props = defineProps<{
  event:Event
}>()
const { event } = toRefs(props)
const edit = () =>{
  store.updateMessage(`The ${props.event.title} data has been updated`)
  setTimeout(()=>{
    store.resetMessage()
  },3000)
  router.push({ name:'event-detail-view', params:{id: props.event.id}})
}
</script>
<template>
    <p>Edit event here</p>
    <button @click="edit">Edit</button>
</template>
