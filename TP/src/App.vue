<script>
import Gestionnaire from "./Gestionnaire.vue";

export default {
  components: { Gestionnaire },
};
</script>

<template>
  <h1>Gestionnaire de tâches</h1>
  <br />
  <Gestionnaire />
  <!--Affichage du tableau des tâches-->
</template>

<style>
/* import de la police pour les titres */
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&display=swap");

body {
  margin: 20;
  background: #faf0e6;
  color: #1f1f1f;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
}
</style>
