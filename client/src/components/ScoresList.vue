<template>
  <div class="scores-bar">
    <span class="label">SCORES</span>

    <div class="scroll">
      <span
        v-for="game in games"
        :key="game.homeTeam + game.awayTeam"
        class="game"
      >
        {{ game.homeTeam }} {{ game.homeScore }}
        –
        {{ game.awayScore }} {{ game.awayTeam }}
        ({{ game.gameStatus }})
      </span>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { fetchScores } from "../services/api";

const games = ref([]);

onMounted(async () => {
  const data = await fetchScores();
  games.value = data.games;
});
</script>

<style scoped>
.scores-bar {
  background: #f4c37a;
  border-radius: 50px;
  padding: 14px 25px;
  display: flex;
  align-items: center;
  gap: 25px;
  overflow-x: auto;
}

.label {
  font-weight: bold;
  margin-right: 10px;
}

.scroll {
  display: flex;
  gap: 15px;
}

.game {
  background: #f7d39d;
  padding: 8px 16px;
  border-radius: 25px;
  font-weight: 500;
  white-space: nowrap;
}
</style>
