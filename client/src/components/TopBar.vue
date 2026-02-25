<script setup>
import { onMounted, ref } from 'vue'
import { fetchScores, fetchTransferts } from '../services/api'
const scores = ref([])
const transferts = ref([])
const error = ref('')

onMounted(async () => {
  try {
;[scores.value, transferts.value] = await 
Promise.all([fetchScores(), fetchTransferts()])  } catch (e) {
    error.value = String(e?.message || e)
  }
})
</script>

<template>
  <div>
    <p v-if="error">{{ error }}</p>

    <div>
      <strong>SCORES</strong>
      <span v-for="g in scores" :key="g.id">
        &nbsp;•&nbsp;{{ g.home }} {{ g.homeScore }}–{{ g.awayScore }} {{ g.away }} ({{ g.status }})
      </span>
    </div>

    <div>
      <strong>TRANSFERTS</strong>
      <span v-for="t in transferts" :key="t.id">
        &nbsp;•&nbsp;{{ t.player }} → {{ t.to }}
      </span>
    </div>
  </div>
</template>

