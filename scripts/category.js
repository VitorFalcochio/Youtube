const filterButtons = document.querySelectorAll('.category-btn');

filterButtons.forEach(
    (button) => button.addEventListener
        ("click", showVideos)
)

function showVideos(event) {
    const button = event.target;
    console.log(button);
    const category = button.getAttribute('data-category');
    const videos = document.querySelectorAll(".video-card");

    let videosToShow = [];
    let videosToHide = [];


    for (const video of videos) {
        const videoCategory = video.classList[1];
        
        if (category === 'all' || videoCategory === category) {
            video.style.display = 'block';
            continue;


        }
        
        video.style.display="none";
    }

    activeButton(button);
}

function activeButton(button) {
    filterButtons.forEach((btn) => btn.classList.remove('active'));

    button.classList.add('active')
}
