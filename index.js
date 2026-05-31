let slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
    let index = 0;

    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[i].classList.add("active");
    }

    function nextSlide() {
        index++;
        if (index >= slides.length) index = 0;
        showSlide(index);
    }

    setInterval(nextSlide, 6000);
}