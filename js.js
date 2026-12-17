var S = {
  color: "#28273c",
  img: "image/ohmnu.png",
  to: "",
  txt: "Tenez je vous offre un peu de mon ohm mais rendez le moi !!",
  from: "Avec tout mon amour, Nanon"
};
var $ = function (i) { return document.getElementById(i) };

function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML }
function render() {
  document.documentElement.style.setProperty("--card", S.color);
  $("cover").innerHTML = '<div class="big"></div><h2>Ouvre pour découvrir ' + esc(S.to) + '</h2><small>Touche pour ouvrir la carte</small>';
  $("msg").innerHTML = '<img class="photo" src="' + S.img + '" alt=""><p>' + esc(S.txt) + '</p><div class="sig">' + esc(S.from) + '</div>';
}
function confetti() {
  var set = ["🎊", "✨", "🎈", "💖"];
  for (var i = 0; i < 36; i++) {
    var b = document.createElement("span"); b.className = "bit";
    b.textContent = set[i % set.length]; b.style.left = Math.random() * 100 + "vw";
    b.style.animationDelay = (.4 + Math.random() * .8) + "s"; document.body.appendChild(b);
    setTimeout(function (x) { x.remove() }, 4200, b)
  }
}
$("cover").onclick = function () { $("book").classList.add("open"); $("card").classList.add("opened"); confetti() };
$("again").onclick = function () { $("book").classList.remove("open"); $("card").classList.remove("opened") };
render();
