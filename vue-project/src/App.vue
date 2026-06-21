<script>
export default {
  data() {
    return {
      vulns: [],
      newVuln: {},
      nextId: 1,
    };
  },
  methods: {
    submited() {
      this.newVuln.id = this.nextId++;
      this.newVuln.date = new Date().toLocaleDateString();
      this.vulns.push(this.newVuln);
      this.newVuln = {};
      w;
    },
  },
};
</script>

<template>
  <header>
    <img
      src="https://static.vecteezy.com/system/resources/previews/000/337/165/original/vector-server-icon.jpg"
      alt="image non trouvée"
      title="serveur"
      width="100"
    />
    <h1>Serveur spécialité ICY</h1>
  </header>
  <main>
    <section id="tableau">
      <h2>Table des failles</h2>
      <table id="table1">
        <thead id="entete">
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>IP Source</th>
            <th>Type</th>
            <th>Sévérité</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="vuln in vulns" :key="vuln.id">
            <td>{{ vuln.id }}</td>
            <td>{{ vuln.date }}</td>
            <td>{{ vuln.ipSource }}</td>
            <td>{{ vuln.type }}</td>
            <td>{{ vuln.severite }}</td>
          </tr>
        </tbody>
      </table>
    </section>
    <section id="formulaire">
      <h2>Ajouter une règle</h2>
      <form @submit.prevent="submited">
        <label for="port">Port :</label>
        <input v-model="newVuln.port" type="number" id="port" required />
        <br />
        <label for="ipsource">IP source :</label>
        <input
          v-model="newVuln.ipSource"
          type="number"
          id="ipsource"
          required
        />
        <br />
        <label for="type">Type :</label>
        <select v-model="newVuln.type" id="type">
          <option value="1">1</option>
          <option value="2">2</option>
        </select>
        <br />
        <label for="severite">Sévérité :</label>
        <select v-model="newVuln.severite" id="severite">
          <option value="1">1</option>
          <option value="2">2</option>
        </select>
        <br />
        <label for="action">Action :</label>
        <input v-model="newVuln.action" type="radio" id="action" name="radio" />
        <label for="action">autorisé :</label>
        <input v-model="newVuln.action" type="radio" id="non" name="radio" />
        <label for="non">bloqué :</label>
        <br />
        <button type="reset">Reset</button>
        <button type="submit">Envoyer</button>
      </form>
    </section>
    <section id="articles">
      <h2>Veille et documentation</h2>
      <article>
        <h3>Nouvelle faille détectée</h3>
        <p>Voici le texte de la faille</p>
        <a href="https://www.cert.ssi.gouv.fr/alerte/CERTFR-2026-ALE-004/"
          >lien de l'article du CERT</a
        >
      </article>
      <article>
        <h3>conseille de veille</h3>
        <p>penser à s'informer sur les nouveautés technologiques</p>
        <a
          href="https://tekkit.io/entreprises/tekkitio/le-guide-des-bonnes-pratiques-pour-sa-veille-informatique"
          >lien de l'article du CERT</a
        >
      </article>
    </section>
  </main>
</template>

<style>
body {
  font-family: Arial, Helvetica, sans-serif;
  margin: 0px;
  padding: auto;
  background-color: aquamarine;
}

main {
  padding: 5px;
  padding-left: 15%;
  padding-right: 15%;
  text-align: left;
}

header {
  background-color: white;
  display: flex;
  color: blue;
  padding: 10px;
  padding-top: 20px;
  justify-content: center;
}

table {
  border-collapse: collapse;

  th {
    border: 1px solid black;
  }
  td {
    border: 1px solid black;
  }
}

#entete {
  color: brown;
  background-color: aqua;
}

form {
  border: 2px solid black;
  padding: 10px;
  border-radius: 10px;
  label,
  input,
  select {
    margin: 5px;
  }
}

article {
  margin: 2px;
  border: 2px solid black;
  padding: 10px;
  border-radius: 10px;
}
</style>
