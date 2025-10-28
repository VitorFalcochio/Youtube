const CATEGORIES = ['music', 'sports', 'gaming'];
const videoGrid = document.querySelector('.video-grid');




// Array(5)

for (const video of Array(100)) {
    const url = `${faker.image.lorempicsum.imageUrl(1280, 720)}?${randomNumber()}`;
    const VIDEO = {
        title: faker.company.bs(),
        thumbnail: url,
        channelName: faker.company.companyName(),
        category: faker.helpers.randomize(CATEGORIES)

    }
    const videoElement = createVideo(VIDEO);
    videoGrid.appendChild(videoElement);

}

// Cria um vídeo

function createVideo(video) {
    // div
    const videoCard = document.createElement('div');
    videoCard.classList.add('video-card');
    videoCard.classList.add(video.category);

    //img
    const videoThumbnail = document.createElement('img');
    videoThumbnail.src = video.thumbnail;
    videoThumbnail.alt = 'Video Thumbnail';

    //h3
    const videoTitle = document.createElement('h3');
    videoTitle.textContent = video.title;

    //p
    const videoChannelName = document.createElement('p');
    videoChannelName.textContent = video.channelName;
    //p
    const videoCategory = document.createElement('p');
    videoCategory.textContent = video.category;

    // Colocar os valores dentro da div

    videoCard.appendChild(videoThumbnail);
    videoCard.appendChild(videoTitle);
    videoCard.appendChild(videoChannelName);
    videoCard.appendChild(videoCategory);

    return videoCard;
}

function randomNumber() {

    return Math.round(Math.random() * 1000);
}