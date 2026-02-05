/* == Cahier des charges :
* Modifier mon script pour que :
* - au chargement de la page, il charge chaque article de news possible (de 1 à 5)
* - il attribue aléatoirement mes articles à un des deux articles sur le site
* - il affiche le titre et un extrait de l'article dans l'aperçu
* - il affiche une modal avec l'article complet lorsque l'aperçu est cliqué
*/

// Fonction makeURL(n)
// paramètre : n = numéro de la requête (valeur de 1 à 3)
// résultat : URL tbads.eu qui termine en 1, 2 ou 3
function makeURL(num) {
        return (`https://www.tbads.eu/greta/kercode/ajax/?article=${num}`);
};

// ajoute des eventListener(load)
// demande newModal
let submit1 = document.querySelector("#ask1");
submit1.addEventListener('click', e => newModal(1));
let submit2 = document.querySelector("#ask2");
submit2.addEventListener('load', e => newModal(2));

// Attribution des éléments de la modal à des variables pour modification
let title = document.getElementById("newsModalLabel");
let content = document.querySelectorAll(".newsModalText");
let picture = document.getElementById("newsModalImg");
let author = document.getElementById("author");
let date = document.getElementById("date");

// Fonction newModal(n) efface le contenu de la modal avant d'appeler la requête API
// paramètre : n =  le numéro de la requête
// résultat : vide la modal de son contenu actuel, et appelle APIrequest avec le numéro de la requête pour param
function newModal(n) {
        title.innerText = "...";
        content[0].innerText = "...";
        content[1].innerHTML = "";
        picture.src = "";
        author.innerText = "Auteur.e : ";
        date.innerText = "";
        APIrequest(n);
}

// === Requête API
// paramètre : prend en paramètre le nombre attribué aux boutons "+ d'infos"
// résultat : retourne des données json selon le nombre demandé
function APIrequest(n) {
        let URL = makeURL(n);
        fetch(URL)
                .then(response => response.json()) // récupère la data json de la réponse
                .then(response => display(response)) // envoie la data dans la fonction de màj du graphique
                .catch(error => console.log("Erreur :", error));
};

// === Fonction display(data)
// paramètre : les données en json renvoyées par ma requête fetch()
// résultat : remplace le contenu de ma modale News avec les nouvelles données
function display(data) {
        console.log(data);

        title.innerText = data.title;
        content[0].innerText = data.content[0];
        picture.src = data.picture;
        content[1].innerHTML = "";
        // créée un paragraphe pour chaque élément dans data.content après le premier
        for (let i = 1; i < data.content.length; i++) {
                let paragraph = document.createElement("p");
                paragraph.innerText = data.content[i];
                content[1].appendChild(paragraph);
        }
        author.innerText += data.author.name + " " + data.author.surname + " — " + data.author.position;
        date.innerHTML = `<span class="numbers">${data.date.day}</span> ${data.date.month} <span class="numbers">${data.date.year}</span>`;
}