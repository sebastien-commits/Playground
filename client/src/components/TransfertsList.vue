<script setup>
import { onMounted, ref } from 'vue'
import { fetchTransferts } from '../services/api'
const transferts = ref([])
const loading = ref(true)
const error = ref('')

async function load() {
  try {
    loading.value = true
    error.value = ''
    transferts.value = await fetchTransferts()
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
    <h2>Transferts</h2>

    <p v-if="loading">Chargement…</p>
    <p v-else-if="error" style="color: crimson;">{{ error }}</p>

    <ul v-else>
      <li v-for="t in transferts" :key="t._id">
        <strong>{{ t.player }}</strong>
        — {{ t.fromTeam }} → {{ t.toTeam }}
        — {{ new Date(t.date).toLocaleDateString('fr-FR') }}
      </li>
    </ul>
  </section>
</template>
