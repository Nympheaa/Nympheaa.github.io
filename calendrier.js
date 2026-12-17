// Nombre total de cases du calendrier
var TOTAL = 31;

// Les cases déjà créées : numéro → titre, emoji et page.
// Pour ajouter une page, ajoute une ligne ici (sans oublier la virgule).
var PAGES = {
  13: { titre: "La carte", emoji: "💌", lien: "carte.html" },
  17: { titre: "Mémoire",  emoji: "🧠", lien: "memoire.html" }
};

var cal = document.getElementById("calendar");

for (var n = 1; n <= TOTAL; n++) {
  var p = PAGES[n], el;
  if (p) {
    el = document.createElement("a");
    el.className = "day open";
    el.href = p.lien;
    el.setAttribute("aria-label", "Case " + n + " : " + p.titre);
    el.innerHTML = '<span class="num">' + n + '</span><span class="ico">' + p.emoji + '</span><span class="name">' + p.titre + '</span>';
  } else {
    el = document.createElement("span");
    el.className = "day locked";
    el.setAttribute("aria-label", "Case " + n + " : bientôt disponible");
    el.innerHTML = '<span class="num">' + n + '</span><span class="ico">🔒</span>';
  }
  cal.appendChild(el);
}
