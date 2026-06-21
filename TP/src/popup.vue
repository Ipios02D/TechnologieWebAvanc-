<script>
export default {
  emits: ["fermerPopup"],
};
</script>
<template>
  <!--On crée une première div qui va prendre toute la page et crée l'effet fond légèrement opaque si on clique sur le fond cela ferme la popup-->
  <div class="fond-popup" @click="$emit('fermerPopup')">
    <!--Deuxième popup qui contient là le contenu voulu pour la popup via un slot, un bouton fermeture est ajouté en plus-->
    <div class="popup" @click.stop>
      <slot></slot>
      <button id="fermeture" @click="$emit('fermerPopup')">Fermer</button>
    </div>
  </div>
</template>
<style scoped>
.popup {
  width: min(560px, 100%);
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.22);
}
#fermeture {
  background: #faf0e6;
  color: #1f1f1f;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}
</style>
