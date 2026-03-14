<script setup>
import { onMounted, ref } from 'vue'
import { getCharacters } from '../services/services'

const chars = ref([])

const pers = ref({})

onMounted ( async () => { chars.value = await getCharacters()

pers.value = chars.value[personaje] })

const props = defineProps(['charId'])

const personajes = props.charId

const personaje = personajes-1

</script>

<template>


<section class="characters">

<div class="container"><div>

  <h1 class="nombre">{{ pers.name }}</h1>

  <div class="imagen">
  <img :src="pers.image" />
  <p> {{ pers.description }}</p>

</div>

  <p>{{ pers.deletedAt }}</p>
  <h4>Raza:</h4>
  <p>{{ pers.race }}</p>
  <h4>Género:</h4>
  <p>{{ pers.gender }}</p>
  <h4>ki:</h4>
  <p>{{ pers.ki }}</p>
  <h4>ki máximo:</h4>
  <p> {{ pers.maxKi }}</p>

</div>

</div>

</section>

</template>

<style scoped>
.nombre {
  font-size: 3rem;
  font-weight: bold;
  font-family: Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif;
  text-align: center;
}

.container {
  display: grid;
  grid-row: auto;
}

img {
  width: 30%;
  height: auto;
  display: grid;
  grid-template-rows: 1fr 1fr;
  justify-content: center;
}

h4 {font-weight: bold;}

</style>
