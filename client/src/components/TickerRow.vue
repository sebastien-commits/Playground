<template>
  <div class="track">
    <div class="content" :style="{ animationDuration: duration + 's' }">
      <span
        v-for="(item, idx) in doubled"
        :key="idx"
        class="item"
      >
        {{ format(item) }}
        <span class="dot">•</span>
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  items: { type: Array, default: () => [] },
  format: { type: Function, required: true },
  duration: { type: Number, default: 22 }, // vitesse scroll
})

const doubled = computed(() => {
  // scroll infini : on duplique la liste
  const arr = Array.isArray(props.items) ? props.items : []
  return [...arr, ...arr]
})
</script>

<style scoped>
.track {
  overflow: hidden;
  white-space: nowrap;
}

.content {
  display: inline-block;
  white-space: nowrap;
  animation-name: move;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 22px;
  padding: 0 18px;
}

.dot {
  opacity: 0.9;
}

@keyframes move {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>
