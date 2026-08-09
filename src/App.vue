<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useMessageStore } from './stores/message';
import { storeToRefs } from 'pinia';
const store = useMessageStore()
const {message} = storeToRefs(store)
</script>

<template>
  <div class="text-center fonr-sans text-gray-700 antialiased"> <!--ตัวอักษรดูหนา, เส้นขอบคมแข็ง-->
    <header>
      <div id="flashMessage" v-if="message">
        <h4>{{ message }}</h4>
      </div>
      <div class="wrapper">
        <nav>
          <RouterLink :to="{name: 'event-list-view'}">Home</RouterLink> |
          <RouterLink :to="{name: 'about' }">About</RouterLink>
        </nav>
      </div>
    </header>
    <RouterView/>
  </div>
</template>

<style scoped>
nav{
  padding: 30px;
}
nav a {
  font-weight: bold;
  color: #2c3e50;
}
nav a.router-link-exact-active{
  color: #42b983;
}
@keyframe yellowFade{
  from{
    background-color: yellow;
  }
  to{
    background-color:transparent;
  }
}
#flashMessage {
  animation:yellowFade 3s ease-in-out
}
</style>
