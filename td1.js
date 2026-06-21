document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const tbody = document.querySelector("tbody");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const donneesFormulaire = {
      port: document.getElementById("port").value,
      ipSource: document.getElementById("ipsource").value,
      type: document.getElementById("type").value,
      severite: document.getElementById("severite").value,
      action: document.querySelector('input[name="radio"]:checked')?.id || "",
    };

    const nouvelleLigne = tbody.insertRow();
    const dateDuJour = new Date().toLocaleDateString("fr-FR");

    nouvelleLigne.insertCell().textContent = donneesFormulaire.port;
    nouvelleLigne.insertCell().textContent = dateDuJour;
    nouvelleLigne.insertCell().textContent = donneesFormulaire.ipSource;
    nouvelleLigne.insertCell().textContent = donneesFormulaire.type;
    nouvelleLigne.insertCell().textContent = donneesFormulaire.severite;

    alert("Vous avez soumis :" + JSON.stringify(donneesFormulaire, null, 2));
  });
});
