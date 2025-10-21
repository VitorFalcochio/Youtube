// Barra de Pesquisa
// Toda vez que digitamos na barra de pesquisa o código ira disparar o evento

function searchVideo(event) {
    const search = event.target.value.toLowerCase();
    const videos = document.querySelectorAll(".video-card");

    // O Elemento se increve no singular, já o nome da variável no plural

    // for of   "farofa-forof"
    for (const video of videos) {

        const videoInfo = {
            title: video.getElementsByTagName("h3")[0].innerText. toLowerCase(),    // O innerText, pega somente o texto dentro daquele elemento
            channelName: video.getElementsByTagName("p")[0].innerText. toLowerCase(),    // toLowerCase converte todas as letras para mínusculas
            category: video.getElementsByTagName("p")[1].innerText. toLowerCase()   // O Número 1 pega o segundo item dentro da tag "p"
        }

        video.style.display = 'revert'

        if (!matches(videoInfo, search)) video.style.display = "none"
    }
}

function matches(videoInfo, searchTerm) {
    return (
        videoInfo.title.includes(searchTerm) ||
        videoInfo.channelName.includes(searchTerm) ||
        videoInfo.category.includes(searchTerm)

    )
}