<template>
  <div>
    <!-- SCORES -->
    <div class="banner">
      <span class="label">SCORES</span>

      <div class="marquee">
        <div class="marquee__track" :style="trackStyle">
          <div class="marquee__content">
            <template v-for="(s, idx) in scores" :key="`s1-${idx}`">
              <span class="item">
                <img v-if="s.awayTeamId" class="team-logo" :src="teamLogo(s.awayTeamId)" :alt="s.awayTeam" />
                <span>{{ s.awayTeam }}</span>

                <span>{{ s.awayScore }}–{{ s.homeScore }}</span>

                <span>{{ s.homeTeam }}</span>
                <img v-if="s.homeTeamId" class="team-logo" :src="teamLogo(s.homeTeamId)" :alt="s.homeTeam" />
              </span>

              <span v-if="idx !== scores.length - 1" class="dot" aria-hidden="true">•</span>
            </template>
          </div>

          <!-- duplication pour boucle infinie -->
          <div class="marquee__content" aria-hidden="true">
            <template v-for="(s, idx) in scores" :key="`s2-${idx}`">
              <span class="item">
                <img v-if="s.awayTeamId" class="team-logo" :src="teamLogo(s.awayTeamId)" :alt="s.awayTeam" />
                <span>{{ s.awayTeam }}</span>

                <span>{{ s.awayScore }}–{{ s.homeScore }}</span>

                <span>{{ s.homeTeam }}</span>
                <img v-if="s.homeTeamId" class="team-logo" :src="teamLogo(s.homeTeamId)" :alt="s.homeTeam" />
              </span>

              <span v-if="idx !== scores.length - 1" class="dot" aria-hidden="true">•</span>
            </template>
          </div>
        </div>
      </div>
    </div>

    <!-- TRANSFERTS -->
    <div class="banner">
      <span class="label">TRANSFERTS</span>

      <div class="marquee">
        <div class="marquee__track" :style="trackStyle">
          <div class="marquee__content">
            <template v-for="(t, idx) in transferts" :key="`t1-${idx}`">
              <span class="item">
                <span>{{ t.text }}</span>
              </span>
              <span v-if="idx !== transferts.length - 1" class="dot" aria-hidden="true">•</span>
            </template>
          </div>

          <div class="marquee__content" aria-hidden="true">
            <template v-for="(t, idx) in transferts" :key="`t2-${idx}`">
              <span class="item">
                <span>{{ t.text }}</span>
              </span>
              <span v-if="idx !== transferts.length - 1" class="dot" aria-hidden="true">•</span>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'

const scores = ref([])
const transferts = ref([{ text: 'Chargement...' }])

function teamLogo(teamId) {
  // Logos officiels NBA (SVG)
  return `https://cdn.nba.com/logos/nba/${teamId}/global/L/logo.svg`
}

async function loadScores() {
  try {
    const r = await fetch('/api/scores')
    const data = await r.json()
    const games = data?.games || []

    // Si tu veux filtrer uniquement "final" etc tu peux ici
    scores.value = games.map(g => ({
      homeTeam: g.homeTeam,
      awayTeam: g.awayTeam,
      homeScore: g.homeScore,
      awayScore: g.awayScore,
      homeTeamId: g.homeTeamId,
      awayTeamId: g.awayTeamId,
      gameStatus: g.gameStatus
    }))
  } catch (e) {
    scores.value = [{ awayTeam: 'API', awayScore: '?', homeScore: '?', homeTeam: 'OFF' }]
  }
}

async function loadTransferts() {
  try {
    const r = await fetch('/api/transferts')
    const data = await r.json()
    transferts.value = data?.transferts?.length ? data.transferts : [{ text: 'Aucun transfert en cours' }]
  } catch (e) {
    transferts.value = [{ text: 'Transferts indisponibles' }]
  }
}

// Ajuste vitesse (plus tu mets bas, plus ça défile vite)
const trackStyle = computed(() => ({
  '--marquee-duration': '25s',
  '--marquee-distance': '50%'
}))

let timer = null
onMounted(async () => {
  await loadScores()
  await loadTransferts()

  // refresh “temps réel”
  timer = setInterval(() => {
    loadScores()
    loadTransferts()
  }, 30000) // 30s
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
/* IMPORTANT: ton CSS final est dans src/style.css (le gros code github).
   Ici on ne met rien pour éviter les conflits. */
</style>
