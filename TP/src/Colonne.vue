<script>
import Tache from "./Tache.vue";

export default {
  components: { Tache },
  emits: ["ouvrir-popup", "deposer-tache"],
  props: {
    colonne: {
      //Récupération des infos de la colonne actuel
      id: Number,
      titre: String,
    },
    taches: [
      //Récupération des tâches de cette colonne
      {
        id: Number,
        titre: String,
        description: String,
        statut: Number,
      },
    ],
  },
  data() {
    return {
      survol: false, //Indique si une tâche est en train de survolé la colonne afin de changer son css au survol
    };
  },
  computed: {
    nbTacheColonne() {
      //Renvoie le nombre de tâche dans la colonne
      return this.taches.filter((tache) => tache.statut === this.colonne.id)
        .length;
    },
  },
  methods: {
    onDragOver(event) {
      //vérifie si une tache survole la colonne
      event.preventDefault();
      this.survol = true;
    },
    onDragLeave() {
      //a la fin d'un survol on remet la variable à false
      this.survol = false;
    },
    onDrop(event) {
      //Si une tache est laché dans la colonne on récupère son id et on change son statut pour l'affecter à la colonne
      this.survol = false;
      const tacheId = Number(event.dataTransfer.getData("tacheId"));
      this.$emit("deposer-tache", { tacheId, colonneId: this.colonne.id });
    },
  },
};
</script>
<template>
  <!--On utilise des propriétés de html 5 pour le drag and drop-->
  <div
    class="colonne"
    :class="{ survol }"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="onDrop"
  >
    <!--On affiche le titre de la colonne et le nombre de tâche qu'elle contient-->
    <h2>{{ colonne.titre }} : {{ nbTacheColonne }}</h2>
    <!-- maintenant on affiche les tâches de la colonne-->
    <Tache
      v-for="tache in taches"
      :key="tache.id"
      :tache="tache"
      @ouvrir-popup="$emit('ouvrir-popup', $event)"
    />
  </div>
</template>
<style scoped>
.colonne {
  background: #faf0e6;
  padding: 16px;
  border-radius: 12px;
  flex: 1 1 300px;
  min-width: 200px;
  min-height: 400px;
  box-shadow: 0 6px 18px rgba(16, 24, 40, 0.06);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition:
    background 0.2s,
    outline 0.2s;
}
.colonne.survol {
  background: #f0e0d0;
  outline: 2px dashed #1f1f1f;
}

.colonne h2 {
  margin: 0 0 8px 0;
  font-size: 1.1rem;
}
</style>
