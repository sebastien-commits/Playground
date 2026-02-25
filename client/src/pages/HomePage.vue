<template>
  <main class="page">
    <h1 class="title">NBA App</h1>

    <section class="pageTop">
      <div class="tickerBlock">
        <div class="tickerLabel">SCORES</div>
        <LiveTicker />
      </div>
    </section>

    <ScoresList />
    <TransfertsList />
    <ActusList />
  </main>
</template>

<script setup>
import LiveTicker from "../components/LiveTicker.vue"
import ScoresList from "../components/ScoresList.vue"
import TransfertsList from "../components/TransfertsList.vue"
import ActusList from "../components/ActusList.vue"
</script>

<style scoped>
.page {
  padding: 16px;
  font-family: system-ui, Arial, sans-serif;
}

.title {
  margin-bottom: 20px;
}

.pageTop {
  background: #ff9800;
  padding: 26px 0;
  margin-bottom: 30px;
}

.tickerBlock {
  width: min(1100px, 92vw);
  margin: 0 auto;
  display: flex;
  gap: 18px;
  align-items: center;
}

.tickerLabel {
  font-weight: 900;
  font-size: 22px;
  letter-spacing: 1px;
}
</style>
