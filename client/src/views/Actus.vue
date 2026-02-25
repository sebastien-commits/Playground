<script setup>
import { ref, onMounted } from 'vue'
import { getActus } from '../services/api'

const actus = ref([])
const error = ref('')

onMounted(async () => {
  try {
    actus.value = await getActus()
  } catch (e) {
    error.value = String(e?.message || e)
  }
})
</script>


<template>
  <div>
    <h1>Actus</h1>
<p v-if="error">{{ error }}</p>

    <div v-for="actu in actus" :key="actu._id">
      <h3>{{ actu.title }}</h3>
      <p>{{ actu.source }}</p>
      <hr />
    </div>

  </div>
</template>

