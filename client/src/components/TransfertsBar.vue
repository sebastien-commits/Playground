<template>
  <div class="transferts-bar">
    <span class="label">TRANSFERTS</span>

    <div class="scroll">
      <span
        v-for="(item, index) in transferts"
        :key="index"
        class="transfer"
      >
        {{ item.text }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { fetchTransferts } from "../services/api";

const transferts = ref([]);

onMounted(async () => {
  const data = await fetchTransferts();
  transferts.value = data.transferts;
});
</script>

<style scoped>
.transferts-bar {
  background: #eab676;
  border-radius: 50px;
  padding: 14px 25px;
  display: flex;
  align-items: center;
  gap: 25px;
  overflow-x: auto;
  margin-top: 20px;
}

.label {
  font-weight: bold;
  margin-right: 10px;
}

.scroll {
  display: flex;
  gap: 15px;
}

.transfer {
  background: #f4cf9a;
  padding: 8px 16px;
  border-radius: 25px;
  font-weight: 500;
  white-space: nowrap;
}
</style>
