<script setup lang="ts">
import {ref, onMounted, computed, watchEffect} from 'vue'
import {type Event} from '@/types'
import EventService from '@/services/EventService';
const event = ref<Event | null >(null)
const props = defineProps({
    id:{
        type:String,
        required : true
    },
    page:{
        type: Number,
        required : true,
        default: 1
    }
})

</script>
<template>
    <div v-if="event">{{ event.title }}
    <p>{{ event.time }} on {{ event.date }} @ {{ event.location }}</p>
    <p>{{ event.description }}</p>
    </div>
</template>