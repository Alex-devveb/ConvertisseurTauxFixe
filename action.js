//  On definit le taux de change fixes par rapport à l'euro
const tauxDeChange = {
  USD: 1.1,
  GBP: 0.85,
  JPY: 160,
};

// On récupere les éléments HTML
const montantInput = document.getElementById("montant");
const deviseSelect = document.getElementById("devise");
const resultatSpan = document.getElementById("resultat");
const boutonConvertir = document.getElementById("convertir");

// écouteur dévenement sur le bouton
boutonConvertir.addEventListener("click", () => {
  // on récupère les valeurs
  const montant = parseFloat(montantInput.value);
  const devise = deviseSelect.value;

  // Vérification si le montant est un nombre valide
  if (isNaN(montant) || montant <= 0) {
    resultatSpan.textContent = "il faut ecrire un nombre";
    return;
  }

  // Calcul de la conversion
  const taux = tauxDeChange[devise];
  const montantConverti = montant * taux;

  // Affichage du résultat
  resultatSpan.textContent = `${montantConverti.toFixed(2)} ${devise}`;
});
