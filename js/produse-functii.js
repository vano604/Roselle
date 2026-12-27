/* Filtrarea produselor Roselle */

// Așteptăm încărcarea paginii înainte de a inițializa filtrele catalogului.
document.addEventListener("DOMContentLoaded", () => {
    // Identificăm lista produselor. Pe alte pagini scriptul nu face nimic.
    const lista = document.querySelector(".menu-section.produse .menu-list");
    if (!lista) return;

    // Memorăm cardurile pentru a le filtra fără să le reconstruim.
    const produse = Array.from(lista.querySelectorAll(":scope > .menu-item"));

    // Stabilim categoria și tipul fiecărui produs.
    const clasificare = {
        "rimel": ["Machiaj", "Ochi"],
        "ruj": ["Machiaj", "Buze"],
        "fond de ten": ["Machiaj", "Față"],
        "luciu de buze": ["Machiaj", "Buze"],
        "corector": ["Machiaj", "Față"],
        "pudra compacta": ["Machiaj", "Față"],
        "fard de obraz": ["Machiaj", "Față"],
        "iluminator": ["Machiaj", "Față"],
        "paleta de farduri": ["Machiaj", "Ochi"],
        "creion dermatograf": ["Machiaj", "Ochi"],
        "creion de buze": ["Machiaj", "Buze"],
        "gel pentru sprancene": ["Machiaj", "Ochi"],
        "primer pentru machiaj": ["Machiaj", "Față"],
        "spray de fixare": ["Machiaj", "Față"],
        "baza pentru gene": ["Machiaj", "Ochi"],
        "crema hidratanta": ["Îngrijirea tenului", "Îngrijire"],
        "ser facial": ["Îngrijirea tenului", "Îngrijire"],
        "apa micelara": ["Îngrijirea tenului", "Îngrijire"],
        "gel de curatare": ["Îngrijirea tenului", "Îngrijire"],
        "masca faciala": ["Îngrijirea tenului", "Îngrijire"],
        "oglinda cosmetica": ["Accesorii", "Accesorii"],
        "pensule pentru machiaj": ["Accesorii", "Accesorii"],
        "buretel pentru machiaj": ["Accesorii", "Accesorii"],
        "geanta cosmetica": ["Accesorii", "Accesorii"],
        "ondulator de gene": ["Accesorii", "Accesorii"]
    };

    // Eliminăm diferențele dintre litere mari, mici și diacritice.
    const normalizare = text => String(text || "")
        .toLocaleLowerCase("ro")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    // Salvăm numele, prețul, categoria și tipul în atributele fiecărui card.
    produse.forEach(card => {
        const titlu = card.querySelector(".name")?.textContent.trim() || "";
        const pretText = card.querySelector(".pret")?.textContent || "";
        const potrivirePret = pretText.match(/[\d.,]+/);
        const pret = potrivirePret
            ? Number(potrivirePret[0].replace(",", "."))
            : 0;
        const date = clasificare[normalizare(titlu)] || ["Altele", "Altele"];

        card.dataset.nume = normalizare(titlu);
        card.dataset.pret = String(pret);
        card.dataset.categorie = date[0];
        card.dataset.tip = date[1];
    });

    // Preluăm panoul de filtrare și controalele sale.
    const panou = document.getElementById("filtre-produse");
    if (!panou) return;

    const cautare = panou.querySelector("#cautare-produs");
    const pretMinim = panou.querySelector("#pret-minim");
    const pretMaxim = panou.querySelector("#pret-maxim");
    const categorie = panou.querySelector("#categorie-produs");
    const tip = panou.querySelector("#tip-produs");
    const resetare = panou.querySelector("#elimina-filtre");
    const rezultat = document.getElementById("rezultate-filtrare");

    // Verificăm existența tuturor controalelor înainte de a le folosi.
    if (!cautare || !pretMinim || !pretMaxim || !categorie || !tip || !resetare || !rezultat) {
        console.error("Panoul de filtrare nu conține toate câmpurile necesare.");
        return;
    }

    // Aplicăm toate criteriile de filtrare simultan.
    function aplicaFiltre() {
        const termen = normalizare(cautare.value);
        const minim = pretMinim.value === "" ? null : Number(pretMinim.value);
        const maxim = pretMaxim.value === "" ? null : Number(pretMaxim.value);
        let vizibile = 0;

        produse.forEach(card => {
            const pret = Number(card.dataset.pret);
            const sePotriveste =
                card.dataset.nume.includes(termen) &&
                (minim === null || pret >= minim) &&
                (maxim === null || pret <= maxim) &&
                (!categorie.value || card.dataset.categorie === categorie.value) &&
                (!tip.value || card.dataset.tip === tip.value);

            card.hidden = !sePotriveste;
            if (sePotriveste) vizibile++;
        });

        // Actualizăm mesajul cu numărul produselor găsite.
        rezultat.textContent = vizibile === 1
            ? "A fost găsit 1 produs"
            : `Au fost găsite ${vizibile} produse`;

        lista.classList.toggle("filtrare-fara-rezultate", vizibile === 0);
    }

    // Reaplicăm filtrele la fiecare modificare a câmpurilor.
    [cautare, pretMinim, pretMaxim, categorie, tip].forEach(control => {
        const eveniment = control.tagName === "INPUT" ? "input" : "change";
        control.addEventListener(eveniment, aplicaFiltre);
    });

    // Resetăm toate câmpurile și afișăm din nou întregul catalog.
    resetare.addEventListener("click", () => {
        cautare.value = "";
        pretMinim.value = "";
        pretMaxim.value = "";
        categorie.value = "";
        tip.value = "";

        aplicaFiltre();
        cautare.focus();
    });

    // Afișăm inițial toate produsele și numărul lor.
    aplicaFiltre();
});
