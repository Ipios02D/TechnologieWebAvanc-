<script>
export default {
  emits: ["ouvrir-popup"],
  props: {
    tache: {
      //Récupération de la tâche affichée
      id: Number,
      titre: String,
      description: String,
      statut: Number,
      priorite: Number,
      responsable: String,
    },
  },
  methods: {
    startDrag(evt) {
      //Initialisation du système de drag and drop
      evt.dataTransfer.dropEffect = "move";
      evt.dataTransfer.effectAllowed = "move";
      evt.dataTransfer.setData("tacheId", this.tache.id);
    },
  },
};
</script>
<template>
  <!--on crée une div qui est l'élément draggable-->
  <div
    class="tache"
    draggable="true"
    @dragstart="startDrag"
    @click="$emit('ouvrir-popup', tache)"
  >
    <!--Affichage des infos de la tâche-->
    <h3>{{ tache.titre || "Tâche" }}</h3>
    <p class="desc">{{ tache.description }}</p>
    <p class="responsable">Responsable : {{ tache.responsable }}</p>
    <p class="priorite" v-if="tache.priorite === 1">Priorité: Faible</p>
    <p class="priorite" v-else-if="tache.priorite === 2">Priorité: Moyenne</p>
    <p class="priorite" v-else>Priorité: Forte</p>
  </div>
</template>
<style scoped>
.tache {
  background: #ffffff;
  border-radius: 10px;
  padding: 10px 12px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: 0 2px 6px rgba(16, 24, 40, 0.04);
  margin: 0 0 8px 0;
  cursor: grab;
}
.tache:active {
  cursor: grabbing;
}
.tache h3 {
  margin: 0 0 6px 0;
  font-weight: 900;
  font-size: 1.5rem;
}
</style>
