<template>
  <div class="app-container text-white p-0">
    <div>
      <!-- Card Block -->
      <div class="card w-100 border-0" style="background-color: #1A1A1A;">
        <div class="card-body p-4">
          <h1 class="text-center fs-1 text-white">Adversary</h1>
         
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted , computed} from 'vue'



// Use your backend's correct URL/port
const socket = io('http://localhost:4000') 


onMounted(() => {
  document.body.style.backgroundColor = '#ffffff'
  
})
</script>

<style>
.app-container {
  width: 1280px;
  height: 800px;
  margin: 0 auto;
  background-color: #2d2d2d;
  display: grid;
  position: relative;
}


</style>
