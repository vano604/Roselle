/* Filtrarea produselor Roselle */
document.addEventListener("DOMContentLoaded", () => {
    const lista = document.querySelector(".menu-section.produse .menu-list");
    if (!lista) return;

    const produse = Array.from(lista.querySelectorAll(":scope > .menu-item"));

    // Clasificarea produselor din catalog: categorie și tip.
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
        "bază pentru gene": ["Machiaj", "Ochi"],
        "crema hidratanta": ["Îngrijirea tenului", "Îngrijire"],
        "ser facial": ["Îngrijirea tenului", "Îngrijire"],
        "apa micelara": ["Îngrijirea tenului", "Îngrijire"],
        "gel de curățare": ["Îngrijirea tenului", "Îngrijire"],
        "masca faciala": ["Îngrijirea tenului", "Îngrijire"],
        "oglinda cosmetica": ["Accesorii", "Accesorii"],
        "pensule pentru machiaj": ["Accesorii", "Accesorii"],
        "buretat pentru machiaj": ["Accesorii", "Accesorii"],
        "geanta cosmetica": ["Accesorii", "Accesorii"],
        "ondulator de gene": ["Accesorii", "Accesorii"]
    };

    const normalizare = text => text
        .toLocaleLowerCase("ro")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    produse.forEach(card => {
        const titlu = card.querySelector(".name")?.textContent.trim() || "";
        const pretText = card.querySelector(".pret")?.textContent || "";
        const pret = Number((pretText.match(/[\d.,]+/) || ["0"])[0].replace(",", "."));
        const date = clasificare[normalizare(titlu)] || ["Altele", "Altele"];

        card.dataset.nume = normalizare(titlu);
        card.dataset.pret = String(pret);
        card.dataset.categorie = date[0];
        card.dataset.tip = date[1];
    });

    const panou = document.getElementById("filtre-produse");
    if (!panou) return;

    const cautare = panou.querySelector("#cautare-produs");
    const pretMinim = panou.querySelector("#pret-minim");
    const pretMaxim = panou.querySelector("#pret-maxim");
    const categorie = panou.querySelector("#categorie-produs");
    const tip = panou.querySelector("#tip-produs");
    const resetare = panou.querySelector("#elimina-filtre");
    const rezultat = document.getElementById("rezultate-filtrare");

    function aplicaFiltre() {
        const termen = normalizare(cautare.value);
        const minim = pretMinim.value === "" ? null : Number(pretMinim.value);
        const maxim = pretMaxim.value === "" ? null : Number(pretMaxim.value);
        let vizibile = 0;

        produse.forEach(card => {
            const pret = Number(card.dataset.pret);
            const potrivire =
                card.dataset.nume.includes(termen) &&
                (minim === null || pret >= minim) &&
                (maxim === null || pret <= maxim) &&
                (!categorie.value || card.dataset.categorie === categorie.value) &&
                (!tip.value || card.dataset.tip === tip.value);

            card.hidden = !potrivire;
            if (potrivire) vizibile++;
        });

        rezultat.textContent = vizibile === 1
            ? "A fost găsit 1 produs"
            : `Au fost găsite ${vizibile} produse`;
        lista.classList.toggle("filtrare-fara-rezultate", vizibile === 0);
    }

    [cautare, pretMinim, pretMaxim, categorie, tip].forEach(control => {
        control.addEventListener(control.tagName === "INPUT" ? "input" : "change", aplicaFiltre);
    });

    resetare.addEventListener("click", () => {
        cautare.value = "";
        pretMinim.value = "";
        pretMaxim.value = "";
        categorie.value = "";
        tip.value = "";
        aplicaFiltre();
        cautare.focus();
    });

    aplicaFiltre();
});
