// Les images des cartes : mets-les dans le dossier image/memoire/
// Une ligne = une image (donc une paire). Il en faut 20 pour le niveau Difficile. Change les noms comme tu veux.
var IMAGES = [
  "image/ajjj.jpg",
  "image/beomgyu.jpg",
  "image/est.jpg",
  "image/fuck.jpg",
  "image/geminifourth.jpg",
  "image/kai.jpeg",
  "image/keeho.jpeg",
  "image/keeho2.jpg",
  "image/lego.jpg",
  "image/lita.jpg",
  "image/louis.jpeg",
  "image/marry.jpg",
  "image/martin.jpg",
  "image/nuthong.jpg",
  "image/ohmnanon.jpg",
  "image/paul.jpg",
  "image/sonkran.jpg",
  "image/tae.jpg",
  "image/tui.jpg",
  "image/wiliam.jpg"
];

var LEVELS = {
  easy:   { pairs: 6,  cols: 4 },
  normal: { pairs: 10, cols: 5 },
  hard:   { pairs: 20, cols: 5 }
};
var $ = function (i) { return document.getElementById(i) };

var level = "normal", first = null, lock = false;
var moves = 0, found = 0, totalPairs = 0, startTime = 0, timer = null;

// Précharge les images pour qu'elles s'affichent tout de suite au retournement
IMAGES.forEach(function (src) { new Image().src = src });

function shuffle(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function fmt(s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2) }
function elapsed() { return Math.round((Date.now() - startTime) / 1000) }

function getBest() {
  try { return localStorage.getItem("memoire-best-" + level) } catch (e) { return null }
}
function setBest(v) {
  try { localStorage.setItem("memoire-best-" + level, v) } catch (e) {}
}
function showBest() {
  var b = getBest();
  $("best").textContent = b ? b + " coups" : "–";
}

// Calcule le nombre de colonnes et la taille des cases pour remplir l'écran
function layout() {
  var grid = $("grid"), n = totalPairs * 2, gap = 10;
  if (!n) return;
  var cols = LEVELS[level].cols, tile, w;

  if (level === "hard" && window.innerWidth >= 700) {
    // Difficile sur ordinateur : on cherche le nombre de colonnes qui donne les plus grandes cases
    var W = Math.min(window.innerWidth * 0.96, 1500);
    var H = Math.max(window.innerHeight - 300, 300);
    var best = 0;
    for (var c = 3; c <= 10 && c <= n; c++) {
      var r = Math.ceil(n / c);
      var t = Math.min((W - (c - 1) * gap) / c, (H - (r - 1) * gap) / r, 190);
      if (t > best) { best = t; cols = c; }
    }
    tile = best;
    w = cols * tile + (cols - 1) * gap;
  } else {
    // Facile, Normal (et téléphone) : taille d'origine, colonnes du niveau
    w = Math.min(window.innerWidth * 0.92, 460);
    tile = (w - (cols - 1) * gap) / cols;
  }
  grid.style.setProperty("--cols", cols);
  grid.style.setProperty("--w", w + "px");
  grid.style.setProperty("--tile", tile + "px");
}
window.addEventListener("resize", layout);

function start() {
  clearInterval(timer);
  timer = null; first = null; lock = false; moves = 0; found = 0;
  $("moves").textContent = 0;
  $("time").textContent = "0:00";
  $("win").hidden = true;
  showBest();

  var L = LEVELS[level];
  // Si tu as moins d'images que de paires demandées, on utilise celles qu'il y a
  totalPairs = Math.min(L.pairs, IMAGES.length);
  var set = shuffle(IMAGES.slice()).slice(0, totalPairs);
  var deck = shuffle(set.concat(set));
  var grid = $("grid");
  layout();
  grid.innerHTML = "";

  deck.forEach(function (src) {
    var b = document.createElement("button");
    b.className = "tile";
    b.dataset.v = src;
    b.setAttribute("aria-label", "Carte cachée");
    b.innerHTML = '<span class="inner"><span class="front">Ω</span><span class="back"><img src="' + src + '" alt=""></span></span>';
    b.onclick = function () { flip(b) };
    grid.appendChild(b);
  });
}

function flip(t) {
  if (lock || t.classList.contains("flip")) return;
  if (!timer) {
    startTime = Date.now();
    timer = setInterval(function () { $("time").textContent = fmt(elapsed()) }, 500);
  }
  t.classList.add("flip");
  t.setAttribute("aria-label", "Carte retournée");

  if (!first) { first = t; return }

  moves++;
  $("moves").textContent = moves;

  if (first.dataset.v === t.dataset.v) {
    first.classList.add("matched"); t.classList.add("matched");
    first = null; found++;
    if (found === totalPairs) win();
  } else {
    lock = true;
    var a = first; first = null;
    setTimeout(function () {
      a.classList.remove("flip"); t.classList.remove("flip");
      a.setAttribute("aria-label", "Carte cachée"); t.setAttribute("aria-label", "Carte cachée");
      lock = false;
    }, 800);
  }
}

function win() {
  clearInterval(timer);
  var s = elapsed(), best = getBest(), text = moves + " coups en " + fmt(s) + ".";
  if (!best || moves < parseInt(best, 10)) {
    setBest(moves);
    text += best ? " Nouveau record !" : "";
  }
  $("winText").textContent = text;
  $("win").hidden = false;
  showBest();
  confetti();
}

function confetti() {
  var set = ["🎊", "✨", "⚡", "💡", "🔋"];
  for (var i = 0; i < 30; i++) {
    var b = document.createElement("span");
    b.className = "bit";
    b.textContent = set[i % set.length];
    b.style.left = Math.random() * 100 + "vw";
    b.style.animationDelay = (Math.random() * .8) + "s";
    document.body.appendChild(b);
    setTimeout(function (x) { x.remove() }, 3800, b);
  }
}

[].forEach.call(document.querySelectorAll(".lvl"), function (b) {
  b.onclick = function () {
    level = b.dataset.level;
    [].forEach.call(document.querySelectorAll(".lvl"), function (x) {
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    start();
  };
});
$("restart").onclick = start;
start();
