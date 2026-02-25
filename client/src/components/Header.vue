<template>
  <header class="topbar">
<div class="top-right">
  <router-link to="/">
    <img src="/logo-playground.png" alt="Playground" 
class="logo-img">
  </router-link>
</div>
    <div class="top-left">

      <!-- BANNIÈRE SCORES -->
      <div class="banner">
        <span class="label">SCORES</span>
        <div class="marquee">
          <div class="marquee__track">

            <div class="marquee__content">
              <template v-for="(game, index) in games" :key="index">
                <span class="item">
                  {{ game.homeTeam }} {{ game.homeScore }}–{{ game.awayScore }} {{ game.awayTeam }}
                </span>
                <span class="dot">&nbsp;•&nbsp;</span>
              </template>
            </div>

            <div class="marquee__content" aria-hidden="true">
              <template v-for="(game, index) in games" :key="'dup-' + index">
                <span class="item">
                  {{ game.homeTeam }} {{ game.homeScore }}–{{ game.awayScore }} {{ game.awayTeam }}
                </span>
                <span class="dot">&nbsp;•&nbsp;</span>
              </template>
            </div>

          </div>
        </div>
      </div>

      <!-- BANNIÈRE TRANSFERTS -->
      <div class="banner">
        <span class="label">TRANSFERTS</span>
        <div class="marquee">
          <div class="marquee__track marquee__track--slow">

            <div class="marquee__content">
              <template v-for="(item, index) in transferts" :key="index">
                <span class="item">
                  {{ item.text }}
                </span>
                <span class="dot">&nbsp;•&nbsp;</span>
              </template>
            </div>

            <div class="marquee__content" aria-hidden="true">
              <template v-for="(item, index) in transferts" :key="'dup-t-' + index">
                <span class="item">
                  {{ item.text }}
                </span>
                <span class="dot">&nbsp;•&nbsp;</span>
              </template>
            </div>

          </div>
        </div>
      </div>

      <nav class="menu">
        <button class="search-btn">🔍</button>
<router-link to="/actus">Actus</router-link>
<router-link to="/equipes">Équipes</router-link>
<router-link to="/calendrier">Calendrier</router-link>
<router-link to="/classement">Classement</router-link>      </nav>

    </div>
  </header>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { fetchScores, fetchTransferts } from "../services/api";

const games = ref([]);
const transferts = ref([]);

onMounted(async () => {
  const scoresData = await fetchScores();
  games.value = scoresData.games;

  const transfertsData = await fetchTransferts();
  transferts.value = transfertsData.transferts;
});
</script>
