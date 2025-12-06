/*
    script.js
    - Récupère le bouton par son id 'monBouton'
    - Au clic : bascule la classe CSS `mode-sombre` sur le <body>
    - `mode-sombre` est définie dans `index.html` (couleur de fond + couleur du texte)
    - Affiche une alerte pour confirmer l'action
*/

const leBouton = document.getElementById('monBouton');

// Si le bouton existe, on attache un gestionnaire d'événement 'click'.
// (Le code suppose que `leBouton` est trouvé — on n'ajoute pas d'autre vérification
// pour ne pas modifier la logique existante.)
leBouton.addEventListener('click', function () {
    // Basculer la classe CSS `mode-sombre` sur la balise <body>
    // Cela permet de gérer l'apparence via CSS plutôt que des styles inline.
    document.body.classList.toggle('mode-sombre');

    
});