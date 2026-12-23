
function corriger() {

    var reponses = ["b", "c", "b", "c", "b", "b", "c", "a", "a", "b"];
    var score = 0;
    var resultat = "";

    var formulaire = document.forms["quiz"];
    for (var i = 1; i <= 10; i++) {

        if (!formulaire["q" + i].value) {
            alert("Veuillez répondre à toutes les questions !");
            return;
        }
    }
    for (var i = 1; i <= 10; i++) {

        if (formulaire["q" + i].value == reponses[i - 1]) {
            score++;
            resultat += "<p>Question " + i + " : Correcte</p>";
        }
        else {
            resultat += "<p>Question " + i + " : Incorrecte. Bonne réponse : " + reponses[i - 1] + "</p>";
        }
    }
    document.getElementById("resultat").innerHTML =
        "<h2>Résultat</h2>" +
        "<p>Votre note est : " + score + " / 10</p>" +
        resultat;
}

function viderResultat() {
    document.getElementById("resultat").innerHTML =
        "<h2>Résultat</h2><p>Votre note et la correction s'afficheront ici.</p>";
}

var sombre = localStorage.getItem("theme") == "sombre";

function appliquerTheme() {
    var bouton = document.getElementById("btn-theme");

    if (sombre) {
        document.body.className = "sombre";
        if (bouton != null) {
            bouton.innerHTML = "☀️";
        }
    } else {
        document.body.className = "";
        if (bouton != null) {
            bouton.innerHTML = "🌙";
        }
    }
}

function changerTheme() {
    sombre = !sombre;

    if (sombre) {
        localStorage.setItem("theme", "sombre");
    } else {
        localStorage.setItem("theme", "clair");
    }

    appliquerTheme();
}

document.addEventListener("DOMContentLoaded", appliquerTheme);
function agrandir(image) {
    if (image.width == 300) {
        image.style.width = "600px";
    }
    else {
        image.style.width = "300px";
    }
}


function chercher() {
    var mot = document.getElementById("recherche").value.toLowerCase();
    var lignes = document.getElementsByTagName("tr");
    var articles = document.getElementsByTagName("article");

    for (var i = 1; i < lignes.length; i++) {
        if (lignes[i].innerHTML.toLowerCase().indexOf(mot) >= 0) {
            lignes[i].style.display = "";
        }
        else {
            lignes[i].style.display = "none";
        }
    }
    for (var j = 0; j < articles.length; j++) {
        if (articles[j].innerHTML.toLowerCase().indexOf(mot) >= 0) {
            articles[j].style.display = "";
        }
        else {
            articles[j].style.display = "none";
        }
    }
}

function verifier() {
    var nom = document.getElementById("nom").value;
    var message = document.getElementById("message").value;

    if (nom.length < 3) {
        alert("Le nom doit contenir au moins 3 caractères.");
        return false;
    }
    if (message.length < 10) {
        alert("Le message doit contenir au moins 10 caractères.");
        return false;
    }
    return true;
}


var metier = document.getElementById("metier");
var texte = "Développeuse web et mobile";
var compteur = 0;

function taper() {
    compteur++;
    metier.innerHTML = texte.substring(0, compteur);

    if (compteur < texte.length) {
        setTimeout(taper, 90);
    }
}

if (metier != null) {
    taper();
}
