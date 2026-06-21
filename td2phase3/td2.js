const champRecherche = document.getElementById("recherche");
const catalogue = document.getElementById("catalogue");
const msgVide = document.getElementById("msgVide");

champRecherche.addEventListener("input", function () {
  const terme = champRecherche.value.toLowerCase();
  const articles = catalogue.querySelectorAll("article");
  let nbVisibles = 0;

  articles.forEach(function (article) {
    const titre = article.querySelector("h3").textContent.toLowerCase();
    if (titre.includes(terme)) {
      article.style.display = "block";
      nbVisibles++;
    } else {
      article.style.display = "none";
    }
  });
  msgVide.style.display = nbVisibles === 0 ? "block" : "none";
});

const form = document.getElementById("formAjout");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const image = document.getElementById("image").value.trim();
  const description = document.getElementById("description").value.trim();
  const prix = document.getElementById("prix").value.trim();
  const statut = document.getElementById("statut").value;
  const article = document.createElement("article");

  const Statut = {
    stock: { classe: "stock", label: "En stock" },
    promotion: { classe: "promotion", label: "En promotion" },
    rupture: { classe: "rupture", label: "En rupture" },
  };
  const { classe, label } = Statut[statut];

  if (nom === "" || description === "" || prix === "") {
    alert("Merci de remplir le nom, la description et le prix.");
    return;
  }

  const srcImage = image;

  article.innerHTML =
    '<img src="' +
    srcImage +
    '" alt="' +
    nom +
    '" width="100" />' +
    "<h3>" +
    nom +
    "</h3>" +
    '<p class="description">' +
    description +
    "</p>" +
    "<p>" +
    prix +
    "</p>" +
    '<p class="' +
    classe +
    '">' +
    label +
    "</p>";

  catalogue.appendChild(article);

  form.reset();
});
