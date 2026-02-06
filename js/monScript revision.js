/* == Cahier des charges         :
* Modifier mon script pour que :
* ok - au chargement de la page, il charge chaque article de news possible (de 1 à 5)
* ok - il attribue aléatoirement mes articles à un des deux articles sur le site
* - il affiche le titre et un extrait de l'article dans l'aperçu
* - il affiche une modal avec l'article complet lorsque l'aperçu est cliqué
*/

// Fonction assembleURL(n)
// paramètre : n = numéro de la requête
// résultat : URL tbads.eu demandant un article de 1 à 5
function assembleURL(num) {
        return (`https://www.tbads.eu/greta/kercode/ajax/?article=${num}`);
};

document.addEventListener("DOMContentLoaded", APIrequest());
let articles = [];
// === Requête API
// paramètre : /
// résultat : stocke les réponses json de 1 à 5 dans mon tableau "articles"
function APIrequest() {
        for (i = 1; i <= 5; i++) {
                let URL = assembleURL(i);
                fetch(URL)
                        .then(response => response.json()) // récupère la data en json
                        .then(articles.push(response))
                        .then(preview(articles, article1, 0))
                        .then(preview(articles, article2, 1))
                        .catch(error => console.log("Erreur :", error))
        };
};

// Fonction getRandomInt()
// paramètre : /
// résultat : chiffre aléatoire entre 1 et 5
function getRandomInt() {
        return Math.ceil(Math.random() * 5);
}
let article1 = getRandomInt();
let article2 = getRandomInt();




// ajoute des eventListener(click)
// demande newModal
let submit1 = document.querySelector("#ask1");
submit1.addEventListener('click', e => newModal(articles[article1]));
let submit2 = document.querySelector("#ask2");
submit2.addEventListener('click', e => newModal(articles[article2]));

// Sélection des éléments à remplir
let title = document.getElementById("newsModalLabel");          // titre modal
let content = document.querySelectorAll(".newsModalText");      // texte modal
let picture = document.getElementById("newsModalImg");          // img modal
let author = document.getElementById("author");                 // auteur 
let date = document.getElementById("date");                     // date
let previewTitle = document.querySelectorAll(".previewTitle");  // titre preview
let excerpt = document.querySelectorAll(".excerpt");            // texte preview

// Fonction newModal() efface le contenu de la modal avant d'appeler display()
// paramètre : /
// résultat : vide la modal de son contenu actuel
function newModal(data) {
        title.innerText = "...";
        content[0].innerText = "...";
        content[1].innerHTML = "";
        picture.src = "";
        author.innerText = "Auteur.e : ";
        date.innerText = "";
        display(data);
}

// Fonction preview(data)
// paramètre : data = données de ma requête API
//             num  = numéro de l'article 
// résultat : affiche le titre + résumé de l'article
function preview(data, num, index) {
        previewTitle[index].innerText = data[num].title
        excerpt[index] = data[num].content[0];
}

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