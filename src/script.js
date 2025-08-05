const allcontainer = gsap.utils.toArray(".container-item");

const venueImageWrap = document.querySelector(".container-img-wrap");
const venueImage = document.querySelector(".container-img");

// Preload all images for instant display
const imageCache = {};
const imageUrls = [
  './image-one.jpg',
  './image-two.jpg', 
  './image-three.jpg',
  './image-four.jpg',
  './image-five.jpg',
  './image-six.jpg',
  './image-seven.jpg',
  './image-eight.jpg'
];

// Preload images
function preloadImages() {
  imageUrls.forEach(url => {
    const img = new Image();
    img.onload = () => {
      imageCache[url] = img.src;
    };
    img.src = url;
  });
}

// Throttle function to limit mousemove events
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Create a single timeline for image movement
const moveTimeline = gsap.timeline({ paused: true });

function initContainer() {
  allcontainer.forEach((link) => {
    link.addEventListener("mouseenter", venueHover);
    link.addEventListener("mouseleave", venueHover);
    // Use throttled mousemove for better performance
    link.addEventListener("mousemove", throttle(moveVenueImage, 16)); // ~60fps
  });
}

function moveVenueImage(e) {
  let xpos = e.clientX;
  let ypos = e.clientY;
  
  // Use a single timeline for smoother movement
  gsap.to(venueImageWrap, {
    x: xpos,
    y: ypos,
    duration: 0.1,
    ease: "power2.out"
  });
}

function venueHover(e) {
  if (e.type === "mouseenter") {
    const targetImage = e.target.dataset.img;

    // Set image immediately if cached, otherwise load it
    if (imageCache[targetImage]) {
      gsap.set(venueImage, {
        backgroundImage: `url(${imageCache[targetImage]})`,
      });
    } else {
      gsap.set(venueImage, {
        backgroundImage: `url(${targetImage})`,
      });
    }
    
    gsap.to(venueImageWrap, {
      duration: 0.2,
      autoAlpha: 1,
      ease: "power2.out"
    });
  } else if(e.type === "mouseleave") {
    gsap.to(venueImageWrap, {
      duration: 0.2,
      autoAlpha: 0,
      ease: "power2.out"
    });
  }
}

function init() {
  preloadImages();
  initContainer();
}

window.addEventListener("load", function () {
  init();
})