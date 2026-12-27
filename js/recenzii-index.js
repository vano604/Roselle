
// ========================================
// FIREBASE
// ========================================

// Datele de configurare identifică proiectul Firebase folosit pentru recenzii.
const firebaseConfig = {
    apiKey: "AIzaSyAL6fva7-4fF_fEthHkwtzVfKslupE9H0k",
    authDomain: "roselle-8a050.firebaseapp.com",
    projectId: "roselle-8a050",
    storageBucket: "roselle-8a050.firebasestorage.app",
    messagingSenderId: "119645062291",
    appId: "1:119645062291:web:23c291fbbda99fde89f966",
    measurementId: "G-Q9JK85ETG3"
};

// Inițializare Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Obținem referința la baza de date Realtime Database.
const database = firebase.database();


// ========================================
// UTILIZATORUL CURENT
// ========================================

// Citim utilizatorul salvat local pentru a verifica dacă poate publica și reacționa.
let currentUser = null;
try {
    currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
} catch (eroare) {
    console.error("Datele utilizatorului nu au putut fi citite:", eroare);
    currentUser = null;
}

// Păstrăm instanța caruselului pentru a o putea distruge înainte de recreare.


let reviewsSwiper = null;
// ========================================
// VERIFICARE AUTENTIFICARE
// ========================================

// După încărcarea HTML-ului, verificăm autentificarea și afișăm recenziile.
document.addEventListener("DOMContentLoaded", function () {

    const message = document.getElementById("reviewLoginMessage");
    const button = document.getElementById("addReviewButton");

    if (!currentUser) {

        if (message) {
            message.innerHTML =
                'Pentru a scrie o recenzie, <a href="pagini/inreg.html">autentifică-te</a>.';
        }

        if (button) {
            button.disabled = true;
        }

    } else {

        if (message) {
            message.textContent = "Ne bucurăm să aflăm părerea ta!";
        }

        if (button) {
            button.disabled = false;
        }
    }

    showReviews();
});


// ========================================
// ADAUGARE RECENZIE
// ========================================

// Creează o recenzie nouă și o salvează în colecția «reviews» din Firebase.
function addReview() {

    if (!currentUser) {
        alert("Trebuie să fii autentificat!");
        return;
    }

    const input = document.getElementById("reviewInput");

    if (!input) return;

    const text = input.value.trim();

    if (!text) {
        alert("Scrie textul recenziei!");
        return;
    }

    // Pregătim datele recenziei: autor, avatar, text, rol, reacții și momentul publicării.
    const review = {

        name: currentUser.name,

        avatar: currentUser.avatar || "imagini/logo imag.png",

        text: text,

        role: currentUser.role || "user",

        likes: [],

        dislikes: [],

        timestamp: Date.now()
    };

    database.ref("reviews").push(review)

        .then(() => {

            input.value = "";

            showReviews();

        })

        .catch(error => {

            alert("Eroare la adăugarea recenziei: " + error.message);

        });
}


// ========================================
// AFIȘARE RECENZII
// ========================================

// Citește recenziile din Firebase, le ordonează și construiește cardurile în pagină.
function showReviews() {

    const div = document.getElementById("reviewsList");

    if (!div) return;

    div.innerHTML = `
        <div class="swiper-slide">
            Se încarcă recenziile...
        </div>
    `;

    database.ref("reviews").once("value")

        .then(snapshot => {

            const reviews = snapshot.val();

            div.innerHTML = "";

            if (!reviews) {

                destroyReviewsSwiper();

                const empty = document.createElement("div");

                empty.className = "swiper-slide";

                empty.textContent = "Nu există încă recenzii.";

                div.appendChild(empty);

                return;
            }

            // Transformăm recenziile în array
            // Transformăm obiectul primit din Firebase într-o listă și punem cele mai noi recenzii primele.
            const reviewsArr = Object.keys(reviews)

                .map(key => ({
                    id: key,
                    ...reviews[key]
                }))

                .sort((a, b) => b.timestamp - a.timestamp);


            // Creăm fiecare card
            reviewsArr.forEach(r => {

                r.likes = r.likes || [];

                r.dislikes = r.dislikes || [];

                const liked = currentUser &&
                    r.likes.includes(currentUser.name);

                const disliked = currentUser &&
                    r.dislikes.includes(currentUser.name);


                // Dreptul de ștergere
                // Stabilim dacă utilizatorul curent este autorul recenziei sau administrator.
                const canDelete = currentUser && (

                    currentUser.name === r.name ||

                    (
                        currentUser.role === "admin" &&
                        r.role === "user"
                    )

                );


                // CARD
                // Construim cardul recenziei și elementele sale folosind DOM.
                const card = document.createElement("div");

                card.className = "review-card swiper-slide";


                // UTILIZATOR
                const user = document.createElement("div");

                user.className = "review-user";


                // FOTOGRAFIE
                const avatar = document.createElement("img");

                avatar.src = r.avatar || "imagini/logo imag.png";

                avatar.alt = "Fotografia utilizatorului";

                avatar.onerror = function () {
                    this.onerror = null;
                    this.src = "imagini/logo imag.png";
                };


                // NUME
                const name = document.createElement("h3");

                name.textContent = r.name || "Utilizator";


                user.appendChild(avatar);

                user.appendChild(name);


                // TEXTUL RECENZIEI
                const reviewText = document.createElement("p");

                reviewText.className = "review-text";

                reviewText.textContent = r.text || "";


                // BUTOANE
                const actions = document.createElement("div");

                actions.className = "review-actions";


                // LIKE
                const likeButton = document.createElement("button");

                likeButton.type = "button";

                likeButton.innerHTML = `👍 ${r.likes.length}`;

                if (liked) {
                    likeButton.style.background = "#8f8";
                }

                likeButton.onclick = function () {

                    toggleLike(r.id, "like");

                };


                // DISLIKE
                const dislikeButton = document.createElement("button");

                dislikeButton.type = "button";

                dislikeButton.innerHTML = `👎 ${r.dislikes.length}`;

                if (disliked) {
                    dislikeButton.style.background = "#f88";
                }

                dislikeButton.onclick = function () {

                    toggleLike(r.id, "dislike");

                };


                actions.appendChild(likeButton);

                actions.appendChild(dislikeButton);


                // ȘTERGERE
                if (canDelete) {

                    const deleteButton = document.createElement("button");

                    deleteButton.type = "button";

                    deleteButton.textContent = "🗑 Șterge";

                    deleteButton.onclick = function () {

                        deleteReview(r.id);

                    };

                    actions.appendChild(deleteButton);
                }


                // ADĂUGĂM ELEMENTELE ÎN CARD
                card.appendChild(user);

                card.appendChild(reviewText);

                card.appendChild(actions);

                div.appendChild(card);

            });


            // INIȚIALIZARE SWIPER
            initializeReviewsSwiper(reviewsArr.length);

        })

        .catch(error => {

            div.textContent =
                "Eroare la încărcarea recenziilor: " + error.message;

        });
}


// ========================================
// DISTRUGERE VECHIUL CARUSEL
// ========================================

// Oprește și elimină instanța Swiper veche înainte de a reconstrui caruselul.
function destroyReviewsSwiper() {

    if (reviewsSwiper) {

        reviewsSwiper.destroy(true, true);

        reviewsSwiper = null;

    }
}


// ========================================
// INIȚIALIZARE CARUSEL
// ========================================

// Configurează caruselul recenziilor în funcție de numărul de carduri și lățimea ecranului.
function initializeReviewsSwiper(numberOfReviews) {

    const slider = document.querySelector(".reviews-slider");

    if (!slider) return;

    // Verificăm dacă Swiper este încărcat
    if (typeof Swiper === "undefined") {

        console.error("Swiper nu a fost încărcat!");

        return;
    }

    const pagination = slider.querySelector(".swiper-pagination");

    const nextButton = slider.querySelector(".swiper-button-next");

    const prevButton = slider.querySelector(".swiper-button-prev");

    const wrapper = slider.querySelector(".swiper-wrapper");

    if (!pagination || !nextButton || !prevButton || !wrapper) {

        console.error("Structura HTML a caruselului este incompletă!");

        return;
    }

    destroyReviewsSwiper();

    if (numberOfReviews === 0) return;


    reviewsSwiper = new Swiper(slider, {

        loop: numberOfReviews > 3,

        spaceBetween: 25,

        grabCursor: true,

        speed: 700,

        slidesPerView: 1,

        observer: true,

        observeParents: true,

        pagination: {

            el: pagination,

            clickable: true

        },

        navigation: {

            nextEl: nextButton,

            prevEl: prevButton

        },

        breakpoints: {

            0: {

                slidesPerView: 1

            },

            650: {

                slidesPerView: 2

            },

            950: {

                slidesPerView: 3

            }

        }

    });

}


// ========================================
// LIKE ȘI DISLIKE
// ========================================

// Adaugă sau retrage reacția utilizatorului; o recenzie nu poate avea simultan like și dislike de la aceeași persoană.
function toggleLike(key, type) {

    if (!currentUser) {

        alert("Trebuie să fii autentificat!");

        return;
    }

    const reviewRef = database.ref("reviews/" + key);

    reviewRef.once("value")

        .then(snapshot => {

            const r = snapshot.val();

            if (!r) return;

            let likes = r.likes || [];

            let dislikes = r.dislikes || [];


            if (type === "like") {

                // Eliminăm dislike
                dislikes = dislikes.filter(
                    user => user !== currentUser.name
                );

                // Adăugăm sau eliminăm like
                if (likes.includes(currentUser.name)) {

                    likes = likes.filter(
                        user => user !== currentUser.name
                    );

                } else {

                    likes.push(currentUser.name);

                }

            }


            if (type === "dislike") {

                // Eliminăm like
                likes = likes.filter(
                    user => user !== currentUser.name
                );

                // Adăugăm sau eliminăm dislike
                if (dislikes.includes(currentUser.name)) {

                    dislikes = dislikes.filter(
                        user => user !== currentUser.name
                    );

                } else {

                    dislikes.push(currentUser.name);

                }

            }


            return reviewRef.update({

                likes: likes,

                dislikes: dislikes

            });

        })

        .then(() => {

            showReviews();

        })

        .catch(error => {

            alert("Eroare: " + error.message);

        });

}


// ========================================
// ȘTERGERE RECENZIE
// ========================================

// Șterge recenzia numai după confirmare și după verificarea drepturilor utilizatorului.
function deleteReview(key) {

    if (!currentUser) return;

    if (!confirm("Sigur dorești să ștergi această recenzie?")) {

        return;
    }

    const reviewRef = database.ref("reviews/" + key);

    reviewRef.once("value")

        .then(snapshot => {

            const r = snapshot.val();

            if (!r) return Promise.reject(
                new Error("Recenzia nu există.")
            );

            // Verificăm drepturile
            const canDelete =
                currentUser.name === r.name ||
                (
                    currentUser.role === "admin" &&
                    r.role === "user"
                );

            if (!canDelete) {

                alert("Nu ai dreptul să ștergi această recenzie!");

                return;
            }

            return reviewRef.remove();

        })

        .then(() => {

            showReviews();

        })

        .catch(error => {

            alert("Eroare la ștergere: " + error.message);

        });

}
