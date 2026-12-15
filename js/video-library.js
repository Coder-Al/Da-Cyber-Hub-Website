// carousel selectors
const carouselTrack = document.querySelector('.featured-videos__track');
const prevButton = document.querySelector('.featured-videos__prev');
const nextButton = document.querySelector('.featured-videos__next');

const firstCard = carouselTrack.querySelector('.featured-video-card');

// scroll distance 

function getScrollDistance() {
  const cardWidth = firstCard.offsetWidth;
  const cardGap = parseFloat(getComputedStyle(carouselTrack).columnGap);
  
  return cardWidth + cardGap;
}

// next scroll button
nextButton.addEventListener('click', () => {
  carouselTrack.scrollBy({left: getScrollDistance(), behavior: 'smooth'})
}); 

// previous scroll button
prevButton.addEventListener('click', () => {
  carouselTrack.scrollBy({left: -getScrollDistance(), behavior: 'smooth'});
});

// browser resizing
function updateCarouselButtons() {
  const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;

  prevButton.disabled = carouselTrack.scrollLeft <= 1;
  nextButton.disabled = carouselTrack.scrollLeft >= maxScroll - 1;
}

// updates the button when carousel scrolls
carouselTrack.addEventListener('scroll', updateCarouselButtons);

// updates the button when the browser is resized
window.addEventListener('resize', updateCarouselButtons);

//sets the initial button sstates
updateCarouselButtons();

// select all matching filter buttons and video cards

const filterButtons = document.querySelectorAll('.video-filter');
const videoCards = document.querySelectorAll('.library-video-card');

// loops through each button
filterButtons.forEach((button) => {
  // attach the event listener to the current button
  button.addEventListener('click', () => {
    console.log(button.dataset.category);

    const selectedCategory = button.dataset.category;

    // Loop through each video card
videoCards.forEach((card) => {
  const matchesCategory =
    selectedCategory === "all" ||
    card.dataset.category === selectedCategory;

  card.hidden = !matchesCategory;
});

// removes active styling from all filter buttons
filterButtons.forEach((filterButton) => {
  filterButton.classList.remove('is-active');
  filterButton.setAttribute('aria-pressed', 'false');
});

// Highlights the button that was clicked
button.classList.add('is-active');
button.setAttribute('aria-pressed', 'true');
  });
});