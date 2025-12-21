// Fonction extrayant le meilleur film
async function getBestMovie() {
  const reponse = await fetch("http://localhost:8000/api/v1/titles/?sort_by=-imdb_score&page_size=1")
  const data = await reponse.json()

  // Retour des datas du meilleur film
  return data.results[0]
}
getBestMovie()

// RECUPERATION DES DATAS DU MEILLEUR FILM

//Affichage de l'image du meilleur film
async function setImageBestMovie() {
  let leMeilleurFilm = await getBestMovie() 
  bestMovieUrl = leMeilleurFilm.url

  // Récupération de l'URL du meilleur film
  let urlBestMovie = leMeilleurFilm.url

  // Connexion à l'URL du meilleur film
  let requestUrl = await fetch(urlBestMovie)
  let responseUrl = await requestUrl.json()

  // Sélection de l'image dans le HTML
  let imageDivBestMovie = document.querySelector(".best_movie img")

  //Modification de l'URL de l'image dans le HTML
  imageDivBestMovie.src = responseUrl.image_url
  imageDivBestMovie.alt = `Image du film ${leMeilleurFilm.title}`

}
setImageBestMovie()

//Modification du titre du meilleur film dans le fichier HTML
async function setTitleBestMovie() {
  // Récupération du titre du film dans le HTML
  let titleDivBestMovie = document.querySelector(".name-film")
  // Récupération du film dans l'API
  let bestMovie = await getBestMovie()
  // Modification du nom du film dans le HTML
  titleDivBestMovie.innerText = bestMovie.title
}
setTitleBestMovie()

// Récupération du résumé du meilleur film
async function setResumeBestMovie() {
  // Récupération du meilleur film
  let leMeilleurFilm = await getBestMovie()
  // Récupération de l'URL du meilleur film
  urlBestMovie = leMeilleurFilm.url
  // Connexion à l'URL du meilleur film
  let requestUrl = await fetch(urlBestMovie)
  let responseUrl = await requestUrl.json()
  // Sélection du résumé dans le HTML
  let resumeDivBestMovie = document.querySelector(".resume-movie")
  //Modification du resumé dans le HTML
  resumeDivBestMovie.innerText = responseUrl.long_description
}
setResumeBestMovie()




// PARTIE DES FILMS LES MIEUX NOTES

// Récupération des films les mieux notés
async function getOtherBestMovies() {
  const reponseBestMovies = await fetch("http://localhost:8000/api/v1/titles/?sort_by=-imdb_score&page_size=6")
  const reponseBestMoviesJson = await reponseBestMovies.json()

  return reponseBestMoviesJson
}
getOtherBestMovies() 

async function selectOtherBestMovies(){
  // Récupération de la liste des meilleurs film
  const otherBestMovies = await getOtherBestMovies()

  // Sélection de la classe contenant les films les mieux notés
  let divBestImdbMovies = document.querySelector(".best-imdb-movies")

  //Création de la "ol", ajout de la classe et ajout de la "ol" dans la div
  let ol = document.createElement("ol")
  ol.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")
  divBestImdbMovies.appendChild(ol)


  //Initilisation de la variable "i" pour l'itération de la boucle
  for (let i = 0; i <  otherBestMovies.results.length; i ++){

    //Création de "li", ajout de la classe et ajout de la "li" à la "ol"
    li = document.createElement("li")
    ol.appendChild(li)
    li.classList.add("col-6", "col-md-3", "col-lg-2")
    
    //Création d'une balise "img" et ajout dans le "li"
    let baliseImageMovie = document.createElement("img")
    //Créatjkn d'une balise "img"
    baliseImageMovie.classList.add("img-fluid", "rounded")

    //Ajout de l'url de l'API à l'image
    baliseImageMovie.src = otherBestMovies.results[i].image_url
    //Ajout de la balise "img" à la "li"
    li.appendChild(baliseImageMovie)
  }
}
selectOtherBestMovies()




// PARTIE DES GENRES CHOISIS POUR ETRE AFFICHE

// Récupérer les meilleurs films d'action
async function classBestMovieAction() {

  let urlBestMovieAction = "http://localhost:8000/api/v1/titles/?genre=action&sort_by=-imdb_score&page_size=6"
  const requestBestAction = await fetch(urlBestMovieAction)
  const dataBestAction = await requestBestAction.json()

  let divBestActionMovies = document.querySelector(".action")

  //Création de la "ol", ajout de la classe et ajout de la "ol" dans la div
  let ol = document.createElement("ol")
  ol.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")
  divBestActionMovies.appendChild(ol)

  for (let i = 0; i < dataBestAction.results.length; i++){
    
    //Création de "li", ajout de la classe et ajout de la "li" à la "ol"
    li = document.createElement("li")
    ol.appendChild(li)
    li.classList.add("col-6", "col-md-3", "col-lg-2")

    //Création d'une balise "img"
    let baliseImg = document.createElement("img")
    // Ajout de la classe BOOSTRAP à l'image
    baliseImg.classList.add("img-fluid", "rounded")

    //Ajout de l'url de l'API à l'image
    baliseImg.src = dataBestAction.results[i].image_url
    //Ajout de la balise "img" à la "li"
    li.appendChild(baliseImg)
  }
}
classBestMovieAction()


// Récupérer les meilleurs films de guerre
async function classBestMovieWar() {

  let urlBestMovieWar = "http://localhost:8000/api/v1/titles/?genre=war&sort_by=-imdb_score&page_size=6"
  const requestBestWar = await fetch(urlBestMovieWar)
  const dataBestWar = await requestBestWar.json()

  let divBestWarMovies = document.querySelector(".war")

  //Création de la "ol", ajout de la classe et ajout de la "ol" dans la div
  let ol = document.createElement("ol")
  ol.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")
  divBestWarMovies.appendChild(ol)

  for (let i = 0; i < dataBestWar.results.length; i++){

    //Création de "li", ajout de la classe et ajout de la "li" à la "ol"
    li = document.createElement("li")
    ol.appendChild(li)
    li.classList.add("col-6", "col-md-3", "col-lg-2")

    //Création d'une balise "img"
    let baliseImg = document.createElement("img")
    // Ajout de la classe BOOSTRAP à l'image
    baliseImg.classList.add("img-fluid", "rounded")

    //Ajout du "addEventListener" à l'image
    baliseImg.addEventListener("click", () => {
      //openMovieModal(dataBestWar.results[i].id)
    })

    //Ajout de l'url de l'API à l'image
    baliseImg.src = dataBestWar.results[i].image_url
    //Ajout de la balise "img" à la "li"
    li.appendChild(baliseImg)
  }
}
classBestMovieWar()


// PARTIE DES AUTRES GENRES 
async function classBestMovieAllGender(genre) {
  const url = `http://localhost:8000/api/v1/titles/?genre=${genre}&sort_by=-imdb_score&page_size=6`
  const request = await fetch(url)
  const data = await request.json()

  // Récupération du conteneur d'affichage
  const container = document.querySelector(".all-gender-grid")
  //console.log("Affichage de la div : ",container)
  container.innerHTML = "" // reset

  // Création de la ul
  const ul = document.createElement("ul")
  ul.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")

  // Boucle de création des 6 li + img
  for (let i = 0; i < data.results.length && i < 6; i++) {
    // Création des "li"
    const li = document.createElement("li")
    li.classList.add("col-6", "col-md-3", "col-lg-2")
    

    // Création des images avec leurs attributs
    const img = document.createElement("img")
    img.src = data.results[i].image_url;
    img.alt = `Affiche du film ${data.results[i].title}`

    img.classList.add("img-fluid", "rounded")
    //Ajout des images dans les "li" et des "li" dans "ul"
    li.appendChild(img)
    ul.appendChild(li)
  }

  // Ajout de l'ul dans le conteneur
  container.appendChild(ul)
}



// PARTIE DES AUTRES GENRES EN MENU DEROULANT
async function selectAllGender() {
  // Récupération de la balise "select"
  let selectElement = document.getElementById("genre")

  let option = document.createElement("option")
  option.value = "choix"
  option.textContent = "Votre choix"
  selectElement.appendChild(option)

  //Initialisation de "i" servant à itérer sur les différent "li"
  let i = 0

  // Boucle parcourant les 5 pages des genres
  for (let page = 1; page <= 5; page++) {
    const url = `http://localhost:8000/api/v1/genres/?page=${page}`
    const response = await fetch(url)
    const data = await response.json()

    //Boucle pour écrire les données par page
    for (let j = 0; j < data.results.length; j++) {
      if (i >= selectElement.length) return

      //Création de la balise "options"
      let option = document.createElement("option")
      //Ajout du genre récupéré dans la balise "option"
      option.value = data.results[j].name
      option.textContent = data.results[j].name
      selectElement.appendChild(option)
      i++
    }
  }
  // Ajout de "addEventListener" dans la balise "option" pour afficher les films de la catégorie cliquée
  selectElement.addEventListener("change", () => {
    const genreChoisi = selectElement.value
    classBestMovieAllGender(genreChoisi)
  })
}

selectAllGender()



// PARTIE OUVRANT LES DETAILS DU FILM
async function openMovieModal() {
  // Tableau de configuration des champs à afficher dans la modale
  // Chaque sous-tableau contient :
  // [0] : clé correspondant à une propriété de l’objet detailMovie (clé API)
  // [1] : libellé lisible à afficher dans l’interface utilisateur
  const fields = [
    ["genres", "Genres"],
    ["date_published", "Date de sortie"],
    ["rated", "Classification"],
    ["imdb_score", "Score IMDB"],
    ["directors", "Réalisateur"],
    ["actors", "Acteurs"],
    ["duration", "Durée"],
    ["countries", "Pays"],
    ["worldwide_gross_income", "Box-office"],
    ["long_description", "Résumé"]
  ]
  

  //Récupération du meilleur film
  const bestMovie = await getBestMovie()

  //url à concaténer
  let url = "http://localhost:8000/api/v1/titles/"

  //Requête vers l'URL du meilleur film
  const response = await fetch(url+bestMovie.id)
  const detailMovie = await response.json()

  //Récupération de la zone d'affichage de texte de la modal
  let modalBody = document.querySelector(".modal-body")
  modalBody.innerHTML = "" // reset
  //console.log("Affichage de 'modalBody' : ", modalBody)
  
  //Création d'une ul
  const ulModalBody = document.createElement("ul")

  // Boucle sur le tableau `fields` contenant des paires [clé, libellé]
  // key : nom de la propriété à lire dans l’objet detailMovie (ex : "genres", "date_published")
  // label : texte lisible à afficher pour cette propriété (ex : "Genres", "Date de sortie")
  for (const [key, label] of fields) {
  const value = detailMovie[key]

  // ignore si vide
  if (value === null || value === undefined || value === "") continue
  
  //Création de "li"
  const liModal = document.createElement("li")
  
  // Vérifie si la variable value est un tableau (Array)
  if (Array.isArray(value)) {
    liModal.innerText = `${label} : ${value.join(", ")}`
  } else if (key === "duration") {
    liModal.innerText = `${label} : ${value} min`
  } else {
    liModal.innerText = `${label} : ${value}`
  }

  //Ajout des "li" dans l'ul
  ulModalBody.appendChild(liModal)
  }

  modalBody.appendChild(ulModalBody)

  // Crée une instance de modale Bootstrap à partir de l’élément HTML #movieModal
  // Permet ensuite de contrôler la modale en JavaScript (show(), hide(), etc.)
  const modal = new bootstrap.Modal(document.getElementById("movieModal"))

  // Affiche (ouvre) la modale Bootstrap à l’écran
  modal.show();
}

// Récupération du bouton détail dans le HTML
let boutonDetail = document.getElementById("bestMovieDetailsBtn")
boutonDetail.addEventListener("click", (event) => {
  // Empêche le comportement par défaut (ex : navigation si c’est un lien <a>)
  event.preventDefault()
  // Ouvre la modale contenant les informations du film
  openMovieModal()
})

/*
async function initPage() {
  await setImageBestMovie()
  await setTitleBestMovie()
  await setResumeBestMovie()
  await selectOtherBestMovies()
  await classBestMovieAction()
  await classBestMovieWar()
  await selectAllGender()
}

document.addEventListener("DOMContentLoaded", () => {
  initPage()
})
*/