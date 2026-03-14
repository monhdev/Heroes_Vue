<script setup>
import {ref, onMounted } from 'vue'
import { getCharacters } from '../services/services'
import Card from './CrearTarjetas.vue'


const chars = ref([])

onMounted ( async () => {

  chars.value = await getCharacters()
})




</script>

<template>

    <main>
    <h2>DBZ Fighters</h2>

  <section class="characters">

      <Card v-for="char in chars" :key="char.id" :info="char"
      @click="$router.push({ name: 'single', params: {charId: char.id }})" />
  </section>


  </main>

</template>

<style scoped>

.characters {
  display: grid;
  grid-template-columns: repeat( auto-fit, minmax(200px, 1fr));
  grid-template-rows: 1fr 1fr 1fr 1fr;
  gap: 1rem;
}

.character {
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 2px solid #ccc;
  border-radius: 8px;
  padding: 1rem;
}

.character img {
  max-height: 200px;
  width: auto;
  object-fit: contain;
}

@media (min-width: 1024px) {
  .new {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }

}
</style>
