<script setup>
import { onMounted, ref } from 'vue'
import { getActus } from '../services/api'

const actus = ref([])
const loading = ref(true)
const error = ref('')

async function load() {
  try {
    loading.value = true
    error.value = ''
    actus.value = await getActus()
  } catch (e) {
    error.value = e?.message ?? 'Erreur inconnue'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <section>
    <h2>Actus</h2>

    <p v-if="loading">Chargement…</p>
    <p v-else-if="error" style="color: crimson;">{{ error }}</p>

    <ul v-else>
      <li v-for="(a, idx) in actus" :key="idx">
        <strong>{{ a.title }}</strong>
        <span v-if="a.source"> — {{ a.source }}</span>
      </li>
    </ul>
  </section>
</template>
