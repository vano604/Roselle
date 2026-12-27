// Coșul de cumpărături Roselle
function citesteCos() {
    try {
        const date = JSON.parse(localStorage.getItem("cos") || "[]");
        return Array.isArray(date) ? date.map(p => ({
            ...p,
            cantitate: Math.max(1, Number(p.cantitate) || 1),
            pret: Number(p.pret) || 0
        })) : [];
    } catch (eroare) {
        return [];
    }
}

let cos = citesteCos();

function salveazaCos() {
    localStorage.setItem("cos", JSON.stringify(cos));
    actualizeazaContor();
}

function actualizeazaContor() {
    const el = document.getElementById("cart-count");
    if (!el) return;
    el.textContent = cos.reduce((total, produs) => total + (Number(produs.cantitate) || 0), 0);
}

function schimbaCantitateProdus(nume, pret, img, diferenta) {
    let produs = cos.find(p => p.nume === nume);

    if (!produs && diferenta > 0) {
        cos.push({ nume, pret: Number(pret) || 0, img, cantitate: 1 });
    } else if (produs) {
        produs.cantitate = (Number(produs.cantitate) || 1) + diferenta;
        if (produs.cantitate <= 0) {
            cos = cos.filter(p => p.nume !== nume);
        }
    }

    salveazaCos();
    actualizeazaControaleProduse();
    if (document.getElementById("cart-list")) afiseazaCos();
}

function adaugaProdus(nume, pret, img) {
    schimbaCantitateProdus(nume, pret, img, 1);
}

// Pregătește fiecare card și afișează butonul sau selectorul de cantitate.
function actualizeazaControaleProduse() {
    document.querySelectorAll(".menu-list .menu-item").forEach(card => {
        const nume = card.querySelector(".name")?.textContent.trim();
        const imagine = card.querySelector(".menu-image")?.getAttribute("src");
        const pretText = card.querySelector(".pret")?.textContent || "";
        const potrivirePret = pretText.match(/[0-9]+(?:[.,][0-9]+)?/);
        const pret = potrivirePret ? Number(potrivirePret[0].replace(",", ".")) : 0;
        if (!nume || !imagine) return;

        // Mută butonul într-o zonă separată, consistentă pentru toate cardurile.
        let zona = card.querySelector(".adauga");
        if (!zona) {
            zona = document.createElement("div");
            zona.className = "adauga";
            card.appendChild(zona);
        }
        // Elimină vechiul buton cu onclick inline, dacă există.
        card.querySelectorAll(".info > .cumpar").forEach(el => el.remove());

        const produs = cos.find(p => p.nume === nume);
        zona.replaceChildren();

        if (produs) {
            const control = document.createElement("div");
            control.className = "product-quantity";
            control.innerHTML = `
                ${produs.cantitate > 1 ? '<button type="button" class="quantity-btn" data-cart-action="minus" aria-label="Scade cantitatea">−</button>' : ""}
                <span class="quantity-value">${produs.cantitate}</span>
                <button type="button" class="quantity-btn" data-cart-action="plus" aria-label="Mărește cantitatea">+</button>
            `;
            zona.appendChild(control);
        } else {
            const buton = document.createElement("button");
            buton.type = "button";
            buton.className = "cumpar product-cart-control";
            buton.dataset.cartAction = "add";
            buton.textContent = "Adaugă în coș";
            zona.appendChild(buton);
        }

        zona.dataset.productName = nume;
        zona.dataset.productPrice = String(produs?.pret ?? pret);
        zona.dataset.productImage = imagine;
    });
}

// Un singur handler pentru butoanele create dinamic.
document.addEventListener("click", function(event) {
    const buton = event.target.closest("[data-cart-action]");
    if (!buton) return;

    const zona = buton.closest(".adauga");
    if (!zona) return;

    const nume = zona.dataset.productName;
    const pret = Number(zona.dataset.productPrice) || 0;
    const img = zona.dataset.productImage;
    const actiune = buton.dataset.cartAction;

    if (actiune === "add" || actiune === "plus") {
        schimbaCantitateProdus(nume, pret, img, 1);
    } else if (actiune === "minus") {
        schimbaCantitateProdus(nume, pret, img, -1);
    }
});

// Afișarea produselor în pagina coșului.
function afiseazaCos() {
    const lista = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-total");
    if (!lista || !totalEl) return;

    lista.replaceChildren();
    let total = 0;

    cos.forEach((produs, index) => {
        total += produs.pret * produs.cantitate;
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="cart-card">
                <button class="remove-btn" type="button" onclick="stergeProdus(${index})">❌</button>
                <img src="${produs.img}" class="cart-img" alt="${produs.nume}">
                <h4>${produs.nume}</h4>
                <p>${produs.pret} lei</p>
                <span class="badge">x${produs.cantitate}</span>
            </div>`;
        lista.appendChild(li);
    });

    totalEl.innerHTML = `<strong>Total: ${total} lei</strong>`;
}

function stergeProdus(index) {
    if (!cos[index]) return;
    cos.splice(index, 1);
    salveazaCos();
    afiseazaCos();
}

function maresteCantitate(index) {
    if (!cos[index]) return;
    cos[index].cantitate++;
    salveazaCos();
    afiseazaCos();
}

function scadeCantitate(index) {
    if (!cos[index]) return;
    if (cos[index].cantitate > 1) cos[index].cantitate--;
    else cos.splice(index, 1);
    salveazaCos();
    afiseazaCos();
}

function deschideCos() {
    const modal = document.getElementById("cart-modal");
    if (modal) modal.style.display = "block";
}

function inchideCos() {
    const modal = document.getElementById("cart-modal");
    if (modal) modal.style.display = "none";
}

function deschideComanda() {
    if (cos.length === 0) {
        alert("Coșul este gol!");
        return;
    }
    const modal = document.getElementById("order-modal");
    if (modal) modal.style.display = "block";
}

function inchideComanda() {
    const modal = document.getElementById("order-modal");
    if (modal) modal.style.display = "none";
}

function trimiteComanda(event) {
    event.preventDefault();
    alert("Comanda a fost trimisă!");
    cos = [];
    salveazaCos();
    afiseazaCos();
    inchideComanda();
}

document.addEventListener("DOMContentLoaded", function() {
    actualizeazaContor();
    actualizeazaControaleProduse();
    if (document.getElementById("cart-list")) afiseazaCos();
});
