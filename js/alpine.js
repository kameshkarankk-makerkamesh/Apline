const slides = document.getElementById("slides");
const images = slides.querySelectorAll("img");
const dotsContainer = document.getElementById("dots");

let currentIndex = 0;
const totalSlides = images.length;

// Create navigation dots
images.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");

    dot.addEventListener("click", () => {
        currentIndex = index;
        updateSlider();
        resetTimer();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function updateSlider() {
    slides.style.transform =
        `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex);
    });
}

function moveSlide(direction) {
    currentIndex =
        (currentIndex + direction + totalSlides) % totalSlides;

    updateSlider();
    resetTimer();
}

// Automatic sliding
let timer = setInterval(() => {
    moveSlide(1);
}, 3000);

function resetTimer() {
    clearInterval(timer);

    timer = setInterval(() => {
        moveSlide(1);
    }, 3000);
}

updateSlider();