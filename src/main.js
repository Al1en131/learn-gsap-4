import "./style.css";

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(CustomEase);

  CustomEase.create(
    "hop",
    "M0,0 C0.071,0.505 0.192,0.726 0.318,0.852 0.45,0.984 0.504,1 1,1"
  );

  const slider = document.querySelector(".slider");
  const sliderImages = document.querySelector(".slider-images");
  const counter = document.querySelector(".counter");
  const titles = document.querySelector(".slider-title-wrapper");
  const indicators = document.querySelectorAll(".slider-indicators p");
  const prevSlides = document.querySelectorAll(".slider-preview .preview");
  const sliderPreview = document.querySelector(".slider-preview");

  let currentImg = 1;
  const totalSlides = 5;
  let indicatorRotation = 0;

  // ==============================
  // UPDATE COUNTER + TITLE
  // ==============================
  const updateCounterAndTitlePosition = () => {
    const counterY = -20 * (currentImg - 1);
    const titleY = -60 * (currentImg - 1);

    gsap.to(counter, {
      y: counterY,
      duration: 1,
      ease: "hop",
    });

    gsap.to(titles, {
      y: titleY,
      duration: 1,
      ease: "hop",
    });
  };

  // ==============================
  // UPDATE PREVIEW ACTIVE STATE
  // ==============================
  const updateActiveSlidePreview = () => {
    prevSlides.forEach((prev) => prev.classList.remove("active"));
    prevSlides[currentImg - 1].classList.add("active");
  };

  // ==============================
  // SLIDE ANIMATION
  // ==============================
  const animateSlide = (direction) => {
    const slides = document.querySelectorAll(".slider-images .img");
    const currentSlide = slides[slides.length - 1];

    const slideImg = document.createElement("div");
    slideImg.classList.add("img");

    const slideImgElem = document.createElement("img");

    // ⚠️ Samakan dengan folder HTML kamu
    slideImgElem.src = `./images/img-${currentImg}.jpg`;

    gsap.set(slideImgElem, {
      x: direction === "left" ? -300 : 300,
    });

    slideImg.appendChild(slideImgElem);
    sliderImages.appendChild(slideImg);

    // animasi keluar
    gsap.to(currentSlide.querySelector("img"), {
      x: direction === "left" ? 300 : -300,
      duration: 1.5,
      ease: "power4.out",
    });

    // animasi reveal clipPath
    gsap.fromTo(
      slideImg,
      {
        clipPath:
          direction === "left"
            ? "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)"
            : "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
      },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        ease: "power4.out",
      }
    );

    // animasi masuk image
    gsap.to(slideImgElem, {
      x: 0,
      duration: 1.5,
      ease: "power4.out",
    });

    cleanupSlides();

    indicatorRotation += direction === "left" ? -90 : 90;

    gsap.to(indicators, {
      rotate: indicatorRotation,
      duration: 1,
      ease: "hop",
    });
  };

  // ==============================
  // CLICK HANDLER
  // ==============================
  slider.addEventListener("click", (event) => {
    const sliderWidth = slider.clientWidth;
    const clickPosition = event.clientX;

    // PREVIEW CLICK
    if (sliderPreview.contains(event.target)) {
      const clickedPrev = event.target.closest(".preview"); // FIXED

      if (clickedPrev) {
        const clickedIndex =
          Array.from(prevSlides).indexOf(clickedPrev) + 1;

        if (clickedIndex !== currentImg) {
          const direction =
            clickedIndex < currentImg ? "left" : "right";

          currentImg = clickedIndex;
          animateSlide(direction);
          updateActiveSlidePreview();
          updateCounterAndTitlePosition();
        }
      }

      return;
    }

    // LEFT / RIGHT CLICK
    if (clickPosition < sliderWidth / 2 && currentImg > 1) {
      currentImg--;
      animateSlide("left");
    } else if (
      clickPosition > sliderWidth / 2 &&
      currentImg < totalSlides
    ) {
      currentImg++;
      animateSlide("right");
    }

    updateActiveSlidePreview();
    updateCounterAndTitlePosition();
  });

  // ==============================
  // CLEANUP OLD SLIDES
  // ==============================
  const cleanupSlides = () => {
    const imgElements =
      document.querySelectorAll(".slider-images .img");

    if (imgElements.length > totalSlides) {
      imgElements[0].remove();
    }
  };
});
