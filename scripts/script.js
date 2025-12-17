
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

  // Récupération de l'URL du meilleur film
  let urlBestMovie = leMeilleurFilm.url

  // Connexion à l'URL du meilleur film
  let requestUrl = await fetch(urlBestMovie)
  let responseUrl = await requestUrl.json()

  // Sélection de l'image dans le HTML
  let imageDivBestMovie = document.querySelector(".best_movie img")

  //Modification de l'URL de l'image dans le HTML
  imageDivBestMovie.src = responseUrl.image_url
  //console.log("Réponse à la requête sur l'image : ",responseUrl.image_url)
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
  let resumeDivBestMovie = document.querySelector(".box.resume-movie")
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
  let divBestImdbMovies = document.querySelector(".best-imdb-movies ol")

  //Initilisation de la variable "i" pour l'itération de la boucle
  let i = 0
  for (let li of divBestImdbMovies.children){
    
    //Création d'une balise "img" et ajout dans le "li"
    let baliseImageMovie = document.createElement("img")
    //Ajout de la classe CSS "element" à l'image
    baliseImageMovie.classList.add("element")

    //Ajout de l'url de l'API à l'image
    baliseImageMovie.src = otherBestMovies.results[i].image_url
    //Ajout de la balise "img" à la "li"
    li.appendChild(baliseImageMovie)

    i++
  }
}
selectOtherBestMovies()




// PARTIE DES GENRES CHOISIS POUR ETRE AFFICHE

// Récupérer les meilleurs films d'action
async function classBestMovieAction() {

  let urlBestMovieAction = "http://localhost:8000/api/v1/titles/?genre=action&sort_by=-imdb_score&page_size=6"
  const requestBestAction = await fetch(urlBestMovieAction)
  const dataBestAction = await requestBestAction.json()

  let divBestActionMovies = document.querySelector(".action ol")

  let i = 0

  for (let li of divBestActionMovies.children){
    let baliseImg = document.createElement("img")
    baliseImg.classList.add("element")

    //Ajout de l'url de l'API à l'image
    baliseImg.src = dataBestAction.results[i].image_url
    //Ajout de la balise "img" à la "li"
    li.appendChild(baliseImg)
    i++
  }
}
classBestMovieAction()

// Récupérer les meilleurs films de guerre
async function classBestMovieWar() {

  let urlBestMovieWar = "http://localhost:8000/api/v1/titles/?genre=war&sort_by=-imdb_score&page_size=6"
  const requestBestWar = await fetch(urlBestMovieWar)
  const dataBestWar = await requestBestWar.json()

  let divBestWarMovies = document.querySelector(".war ul")

  let i = 0

  for (let li of divBestWarMovies.children){
    let baliseImg = document.createElement("img")
    baliseImg.classList.add("element")

    //Ajout de l'url de l'API à l'image
    baliseImg.src = dataBestWar.results[i].image_url
    //Ajout de la balise "img" à la "li"
    li.appendChild(baliseImg)
    i++
  }
}
classBestMovieWar()

// Récupérer les meilleurs films biographique
async function classBestMovieBiography() {

  let url = "http://localhost:8000/api/v1/titles/?genre=biography&sort_by=-imdb_score&page_size=6"
  const request = await fetch(url)
  const data = await request.json()

  let divBiography= document.querySelector(".Biography ul")

  let i = 0

  for (let li of divBiography.children){
    let baliseImg = document.createElement("img")
    baliseImg.classList.add("element")

    //Ajout de l'url de l'API à l'image
    baliseImg.src = data.results[i].image_url
    //Ajout de la balise "img" à la "li"
    li.appendChild(baliseImg)
    i++
  }
}
classBestMovieBiography()


// Récupérer les meilleurs films fonction générique
async function classBestMovieAllGender(genre) {

  let url = `http://localhost:8000/api/v1/titles/?genre=${genre}&sort_by=-imdb_score&page_size=6`
  const request = await fetch(url)
  const data = await request.json()

  // Récupération de mon formulaire
  let selectElement = document.getElementById("genre")

  let i = 0

  for (let result of data.results.length){
    //Création d'une balise "img"
    let baliseImg = document.createElement("img")
    baliseImg.classList.add("element")

    //Ajout de l'url de l'API à l'image
    baliseImg.src = data.results[i].image_url
    //Ajout de la balise "img" à "option"
    option.appendChild(baliseImg)
    i++
  }
}





// PARTIE DES AUTRES GENRES AFFICHE EN LISTE

// RECUPERATION DE TOUS LES GENRES
async function fetchAllGender() {
  // Récupération de tous les "li" 
  const otherLinks = document.querySelectorAll(".other-movies li a")

  //Initialisation de "i" servant à itérer sur les différent "li"
  let i = 0

  for (let page = 1; page <= 5; page++) {
    // Boucle parcourant les 5 pages
    const url = `http://localhost:8000/api/v1/genres/?page=${page}`
    const response = await fetch(url)
    const data = await response.json()

    //
    for (let j = 0; j < data.results.length; j++) {
      if (i >= otherLinks.length) return
      //Ecriture des datas récupérés dans les "li"
      otherLinks[i].textContent = data.results[j].name
      otherLinks[i].href = "#"

      otherLinks[i].addEventListener("click", (event) => {
        event.preventDefault()
      })
      i++
    }
  }
}

fetchAllGender()



// PARTIE DES AUTRES GENRES EN MENU DEROULANT
async function selectAllGender() {
  // Récupération de la balise "select"
  let selectElement = document.getElementById("genre")

  //Initialisation de "i" servant à itérer sur les différent "li"
  let i = 0

  // Boucle parcourant les 5 pages des genres
  for (let page = 1; page <= 5; page++) {
    const url = `http://localhost:8000/api/v1/genres/?page=${page}`
    const response = await fetch(url)
    const data = await response.json()

    //Boucle pour écrire les données
    for (let j = 0; j < data.results.length; j++) {
      if (i >= selectElement.length) return

      //Ajout du genre récupéré dans la balise "option"
      selectElement[i].value = data.results[j].name
      selectElement[i].textContent = data.results[j].name
      i++
    }
  }
  // Ajout de "addEventListener" dans la balise "option"
  selectElement.addEventListener("change", () => {
    const genreChoisi = selectElement.value
    console.log("Affichage du genre cliqué : ", genreChoisi)

    // Affichage des
    classBestMovieAllGender(genreChoisi)
  })
}

selectAllGender()

