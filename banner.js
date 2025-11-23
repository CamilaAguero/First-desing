
const bannerSlideElement = document.getElementById('banner-slide');

const myCarousel = new bootstrap.Carousel(bannerSlideElement);

const playButton = document.getElementById('play-button');

playButton.addEventListener('click', function(){
    myCarousel.cycle();
    console.log ("Banner playing");
});

const pauseButton = document.getElementById('pause-button');

pauseButton.addEventListener('click', function(){
    myCarousel.pause();
    console.log('Banner stoped');
});