// Utilitaire : élément aléatoire dans un tableau
function alea(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Page index.html ───────────────────────────────────────
function choisirMood(mood) {
  sessionStorage.setItem('mood', mood);
  window.location.href = 'letter.html';
}

// ─── Page letter.html ──────────────────────────────────────
function chargerLettre() {
  const mood = sessionStorage.getItem('mood') || 'amour';

  // Lettre
  const lettre = alea(DATA.lettres[mood]);
  document.getElementById('lettre-texte').innerText = lettre;

  // Verset
  const verset = alea(DATA.versets[mood]);
  document.getElementById('verset-arabe').innerText = verset.arabe;
  document.getElementById('verset-traduction').innerText = verset.traduction;
  document.getElementById('verset-reference').innerText = verset.reference;
}

function nouvelleLettre() {
  chargerLettre();
  // Cache le fait islamique si visible
  document.getElementById('fait-islamique-zone').classList.add('hidden');
}

function afficherFaitIslamique() {
  const fait = alea(DATA.faitsIslamiques);
  document.getElementById('fait-islamique-texte').innerText = fait.texte;
  document.getElementById('fait-islamique-source').innerText = fait.source;
  document.getElementById('fait-islamique-zone').classList.remove('hidden');
}

// Lancement automatique sur letter.html
if (document.getElementById('lettre-texte')) {
  chargerLettre();
}