document.addEventListener("DOMContentLoaded", () => {

    const slides =
        document.querySelectorAll(".hero-slide");

    const dots =
        document.querySelectorAll(".hero-dot");

    const nextButton =
        document.getElementById("hero-next");

    const prevButton =
        document.getElementById("hero-prev");


    if (!slides.length) return;


    let currentSlide = 0;

    let autoplay;


    /* ============================= */
    /* MOSTRAR SLIDE */
    /* ============================= */

    function showSlide(index) {

        if (index >= slides.length) {

            index = 0;

        }


        if (index < 0) {

            index = slides.length - 1;

        }


        slides.forEach(slide => {

            slide.classList.remove("active");

        });


        dots.forEach(dot => {

            dot.classList.remove("active");

        });


        slides[index].classList.add("active");


        if (dots[index]) {

            dots[index].classList.add("active");

        }


        currentSlide = index;

    }


    /* ============================= */
    /* SIGUIENTE */
    /* ============================= */

    function nextSlide() {

        showSlide(currentSlide + 1);

    }


    /* ============================= */
    /* ANTERIOR */
    /* ============================= */

    function previousSlide() {

        showSlide(currentSlide - 1);

    }


    /* ============================= */
    /* AUTOPLAY */
    /* ============================= */

    function startAutoplay() {

        stopAutoplay();


        autoplay = setInterval(() => {

            nextSlide();

        }, 5000);

    }


    function stopAutoplay() {

        if (autoplay) {

            clearInterval(autoplay);

        }

    }


    /* ============================= */
    /* BOTONES */
    /* ============================= */

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            () => {

                nextSlide();

                startAutoplay();

            }
        );

    }


    if (prevButton) {

        prevButton.addEventListener(
            "click",
            () => {

                previousSlide();

                startAutoplay();

            }
        );

    }


    /* ============================= */
    /* DOTS */
    /* ============================= */

    dots.forEach((dot, index) => {

        dot.addEventListener(
            "click",
            () => {

                showSlide(index);

                startAutoplay();

            }
        );

    });


    /* ============================= */
    /* PAUSA AL PASAR EL MOUSE */
    /* ============================= */

    const hero =
        document.getElementById("hero");


    if (hero) {

        hero.addEventListener(
            "mouseenter",
            stopAutoplay
        );


        hero.addEventListener(
            "mouseleave",
            startAutoplay
        );

    }


    /* ============================= */
    /* INICIALIZAR */
    /* ============================= */

    showSlide(0);

    startAutoplay();

});