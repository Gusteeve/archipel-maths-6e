/**
 * ============================================================================
 * CORE/CONFIG.JS — Configuration, Registre des 19 Îles et Catalogue Naval
 * ============================================================================
 */
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwla1cfuFKyw3m8Gdbwznpz39FmAAWT5KTmek7EiIQVYwBm32wDJ5k7vUH8gz_Pv2fp/exec";

// Registre global alimenté par ile1.js à ile19.js
window.ISLANDS_DATA = {};

// Objet principal de l'application (enrichi par sync.js, map.js, quiz.js, modals.js)
window.App = {
  roster: [],
  pilotage: { 1: true, 2: true },
  currentUser: null,
  pinBuffer: '',
  syncQueue: [],
  pollTimer: null,
  session: null,
  currentIslandId: null,
  profPreviewAll: false,
  _selectedChoice: null,
  _interactiveVal: null,
  _questionStartMs: 0,
  _fastClickWarned: false,
  _pendingLifebuoyVerdict: null
};

// Icône vectorielle unifiée de pièce d'or (Doublon d'or)
window.coinSvg = function(size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="vertical-align:-3px; display:inline-block;" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="#F59E0B" stroke="#78350F" stroke-width="1.8"/>
    <circle cx="12" cy="12" r="7.5" fill="#FBBF24" stroke="#FEF08A" stroke-width="1.2"/>
    <polygon points="12,6.8 13.5,10.2 17.2,10.5 14.4,12.9 15.2,16.5 12,14.6 8.8,16.5 9.6,12.9 6.8,10.5 10.5,10.2" fill="#FFFBEB"/>
  </svg>`;
};

// Catalogue du Chantier Naval (navires déblocables avec les Doublons d'or)
window.SHIPS_CATALOG = [
  { id: 'chaloupe',  name: "Chaloupe d'Apprenti",     cost: 0,  desc: "Coque en bois léger et voile blanche de départ." },
  { id: 'caravelle', name: "Caravelle des Alizés",     cost: 10, desc: "Double voilure bleu lagon et fanion doré." },
  { id: 'galion',    name: "Galion Royal Doré",       cost: 25, desc: "Coque acajou bordée d'or, trois voiles et pavillon pourpre." },
  { id: 'amiral',    name: "Vaisseau Amiral Étoilé",  cost: 45, desc: "Navire amiral bleu nuit et or avec halo lumineux." }
];

// Métadonnées des 19 îles de la progression annuelle 6ème
window.ISLANDS_META = [
  { id: 1,  period: "Période 1", biome: 1, title: "Nombres entiers et décimaux (1/2)", short: "1. Décimaux (1/2)", x: 115, y: 630, desc: "Grands nombres, rang des chiffres, dixièmes/centièmes/millièmes, écritures mixtes et fractions décimales." },
  { id: 2,  period: "Période 1", biome: 1, title: "Droites, segments et médiatrices", short: "2. Droites & Médiatrices", x: 255, y: 545, desc: "Notations [AB], (AB), [AB), appartenance ∈/∉, parallèles, perpendiculaires et médiatrice." },
  { id: 3,  period: "Période 1", biome: 1, title: "Opérations (+, −, ×) et ordres de grandeur", short: "3. Opérations", x: 155, y: 410, desc: "Vocabulaire opératoire, priorités avec parenthèses, calcul posé et contrôle par ordre de grandeur." },
  { id: 4,  period: "Période 1", biome: 1, title: "Distances, cercles et disques", short: "4. Cercles & Disques", x: 325, y: 360, desc: "Centre, rayon, diamètre, corde, distinction cercle/disque et ensembles de points." },
  { id: 5,  period: "Période 2", biome: 2, title: "Les angles et la bissectrice", short: "5. Angles", x: 215, y: 215, desc: "Nature des angles, mesure au rapporteur, bissectrice, angles supplémentaires et opposés." },
  { id: 6,  period: "Période 2", biome: 2, title: "Nombres entiers et décimaux (2/2)", short: "6. Décimaux (2/2)", x: 395, y: 155, desc: "Demi-droite graduée, comparaison, encadrement, intercalation et arrondis." },
  { id: 7,  period: "Période 2", biome: 2, title: "Division euclidienne, division décimale et durées", short: "7. Divisions & Durées", x: 545, y: 265, desc: "Critères de divisibilité, division euclidienne/décimale et conversions de durées." },
  { id: 8,  period: "Période 2", biome: 2, title: "Quadrilatères particuliers", short: "8. Quadrilatères", x: 485, y: 445, desc: "Propriétés des côtés, angles et diagonales du rectangle, losange et carré." },
  { id: 9,  period: "Période 3", biome: 3, title: "Les fractions (1/2) : partage et repérage", short: "9. Fractions (1/2)", x: 435, y: 625, desc: "Sens de la fraction, vocabulaire, placement sur une demi-droite graduée." },
  { id: 10, period: "Période 3", biome: 3, title: "Les triangles et cercle circonscrit", short: "10. Triangles", x: 625, y: 640, desc: "Triangles particuliers, constructions, somme des angles (180°) et cercle circonscrit." },
  { id: 11, period: "Période 3", biome: 3, title: "Proportionnalité et échelles", short: "11. Proportionnalité", x: 695, y: 480, desc: "Retour à l'unité, linéarité, tableaux et problèmes d'échelles." },
  { id: 12, period: "Période 3", biome: 3, title: "Périmètres de polygones et du cercle", short: "12. Périmètres", x: 675, y: 310, desc: "Comparaison géométrique, périmètre d'un polygone et longueur d'un cercle." },
  { id: 13, period: "Période 4", biome: 4, title: "Symétrie axiale", short: "13. Symétrie axiale", x: 645, y: 135, desc: "Construction du symétrique sur quadrillage et sur papier uni, conservation." },
  { id: 14, period: "Période 4", biome: 4, title: "Les fractions (2/2) : opérations", short: "14. Fractions (2/2)", x: 835, y: 165, desc: "Fractions égales, addition de fractions et prendre une fraction d'une quantité." },
  { id: 15, period: "Période 4", biome: 4, title: "Pourcentages", short: "15. Pourcentages", x: 865, y: 335, desc: "Lien avec la proportionnalité et calcul de pourcentages usuels." },
  { id: 16, period: "Période 4", biome: 4, title: "Aires de figures usuelles", short: "16. Aires", x: 875, y: 500, desc: "Distinction aire/périmètre, carré, rectangle et triangle rectangle." },
  { id: 17, period: "Période 5", biome: 4, title: "Organisation et gestion de données", short: "17. Données & Graphiques", x: 845, y: 650, desc: "Tableaux à double entrée, diagrammes en bâtons et circulaires." },
  { id: 18, period: "Période 5", biome: 4, title: "Initiation aux probabilités", short: "18. Probabilités", x: 1045, y: 560, desc: "Échelle des probabilités entre 0 et 1, équiprobabilité et expériences aléatoires." },
  { id: 19, period: "Période 5", biome: 4, title: "Solides, volumes et repérage", short: "19. Solides & Volumes", x: 1065, y: 240, desc: "Cube, pavé droit, patrons, empilement en cm³ et repérage algorithmique." }
];
