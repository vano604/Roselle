// Selectăm linkurile meniului și butoanele care deschid sau închid meniul mobil.
const navlinks=document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton=document.querySelector("#menu-open-button");
const menuCloseButton=document.querySelector("#menu-close-button");

// La apăsarea butonului de meniu, activăm sau dezactivăm meniul pentru mobil.
menuOpenButton.addEventListener("click", ()=>{
    //comutați vizibilitatea meniului mobil
    document.body.classList.toggle("show-mobile-menu");
});
//inchide meniul mobil
// Butonul de închidere reutilizează acțiunea butonului de deschidere pentru a ascunde meniul.
menuCloseButton.addEventListener("click",()=>menuOpenButton.click());
//inchide meniul mobil fara x
// După alegerea unei secțiuni, închidem automat meniul mobil.
navlinks.forEach(link=>{
    link.addEventListener("click", () => menuOpenButton.click());
})

//swiper
// Inițializăm caruselul principal și setăm navigarea, paginarea și numărul de slide-uri vizibile.
const swiper = new Swiper('.slider-wrapper', {
    loop: true,
    grapCursor: true,
    spaceBetween: 25,
  
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
  
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
//
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
  })





// schimbarea anului
// Actualizează automat anul afișat în subsolul paginii.
function updateYear() {
    const yearElement = document.getElementById("year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

updateYear();



// Pregătim animația de apariție a secțiunilor după încărcarea documentului.
document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll(".section");

    // Verificăm poziția secțiunilor și le afișăm când intră în zona vizibilă a ecranului.
    function revealSections() {
        const triggerBottom = window.innerHeight * 0.8;

        sections.forEach((section) => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < triggerBottom) {
                section.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", revealSections);
    revealSections(); // Verifică secțiunile la încărcare
});


// Verifică dacă există un utilizator autentificat înainte de accesarea zonei de cont.
function contSubmit() {
        // Firebase config
  // Configurația proiectului Firebase utilizat de zona de cont.
  const firebaseConfig = {
  apiKey: "AIzaSyAL6fva7-4fF_fEthHkwtzVfKslupE9H0k",
  authDomain: "roselle-8a050.firebaseapp.com",
  projectId: "roselle-8a050",
  storageBucket: "roselle-8a050.firebasestorage.app",
  messagingSenderId: "119645062291",
  appId: "1:119645062291:web:23c291fbbda99fde89f966",
  measurementId: "G-Q9JK85ETG3"
};
    firebase.initializeApp(firebaseConfig);
    const database = firebase.database();
    
    // inregistrare
    let currentUser = JSON.parse(localStorage.getItem('currentUser') || "null");
    if(!currentUser){ window.location.href="inreg.html"; }

}