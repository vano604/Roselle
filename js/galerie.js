// Selectează toate imaginile și elementele modalului
// Selectăm imaginile galeriei și controalele ferestrei de previzualizare.
const images = document.querySelectorAll(".gallery-list img");
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Reținem poziția imaginii deschise pentru navigarea înainte și înapoi.
let currentImageIndex = 0;

// Asigură-te că elementele există înainte de a adăuga evenimente
// Activăm funcțiile galeriei numai dacă toate elementele necesare există în HTML.
if (images.length && imageModal && modalImage && prevBtn && nextBtn) {
    // Deschide imaginea în modal
    // Asociem fiecărei imagini un clic care deschide previzualizarea ei.
    images.forEach((img, index) => {
        img.addEventListener("click", () => {
            imageModal.style.display = "flex";
            modalImage.src = img.src;
            currentImageIndex = index;
        });
    });

    // Închide modalul dacă faci clic în afara imaginii
    // Permitem închiderea ferestrei când utilizatorul apasă pe fundalul modalului.
    imageModal.addEventListener("click", (e) => {
        if (e.target === imageModal || e.target === modalImage) {
            imageModal.style.display = "none";
        }
    });

    // Navighează la imaginea anterioară
    // Butonul anterior mută selecția la imaginea precedentă, circular.
    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Previne închiderea modalului
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        modalImage.src = images[currentImageIndex].src;
    });

    // Navighează la imaginea următoare
    // Butonul următor mută selecția la imaginea următoare, circular.
    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Previne închiderea modalului
        currentImageIndex = (currentImageIndex + 1) % images.length;
        modalImage.src = images[currentImageIndex].src;
    });

    // Închide modalul la apăsarea tastei Esc
    // Tasta Escape închide previzualizarea dacă aceasta este deschisă.
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && imageModal.style.display === "flex") {
            imageModal.style.display = "none";
        }
    });
} else {
    console.error("Elemente lipsă: verifică structura HTML.");
}