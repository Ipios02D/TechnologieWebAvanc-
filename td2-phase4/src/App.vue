<script>
export default {
  name: "TD2",
  data() {
    return {
      recherche: "",
      statuts: {
        stock: { classe: "stock", label: "En stock" },
        promotion: { classe: "promotion", label: "En promotion" },
        rupture: { classe: "rupture", label: "En rupture" },
      },
      produits: [
        {
          nom: "Casque JBL Tune 770 NC Noir",
          image:
            "https://boulanger.scene7.com/is/image/Boulanger/6925281974526_h_f_l_0?wid=388&hei=388&resMode=sharp2&op_usm=1.75,0.3,2,0&fmt=png-alpha",
          description:
            "Casque sans fil avec réduction de bruit active et autonomie de 70 heures.",
          prix: "87,78€",
          statut: "promotion",
        },
        {
          nom: "Casque JBL Tune 720BT Blanc",
          image:
            "https://boulanger.scene7.com/is/image/Boulanger/6925281967078_h_f_l_0?wid=1354&hei=1354&resMode=sharp2&op_usm=1.75,0.3,2,0&fmt=png-alpha",
          description: "Casque sans fil pliable et autonomie de 76 heures.",
          prix: "60,87€",
          statut: "stock",
        },
        {
          nom: "Casque JBL Junior 320 filaire Violet",
          image:
            "https://boulanger.scene7.com/is/image/Boulanger/1200130015854_h_f_l_0?wid=388&hei=388&resMode=sharp2&op_usm=1.75,0.3,2,0&fmt=png-alpha",
          description: "Casque filaire pliable pour les enfants",
          prix: "16,99€",
          statut: "rupture",
        },
      ],
      nouveauProduit: {
        nom: "",
        image: "",
        description: "",
        prix: "",
        statut: "stock",
      },
    };
  },
  computed: {
    produitsFiltres() {
      const terme = this.recherche.toLowerCase();
      return this.produits.filter((produit) =>
        produit.nom.toLowerCase().includes(terme),
      );
    },
  },
  methods: {
    ajouterProduit() {
      const { nom, description, prix } = this.nouveauProduit;

      if (
        nom.trim() === "" ||
        description.trim() === "" ||
        prix.trim() === ""
      ) {
        alert("Merci de remplir le nom, la description et le prix.");
        return;
      }

      this.produits.push({ ...this.nouveauProduit });

      this.nouveauProduit = {
        nom: "",
        image: "",
        description: "",
        prix: "",
        statut: "stock",
      };
    },
  },
};
</script>

<template>
  <div>
    <nav>
      <ul>
        <li><a href="#accueil">Accueil</a></li>
        <li><a href="#catalogue">Catalogue</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>

    <main>
      <h1 id="accueil">Catalogue</h1>
      <p>Recherche :</p>
      <input
        id="recherche"
        v-model="recherche"
        type="search"
        placeholder="Nom du produit..."
      />

      <section id="catalogue">
        <article v-for="(produit, index) in produitsFiltres" :key="index">
          <img :src="produit.image" :alt="produit.nom" width="100" />
          <h3>{{ produit.nom }}</h3>
          <p class="description">{{ produit.description }}</p>
          <p>{{ produit.prix }}</p>
          <p :class="statuts[produit.statut].classe">
            {{ statuts[produit.statut].label }}
          </p>
        </article>
      </section>

      <p id="msgVide" v-show="produitsFiltres.length === 0">
        Aucun produit ne correspond à votre recherche.
      </p>

      <form id="formAjout" @submit.prevent="ajouterProduit">
        <input
          id="nom"
          v-model="nouveauProduit.nom"
          type="text"
          placeholder="Nom de l'article"
        />
        <input
          id="image"
          v-model="nouveauProduit.image"
          type="text"
          placeholder="Lien de l'image"
        />
        <input
          id="description"
          v-model="nouveauProduit.description"
          type="text"
          placeholder="Description"
        />
        <input
          id="prix"
          v-model="nouveauProduit.prix"
          type="text"
          placeholder="Prix"
        />
        <select id="statut" v-model="nouveauProduit.statut">
          <option value="stock">En stock</option>
          <option value="promotion">En promotion</option>
          <option value="rupture">En rupture</option>
        </select>
        <button type="submit">Ajouter</button>
      </form>
    </main>

    <footer id="contact">
      <h2>Contact</h2>
      <p>tel : 01 22 33 44 55</p>
    </footer>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}
nav {
  position: sticky;
  top: 0;
  width: 100%;
}
nav ul {
  overflow: hidden;
  list-style-type: none;
  background-color: #2e258c;
  margin: 0;
  padding: 0;
}

nav ul li {
  float: left;
}

nav ul li a {
  display: block;
  color: white;
  text-align: center;
  padding: 14px 16px;
  text-decoration: none;
}

nav ul li a:hover {
  background-color: #231f52;
}

main {
  padding-top: 50px;
  padding: 10px;
  background-color: rgb(232, 236, 240);
  min-height: 800px;
}

section {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

article {
  padding: 10px;
  margin: 10px;
  border-radius: 20px;
  background-color: #ffffff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

footer {
  background-color: #2e258c;
  color: #ffffff;
}
footer h2 {
  margin: 0;
}

.promotion {
  background-color: #ffff00;
  border-radius: 20px;
  padding: 8px;
  text-align: center;
}
.stock {
  background-color: #00ff00;
  border-radius: 20px;
  padding: 8px;
  text-align: center;
}
.rupture {
  background-color: #ff0000;
  border-radius: 20px;
  padding: 8px;
  text-align: center;
}
.description {
  height: 50px;
}

form {
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  margin-top: 24px;
  max-width: 500px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
</style>
