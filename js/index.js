/*==================== toggle icon navbar ====================*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () =>{
    menuIcon.classList.toggle('fa-x');
    navbar.classList.toggle('active');
};
/*==================== scroll sections active link ====================*/

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if(top >= offset && top < offset + height) {
            navLinks.forEach (links => {
            links.classList.remove('active');
            document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    /*==================== Sticky navbar ====================*/
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);


    /*==================== remove toggle icon and navbar when click navbar link and (scroll) ====================*/

    menuIcon.classList.remove('fa-x');
    navbar.classList.remove('active');
};

/*==================== scroll reveal ====================*/
ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});
ScrollReveal().reveal('.home-content, .heading', { origin: 'top'});
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact, form',
     { origin: 'bottom'});
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left'});
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right'});

/*==================== typed js ====================*/

const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});


/*==================== Download CV ====================*/

document.getElementById("downloadCV").addEventListener("click", function (e) {
    e.preventDefault();

    const localFile = "Mohamed_Hasan(Front End).pdf";

    const driveFile = "https://drive.google.com/uc?export=download&id=1uU5StjCAYx8v8Q_PLdFtzbbVmoqM0g-u";

    fetch(localFile, { method: "HEAD" })
      .then((res) => {
        if (res.ok) {
          const link = document.createElement("a");
          link.href = localFile;
          link.download = "Mohamed_Hasan-CV.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          throw new Error("Local file not found");
        }
      })
      .catch(() => {
        window.location.href = driveFile;
      });
  });
  const track = document.getElementById("sliderTrack");
    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.getElementById("dots");
    const totalSlides = slides.length;

    let currentIndex = 0;
    let interval = setInterval(nextSlide, 4000);

    // Create dots
    slides.forEach((_, i) => {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function goToSlide(index) {
      currentIndex = index;
      updateSlider();
      resetInterval();
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateSlider();
    }

    function updateSlider() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach(dot => dot.classList.remove("active"));
      dots[currentIndex].classList.add("active");
    }

    function resetInterval() {
      clearInterval(interval);
      interval = setInterval(nextSlide, 4000);
    }

    // Drag / Swipe
    let startX = 0;
    let isDragging = false;

    track.addEventListener("mousedown", (e) => {
      isDragging = true;
      startX = e.clientX;
      clearInterval(interval);
    });

    track.addEventListener("mouseup", (e) => {
      if (!isDragging) return;
      let diff = e.clientX - startX;
      if (diff > 50) { currentIndex = (currentIndex - 1 + totalSlides) % totalSlides; }
      else if (diff < -50) { currentIndex = (currentIndex + 1) % totalSlides; }
      updateSlider();
      resetInterval();
      isDragging = false;
    });

    track.addEventListener("mouseleave", () => { isDragging = false; });