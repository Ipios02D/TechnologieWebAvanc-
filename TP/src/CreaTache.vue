<script>
export default {
  emits: ["creerTache"],
  data() {
    return {
      tache: {
        //Tâche temporaire qui sera envoyé au gestionnaire pour ajouté une vrai tâche
        titre: "",
        description: "",
        statut: 1,
        priorite: 2,
        responsable: "",
      },
      titreRequis: false,
      descripRequis: false,
      responsableRequis: false,
    };
  },
  methods: {
    soumettre() {
      //Sers à la vérification des champs obligatoires
      if (this.tache.titre === "" || this.tache.titre === " ") {
        this.titreRequis = true;
        return;
      }
      if (this.tache.description === "" || this.tache.description === " ") {
        this.descripRequis = true;
        return;
      }
      if (this.tache.responsable === "" || this.tache.responsable === " ") {
        this.responsableRequis = true;
        return;
      }
      this.titreRequis = false;
      this.descripRequis = false;
      this.responsableRequis = false;
      this.$emit("creerTache", this.tache);
    },
  },
};
</script>
<template>
  <div class="crea-tache">
    <h1>Création de Tâche</h1>
    <input v-model="tache.titre" placeholder="Titre de la tâche" />
    <input v-model="tache.description" placeholder="Description de la tâche" />
    <select v-model.number="tache.statut">
      <option :value="1">À faire</option>
      <option :value="2">En cours</option>
      <option :value="3">Terminée</option>
    </select>
    <select v-model.number="tache.priorite">
      <option :value="1">Faible</option>
      <option :value="2">Moyenne</option>
      <option :value="3">Forte</option>
    </select>
    <input v-model="tache.responsable" placeholder="Responsable" />
    <button id="ajouter" @click="soumettre()">Créer Tâche</button>
    <p v-if="titreRequis">Un titre est requis</p>
    <p v-if="descripRequis">Une description est requise</p>
    <p v-if="responsableRequis">Un responsable est requis</p>
  </div>
</template>
<style scoped>
.crea-tache {
  display: flex;
  flex-direction: column;
  gap: 12px;
  line-height: 1.6;
}

.crea-tache p {
  margin: 0;
}
#ajouter {
  background: #70ff6b;
  color: #1f1f1f;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}
</style>
