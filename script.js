// 1. La Data (Ta collection)
const tracks = [
    { 
        title: "Hard in da Paint",
        artist : "Waka Flocka Flame",
        year: 2010,
        description: "L'hymne national de la Trap. Intro légendaire.",
        audioFile: "waka-flocka-flame_waka-flocka-flame-hard-in-da-paint-new-2010.mp3"
    },
    { 
        title: "B.M.F. (Blowin' Money Fast)",
        artist : "Rick Ross feat. Styles P",
        year: 2010,
        description: "Le son qui a défini le luxe sombre.",
        audioFile: "9_Rick_Ross_-_B.M.F._Blowin_Money_Fast_feat._Styles_P_Produced_by_Lex_Luger_(mp3.pm).mp3"
    },
    { 
        title: "H.A.M.",
        artist : "Jay-Z & Kanye West",
        year: 2011,
        description: "Lex Luger arrive chez les rois du Hip-Hop.",
        audioFile: "Kanye_West_Jay-Z_-_HAM_Produced_by_Lex_Luger_ru_cors_one_ru_cors_one_(mp3.pm).mp3"
    },
    {
        title: "Round Here",
        artist : "L'A Capone",
        year: 2013,
        description: "Un classique de Chicago produit par Luger & Drill sombre. Prod iconique.",
        audioFile: "DJ_Bandz-L_A_Capone-Separate_Myself11-L_A_Capone-Round_Here.mp3"
    }
];

const trackssouthside = [
    { 
        title: "Crash Instrumental [ Prod By Southside ]",
        artist : "Key Glock",
        year: 2020,
        description: "Un classique moderne de la trap de Memphis produit par Southside.",
        audioFile: "Key Glock - Crash (Audio)_no_vocals_split_by_lalalai.mp3"
    },
    { 
        title: "On God Instrumental [ Prod By Southside &  DY Krazy ]",
        artist : "Gucci Mane",
        year: 2018,
        description: "Un son trap lourd et entraînant produit par Southside et DY Krazy.",
        audioFile: "Gucci Mane - On God Instrumental.mp3"
    },
    { 
        title: "It's Ok Instrumental [ Prod By Southside ]",
        artist : "Juicy J",
        year: 2016,
        description: "Un son trap lourd et entraînant produit par Southside.",
        audioFile: "It's Ok - Juicy J Instrumental [ Prod By Southside ].mp3"
    },
    {
        title: "Call Me Inky Instrumental [ Prod By Southside ]",
        artist : "Waka Flocka Flame",
        year: 2011,
        description: "Un son énergique et percutant produit par Southside.",
        audioFile: "Call Me Inky Instrumental real.mp3"
    }
    
    
];

// 2. La Logique (Le Moteur)
const container = document.getElementById('track-container');

// On boucle sur chaque son pour créer sa carte
tracks.forEach(track => {

    // Création du HTML pour chaque carte 
    // Nouvelle version simplifiée qui utilise le CSS
    const cardHTML = `
    <div class="track-card">
        <h2>${track.title}</h2>
        <h3>${track.artist}</h3>
        <p style="color: #666; font-size: 0.8rem;">${track.year}</p>

       <audio controls>
       <source src="${track.audioFile}" type="audio/mpeg">
       Votre navigateur ne supporte pas l'audio.
        
        <p style="font-style: italic; margin-top: 20px; color: #888; font-size: 0.9rem;">"${track.description}"</p>
    </div>
    `;

    // Injection dans le HTML
    container.innerHTML += cardHTML;

});

// Southside Conteiner 

const containersouthside = document.getElementById('southside-container');

// On boucle sur chaque son pour créer sa carte
trackssouthside.forEach(track => {

    // Création du HTML pour chaque carte 
    // Nouvelle version simplifiée qui utilise le CSS
    const cardHTML = `
    <div class="track-card">
        <h2>${track.title}</h2>
        <h3>${track.artist}</h3>
        <p style="color: #666; font-size: 0.8rem;">${track.year}</p>

       <audio controls>
       <source src="${track.audioFile}" type="audio/mpeg">
       Votre navigateur ne supporte pas l'audio.
        
        <p style="font-style: italic; margin-top: 20px; color: #888; font-size: 0.9rem;">"${track.description}"</p>
    </div>
    `;

    // Injection dans le HTML
    containersouthside.innerHTML += cardHTML;

});

// --- MODE DJ (Gestionnaire d'événements) ---
// On attend que le HTML soit bien chargé pour cibler les lecteurs
document.addEventListener('DOMContentLoaded', () => {
    // On sélectionne tous les lecteurs <audio> de la page
    const allAudios = document.querySelectorAll('audio');

    // Pour chaque lecteur...
    allAudios.forEach(audio => {
        // Quand on appuie sur "Play"...
        audio.addEventListener('play', () => {
            // On vérifie tous les autres lecteurs
            allAudios.forEach(otherAudio => {
                // Si ce n'est pas celui qui vient de se lancer, on le coupe
                if (otherAudio !== audio) {
                    otherAudio.pause();
                    otherAudio.currentTime = 0; // Optionnel : remet le son au début
                }
            });
        });
    });
});
