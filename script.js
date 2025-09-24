//  date de lancement
const dateLancement = new Date("septembre 28, 2025 12:30:00").getTime();

// le conteneur du minuteur
const minuteurDiv = document.querySelector(".minuteur");

// Mettre à jour le compteur toutes les secondes
const interval = setInterval(() => {
  const maintenant = new Date().getTime();
  const distance = dateLancement - maintenant;

  // Calcul des jours, heures, minutes et secondes
  const jours = Math.floor(distance / (1000 * 60 * 60 * 24));
  const heures = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const secondes = Math.floor((distance % (1000 * 60)) / 1000);

  // Afficher le résultat
  minuteurDiv.innerHTML = `
    <h2>Dépêche il reste :</h2>
    <p>${jours}j ${heures}h ${minutes}m ${secondes}s</p>
  `;

  // Quand la date est atteinte
  if (distance < 0) {
    clearInterval(interval);
    minuteurDiv.innerHTML = "<p>Le site est maintenant disponible ! 🎉</p>";
  }
}, 1000);
