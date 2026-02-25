<template>
  <TickerRow :items="scores" />
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import TickerRow from "./TickerRow.vue";
import { apiGet } from "../services/api";

const scores = ref([]);
let timerId = null;

async function loadScores() {
  const data = await apiGet("/api/live-scores", "Erreur fetch live-scores");
  scores.value = Array.isArray(data) ? data : [];
}

onMounted(async () => {
  await loadScores();
  timerId = setInterval(loadScores, 30000);
});

onBeforeUnmount(() => {
  if (timerId) clearInterval(timerId);
});
</script>
