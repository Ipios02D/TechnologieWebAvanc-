<script>
import Colonne from "./Colonne.vue";
import CreaTache from "./CreaTache.vue";
import Popup from "./popup.vue";

export default {
  components: { Colonne, CreaTache, Popup },

  data() {
    return {
      colonnes: [
        { id: 1, titre: "À faire" },
        { id: 2, titre: "En cours" },
        { id: 3, titre: "Terminée" },
      ],
      taches: [], //Liste des tâches créées
      tachesFiltrees: null, //Listes des tâches après application d'un filtre sinon vide
      tacheOuverte: null, //Indique si une tâche est afficher en popup
      creationOuverte: false, //Indique sur le popup de création de tâche est ouvert
      reiniVisible: false, //Si un filtre est actif le bouton pour le réinitialiser est visible
      filtre: {
        //Catégories possible du filtre, par défaut vide
        responsable: "",
        priorite: "",
      },
    };
  },
  created() {
    //A l'ouverture du site, récupère les données du localStorage dans taches[]
    const tachesSauvegardees = localStorage.getItem("taches");
    if (tachesSauvegardees) {
      this.taches = JSON.parse(tachesSauvegardees);
    }
  },
  watch: {
    //A chaque modification de tahces[] on met à jour le localStorage
    taches: {
      handler(newTaches) {
        localStorage.setItem("taches", JSON.stringify(newTaches));
      },
      deep: true, //S'assure de récuperer les modifications faites des les composants enfants
    },
  },

  methods: {
    creerTache(tache) {
      //Après soumission d'une tâche on l'ajoute dans taches[]
      this.taches.push({
        id: this.taches.length + 1,
        titre: tache.titre,
        description: tache.description,
        statut: tache.statut,
        priorite: tache.priorite,
        responsable: tache.responsable,
      });
      this.creationOuverte = false; //On ferme la popup de création de tâche
    },
    ouvrirPopup(tache) {
      this.tacheOuverte = tache;
    },
    fermerPopup() {
      this.tacheOuverte = null;
    },
    ouvrirCreation() {
      this.creationOuverte = true;
    },
    fermerCreation() {
      this.creationOuverte = false;
    },
    supprTache(tache) {
      this.taches.splice(this.taches.indexOf(tache), 1);
    },
    deplacerTache({ tacheId, colonneId }) {
      //Permet de changer le statut d'une tâche déplacer dans une autre colonne
      const tache = this.taches.find((t) => t.id === tacheId);
      if (tache) tache.statut = colonneId;
    },
    filtrerTaches() {
      //Parcours les tâches et les ajoute à tachesFiltrees si elles correspondent au filtre
      this.reiniVisible = true;
      this.tachesFiltrees = [];
      for (const tache of this.taches) {
        if (
          (tache.responsable === this.filtre.responsable ||
            this.filtre.responsable === "") &&
          (tache.priorite == this.filtre.priorite ||
            this.filtre.priorite === "")
        ) {
          this.tachesFiltrees.push(tache);
        }
      }
    },
    reinitialiserFiltre() {
      //Vide le filtre et disparait
      this.filtre.responsable = "";
      this.filtre.priorite = "";
      this.tachesFiltrees = null;
      this.reiniVisible = false;
    },
  },
};
</script>

<template>
  <div id="gestionnaire">
    <!--Filtre applicable sur les tâches en fonction du responsable et/ou de la
    priorité-->
    <div class="filtre">
      <select v-model="filtre.responsable">
        <option value="" disabled hidden selected>responsable</option>
        //règle l'affichage par défaut //Récupère les responsables qui existent
        dans les tâches tout en évitant les doublons
        <option
          v-for="respo in new Set(taches.map((t) => t.responsable))"
          :key="respo"
          :value="respo"
        >
          {{ respo }}
        </option>
      </select>
      <select v-model="filtre.priorite">
        <option value="" disabled hidden selected>priorité</option>
        <!--règle l'affichage par défaut-->
        <option value="1">Faible</option>
        <option value="2">Moyenne</option>
        <option value="3">Forte</option>
      </select>
      <button id="filtrer" @click="filtrerTaches">Filtrer</button>
      <button
        id="reinitialiser"
        v-show="reiniVisible"
        @click="reinitialiserFiltre"
      >
        Réinitialiser
      </button>
    </div>

    <!--Affichage des colonnes qui contiendront les tâches ou la liste des
    tâchees filtrées si un filtre est appliqué-->
    <div class="colonnes">
      <Colonne
        v-for="colonne in colonnes"
        :key="colonne.id"
        :colonne="colonne"
        :taches="
          tachesFiltrees !== null
            ? tachesFiltrees.filter((tache) => tache.statut === colonne.id)
            : taches.filter((tache) => tache.statut === colonne.id)
        "
        @ouvrir-popup="ouvrirPopup"
        @deposer-tache="deplacerTache"
      />
    </div>

    <!--Bouton pour la création de tâche, on utilise une popup avec slot-->
    <button class="btn-ajout" type="button" @click="ouvrirCreation">+</button>

    <Popup v-if="creationOuverte" :ouvert="true" @fermer-popup="fermerCreation">
      <CreaTache @creerTache="creerTache" />
    </Popup>

    <!--Affichage d'une popup de tâche, on peut modifier directement ses
    informations-->
    <Popup
      v-if="tacheOuverte"
      :tache="tacheOuverte"
      :ouvert="true"
      @fermer-popup="fermerPopup"
    >
      <!--Le v-model permet la modification dynnamique-->
      <p>Titre : <input v-model="tacheOuverte.titre" /></p>
      <p>Descritpion : <input v-model="tacheOuverte.description" /></p>
      <p>
        Statut :
        <select v-model.number="tacheOuverte.statut">
          <option :value="1">À faire</option>
          <option :value="2">En cours</option>
          <option :value="3">Terminée</option>
        </select>
      </p>
      <p>Responsable : <input v-model="tacheOuverte.responsable" /></p>
      <p>
        Priorité :
        <select v-model.number="tacheOuverte.priorite">
          <option :value="1">Faible</option>
          <option :value="2">Moyenne</option>
          <option :value="3">Forte</option>
        </select>
      </p>
      <button id="supprimer" @click="(supprTache(tacheOuverte), fermerPopup())">
        Supprimer
      </button>
    </Popup>
  </div>
</template>
<style scoped>
#gestionnaire {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  margin: 20px;
  position: relative;
  padding-bottom: 80px;
}
.colonnes {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  padding: 12px 0;
  overflow-x: auto;
}

h1 {
  margin: 12px 0;
}

.btn-ajout {
  background: #70ff6b;
  position: absolute;
  right: 20px;
  bottom: 20px;
  width: 54px;
  height: 54px;
  border: none;
  border-radius: 50%;
  color: #ffffff;
  font-size: 2rem;
  line-height: 1;
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.18);
  cursor: pointer;
}

.fond-popup {
  position: fixed;
  inset: 0;
  background: rgba(17, 24, 39, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
}

.popup-creation {
  width: min(560px, 100%);
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.22);
}
#supprimer {
  background: #ff4d4f;
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}
.filtre {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
  background: #faf0e6;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 6px 18px rgba(16, 24, 40, 0.06);
  margin-bottom: 20px;
}

.filtre select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #e0d0c0;
  border-radius: 8px;
  background: #ffffff;
  color: #1f1f1f;
  font-family: "Cormorant Garamond", serif;
  font-size: 1rem;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%231f1f1f' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
}

.filtre select:focus {
  outline: none;
  border-color: #1f1f1f;
}

#filtrer,
#reinitialiser {
  width: 100%;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  font-family: "Cormorant Garamond", serif;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

#filtrer {
  background: #6b6060;
  color: #ffffff;
}

#reinitialiser {
  background: #e0d0c0;
  color: #1f1f1f;
}

#filtrer:hover,
#reinitialiser:hover {
  opacity: 0.8;
}
</style>
