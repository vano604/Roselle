// Încarcă produsele salvate în coșul browserului.
let cos = [];
try {
    const cosSalvat = JSON.parse(localStorage.getItem("cos") || "[]");
    cos = Array.isArray(cosSalvat) ? cosSalvat : [];
} catch (eroare) {
    console.error("Coșul salvat nu a putut fi citit:", eroare);
    cos = [];
}

// Păstrează temporar cantitățile alese pe cardurile produselor.
const cantitatiTemporare = Object.create(null);

// Salvează coșul și actualizează indicatorul din meniu.
function salveazaCos() {
    localStorage.setItem("cos", JSON.stringify(cos));
    actualizeazaContor();
}

// Calculează numărul total de produse din coș.
function actualizeazaContor() {
    const total = cos.reduce((suma, produs) => {
        return suma + (Number(produs.cantitate) || 0);
    }, 0);

    document.querySelectorAll(".cosulet").forEach(link => {
        let indicator = link.querySelector(".cart-count-badge");
        if (!indicator) {
            indicator = document.createElement("span");
            indicator.className = "cart-count-badge";
            link.appendChild(indicator);
        }
        indicator.textContent = total;
        indicator.setAttribute("aria-label", total + " produse în coș");
    });

    const indicatorVechi = document.getElementById("cart-count");
    if (indicatorVechi) indicatorVechi.textContent = total;

    actualizeazaPrevizualizareCos();
}

// Creează lista scurtă care apare când cursorul ajunge pe coșul din meniu.
function actualizeazaPrevizualizareCos() {
    document.querySelectorAll(".cosulet").forEach(link => {
        let previzualizare = link.querySelector(".cart-hover-preview");
        if (!previzualizare) {
            link.innerHTML = '<i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>';
            const badge = document.createElement("span");
            badge.className = "cart-count-badge";
            badge.textContent = cos.reduce((suma, produs) => suma + (Number(produs.cantitate) || 0), 0);
            link.appendChild(badge);
            previzualizare = document.createElement("div");
            previzualizare.className = "cart-hover-preview";
            previzualizare.setAttribute("aria-label", "Produsele din coș");
            link.appendChild(previzualizare);
        }

        previzualizare.innerHTML = "";
        const titlu = document.createElement("p");
        titlu.className = "cart-preview-title";
        titlu.textContent = "Produse în coș";
        previzualizare.appendChild(titlu);

        if (cos.length === 0) {
            const gol = document.createElement("p");
            gol.className = "cart-preview-empty";
            gol.textContent = "Coșul este momentan gol.";
            previzualizare.appendChild(gol);
            return;
        }

        let total = 0;
        cos.forEach(produs => {
            const rand = document.createElement("div");
            rand.className = "cart-preview-item";

            const imagine = document.createElement("img");
            let sursa = produs.img || "";
            if (sursa.startsWith("../imagini/") && !window.location.pathname.includes("/pagini/")) {
                sursa = sursa.replace("../", "");
            }
            imagine.src = sursa;
            imagine.alt = produs.nume || "Produs";

            const detalii = document.createElement("div");
            const nume = document.createElement("strong");
            nume.textContent = produs.nume || "Produs";
            const cantitate = document.createElement("small");
            cantitate.textContent = "Cantitate: " + (Number(produs.cantitate) || 0);
            detalii.append(nume, cantitate);

            const pret = document.createElement("span");
            const valoare = (Number(produs.pret) || 0) * (Number(produs.cantitate) || 0);
            total += valoare;
            pret.textContent = valoare.toFixed(2) + " MDL";

            rand.append(imagine, detalii, pret);
            previzualizare.appendChild(rand);
        });

        const suma = document.createElement("p");
        suma.className = "cart-preview-total";
        suma.textContent = "Total: " + total.toFixed(2) + " MDL";
        previzualizare.appendChild(suma);

        const deschidere = document.createElement("button");
        deschidere.type = "button";
        deschidere.className = "cart-preview-open";
        deschidere.textContent = "Vezi coșul";
        deschidere.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            window.location.href = link.href;
        });
        previzualizare.appendChild(deschidere);
    });
}

// Începe selectarea cantității pentru un produs.
function adaugaProdus(nume, pret, img) {
    if (!nume) return;

    if (cantitatiTemporare[nume] == null) {
        cantitatiTemporare[nume] = 1;
    }

    actualizeazaControaleProduse();
}

// Modifică temporar cantitatea selectată pe card.
function schimbaCantitateTemporara(nume, diferenta) {
    if (!nume) return;

    const cantitateCurenta = cantitatiTemporare[nume] || 1;
    const cantitateNoua = cantitateCurenta + diferenta;

    if (cantitateNoua < 1) {
        delete cantitatiTemporare[nume];
    } else {
        cantitatiTemporare[nume] = cantitateNoua;
    }

    actualizeazaControaleProduse();
}

// Confirmă produsul și îl adaugă în coș.
function confirmaProdus(nume, pret, img) {
    const cantitate = cantitatiTemporare[nume];
    if (!cantitate) return;

    const pretNumeric = Number(pret) || 0;
    const produsExistent = cos.find(produs => produs.nume === nume);

    if (produsExistent) {
        produsExistent.pret = pretNumeric;
        produsExistent.img = img;
        produsExistent.cantitate =
            (Number(produsExistent.cantitate) || 0) + cantitate;
    } else {
        cos.push({
            nume: nume,
            pret: pretNumeric,
            img: img,
            cantitate: cantitate
        });
    }

    delete cantitatiTemporare[nume];
    salveazaCos();
    actualizeazaControaleProduse();
}

// Actualizează butoanele și selectorul de cantitate de pe fiecare card.
function actualizeazaControaleProduse() {
    document.querySelectorAll(".menu-list .menu-item").forEach(card => {
        const numeElement = card.querySelector(".name");
        const imagineElement = card.querySelector(".menu-image");
        const pretElement = card.querySelector(".pret");

        const nume = numeElement?.textContent.trim();
        const imagine = imagineElement?.getAttribute("src");
        const pretText = pretElement?.textContent || "";
        const potrivirePret = pretText.match(/\d+(?:[.,]\d+)?/);
        const pret = potrivirePret
            ? Number(potrivirePret[0].replace(",", "."))
            : 0;

        if (!nume || !imagine) return;

        let zona = card.querySelector(".adauga");

        if (!zona) {
            zona = document.createElement("div");
            zona.className = "adauga";
            card.appendChild(zona);
        }

        // Elimină butoanele vechi plasate direct în zona imaginii.
        card.querySelectorAll(".info > .cumpar").forEach(element => {
            element.remove();
        });

        zona.innerHTML = "";
        card.classList.toggle("is-selecting", cantitatiTemporare[nume] != null);
        zona.dataset.productName = nume;
        zona.dataset.productPrice = String(pret);
        zona.dataset.productImage = imagine;

        const cantitate = cantitatiTemporare[nume];

        if (cantitate != null) {
            const control = document.createElement("div");
            control.className = "product-quantity";

            // Butonul minus apare doar când cantitatea este mai mare decât unu.
            if (cantitate > 1) {
                const butonMinus = document.createElement("button");
                butonMinus.type = "button";
                butonMinus.className = "quantity-btn";
                butonMinus.dataset.action = "minus";
                butonMinus.textContent = "−";
                control.appendChild(butonMinus);
            }

            const valoare = document.createElement("span");
            valoare.className = "quantity-value";
            valoare.textContent = cantitate;
            control.appendChild(valoare);

            const butonPlus = document.createElement("button");
            butonPlus.type = "button";
            butonPlus.className = "quantity-btn";
            butonPlus.dataset.action = "plus";
            butonPlus.textContent = "+";
            control.appendChild(butonPlus);

            zona.appendChild(control);

            const butonConfirmare = document.createElement("button");
            butonConfirmare.type = "button";
            butonConfirmare.className = "cumpar confirm-cart-btn";
            butonConfirmare.dataset.action = "confirm";
            butonConfirmare.textContent = "Confirmă";
            zona.appendChild(butonConfirmare);
        } else {
            const butonAdaugare = document.createElement("button");
            butonAdaugare.type = "button";
            butonAdaugare.className = "cumpar product-cart-control";
            butonAdaugare.dataset.action = "start";
            butonAdaugare.innerHTML = '<i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>';
            butonAdaugare.setAttribute("aria-label", "Adaugă " + nume + " în coș");
            zona.appendChild(butonAdaugare);
        }
    });
}

// Gestionează clicurile pe butoanele create dinamic în cardurile produselor.
document.addEventListener("click", function (event) {
    const buton = event.target.closest("[data-action]");
    if (!buton) return;

    const zona = buton.closest(".adauga");
    if (!zona) return;

    const nume = zona.dataset.productName;
    const pret = Number(zona.dataset.productPrice) || 0;
    const imagine = zona.dataset.productImage;

    switch (buton.dataset.action) {
        case "start":
            adaugaProdus(nume, pret, imagine);
            break;
        case "plus":
            schimbaCantitateTemporara(nume, 1);
            break;
        case "minus":
            schimbaCantitateTemporara(nume, -1);
            break;
        case "confirm":
            confirmaProdus(nume, pret, imagine);
            break;
    }
});

// Afișează produsele din coș și calculează valoarea totală.
function afiseazaCos() {
    const lista = document.getElementById("cart-list");
    const totalElement = document.getElementById("cart-total");

    // Funcția poate fi apelată și pe pagini care nu conțin coșul.
    if (!lista || !totalElement) return;

    lista.innerHTML = "";
    let total = 0;

    cos.forEach((produs, index) => {
        const pret = Number(produs.pret) || 0;
        const cantitate = Number(produs.cantitate) || 0;
        total += pret * cantitate;

        const element = document.createElement("li");
        const card = document.createElement("div");
        card.className = "cart-card";

        const butonStergere = document.createElement("button");
        butonStergere.type = "button";
        butonStergere.className = "remove-btn";
        butonStergere.textContent = "❌";
        butonStergere.setAttribute("aria-label", "Șterge o bucată");
        butonStergere.addEventListener("click", function () {
            stergeProdus(index);
        });

        const imagine = document.createElement("img");
        imagine.src = produs.img || "";
        imagine.alt = produs.nume || "Produs";
        imagine.className = "cart-img";

        const titlu = document.createElement("h4");
        titlu.textContent = produs.nume || "Produs";

        const pretElement = document.createElement("p");
        pretElement.textContent = pret + " MDL";

        const etichetaCantitate = document.createElement("span");
        etichetaCantitate.className = "badge";
        etichetaCantitate.textContent = "x" + cantitate;

        card.append(
            butonStergere,
            imagine,
            titlu,
            pretElement,
            etichetaCantitate
        );

        element.appendChild(card);
        lista.appendChild(element);
    });

    totalElement.innerHTML =
        "<strong>Total: " + Number(total.toFixed(2)) + " MDL</strong>";
}

// Scade o bucată sau elimină produsul dacă a rămas doar una.
function stergeProdus(index) {
    if (!cos[index]) return;

    if (Number(cos[index].cantitate) > 1) {
        cos[index].cantitate--;
    } else {
        cos.splice(index, 1);
    }

    salveazaCos();
    afiseazaCos();

    // Dacă ultimul produs a fost eliminat din pagina coșului, revenim la catalog.
    if (cos.length === 0 && window.location.pathname.includes("/pagini/cos.html")) {
        setTimeout(() => {
            window.location.href = "produse.html#menu";
        }, 350);
    }
}

// Deschide fereastra coșului, dacă există pe pagina curentă.
function deschideCos() {
    const fereastra = document.getElementById("cart-modal");
    if (fereastra) fereastra.style.display = "block";
}

// Închide fereastra coșului, dacă există.
function inchideCos() {
    const fereastra = document.getElementById("cart-modal");
    if (fereastra) fereastra.style.display = "none";
}

// Mărește cantitatea unui produs deja adăugat în coș.
function maresteCantitate(index) {
    if (!cos[index]) return;

    cos[index].cantitate = (Number(cos[index].cantitate) || 0) + 1;
    salveazaCos();
    afiseazaCos();
}

// Micșorează cantitatea unui produs sau îl elimină.
function scadeCantitate(index) {
    if (!cos[index]) return;

    if (Number(cos[index].cantitate) > 1) {
        cos[index].cantitate--;
    } else {
        cos.splice(index, 1);
    }

    salveazaCos();
    afiseazaCos();
}

// Deschide formularul de comandă doar dacă există produse în coș.
function deschideComanda() {
    if (cos.length === 0) {
        alert("Coșul este gol!");
        return;
    }

    const fereastra = document.getElementById("order-modal");
    if (fereastra) fereastra.style.display = "block";
}

// Închide formularul de comandă.
function inchideComanda() {
    const fereastra = document.getElementById("order-modal");
    if (fereastra) fereastra.style.display = "none";
}

// Gestionează trimiterea formularului și golește coșul local.
function trimiteComanda(event) {
    event.preventDefault();

    if (cos.length === 0) {
        alert("Coșul este gol!");
        inchideComanda();
        return;
    }

    alert("Comanda a fost trimisă!");

    cos = [];
    localStorage.removeItem("cos");

    afiseazaCos();
    actualizeazaContor();
    inchideComanda();
    setTimeout(() => {
        window.location.href = "produse.html#menu";
    }, 350);
}

// Inițializează elementele paginii după încărcarea documentului.
document.addEventListener("DOMContentLoaded", function () {
    actualizeazaContor();
    actualizeazaControaleProduse();
    afiseazaCos();
});
