// Încărcăm coșul salvat în browser; dacă nu există, pornim cu un coș gol.
let cos = JSON.parse(localStorage.getItem("cos") || "[]");
// Păstrăm separat cantitățile selectate pe carduri până când utilizatorul confirmă adăugarea.

// Salvează coșul în localStorage și actualizează numărul afișat lângă pictograma coșului.
function salveazaCos() {
    localStorage.setItem("cos", JSON.stringify(cos));
    actualizeazaContor();
}

// Calculează numărul total de bucăți din coș și îl afișează în indicatorul din meniu.
function actualizeazaContor() {
    const total = cos.reduce((s, p) => s + (Number(p.cantitate) || 0), 0);
    const el = document.getElementById("cart-count");
    if (el) el.innerText = total;
}

// Primul clic doar selectează cantitatea. Coșul se actualizează la Confirmă.
// Pornește selectarea cantității pentru un produs; coșul se modifică doar după confirmare.
function adaugaProdus(nume, pret, img) {
    if (cantitatiTemporare[nume] == null) cantitatiTemporare[nume] = 1;
    actualizeazaControaleProduse();
}

// Mărește sau micșorează cantitatea selectată pe card, fără să salveze încă în coș.
function schimbaCantitateTemporara(nume, diferenta) {
    const urmatoare = (cantitatiTemporare[nume] || 1) + diferenta;
    if (urmatoare < 1) {
        delete cantitatiTemporare[nume];
    } else {
        cantitatiTemporare[nume] = urmatoare;
    }
    actualizeazaControaleProduse();
}

// Adaugă produsul confirmat în coș sau mărește cantitatea dacă produsul există deja.
    const cantitate = cantitatiTemporare[nume];
    if (!cantitate) return;

    const produs = cos.find(p => p.nume === nume);
    if (produs) {
        produs.pret = Number(pret) || Number(produs.pret) || 0;
        produs.cantitate = (Number(produs.cantitate) || 0) + cantitate;
    } else {
        cos.push({ nume, pret, img, cantitate });
    }

    delete cantitatiTemporare[nume];
    salveazaCos();
    actualizeazaControaleProduse();
}

// Actualizează butoanele fiecărui card: «Adaugă în coș» sau selectorul de cantitate și «Confirmă».
    document.querySelectorAll(".menu-list .menu-item").forEach(card => {
        const nume = card.querySelector(".name")?.textContent.trim();
        const imagine = card.querySelector(".menu-image")?.getAttribute("src");
        const pretText = card.querySelector(".pret")?.textContent || "";
        const potrivirePret = pretText.match(/\d+(?:[.,]\d+)?/);
        const pret = potrivirePret ? Number(potrivirePret[0].replace(",", ".")) : 0;
        if (!nume || !imagine) return;

        let zona = card.querySelector(".adauga");
        if (!zona) {
            zona = document.createElement("div");
            zona.className = "adauga";
            card.appendChild(zona);
        }
        // Elimină butonul vechi din interiorul imaginii la produsele legacy.
        card.querySelectorAll(".info > .cumpar").forEach(el => el.remove());

        const cantitate = cantitatiTemporare[nume];
        zona.innerHTML = "";

        if (cantitate != null) {
            const control = document.createElement("div");
            control.className = "product-quantity";
            control.innerHTML = `
                ${cantitate > 1 ? '<button type="button" class="quantity-btn" data-action="minus">−</button>' : ''}
                <span class="quantity-value">${cantitate}</span>
                <button type="button" class="quantity-btn" data-action="plus">+</button>
            `;
            zona.appendChild(control);

            const confirmButton = document.createElement("button");
            confirmButton.type = "button";
            confirmButton.className = "cumpar confirm-cart-btn";
            confirmButton.dataset.action = "confirm";
            confirmButton.textContent = "Confirmă";
            zona.appendChild(confirmButton);
        } else {
            const buton = document.createElement("button");
            buton.type = "button";
            buton.className = "cumpar product-cart-control";
            buton.textContent = "Adaugă în coș";
            buton.dataset.action = "start";
            zona.appendChild(buton);
        }

        zona.dataset.productName = nume;
        zona.dataset.productPrice = String(pret);
        zona.dataset.productImage = imagine;
    });
}

// Gestionăm clicurile pe controalele produselor printr-un singur eveniment delegat.
    const buton = event.target.closest("[data-action]");
    if (!buton) return;
    const zona = buton.closest(".adauga");
    if (!zona) return;

    const nume = zona.dataset.productName;
    const pret = Number(zona.dataset.productPrice) || 0;
    const img = zona.dataset.productImage;

    if (buton.dataset.action === "start") adaugaProdus(nume, pret, img);
    if (buton.dataset.action === "plus") schimbaCantitateTemporara(nume, 1);
    if (buton.dataset.action === "minus") schimbaCantitateTemporara(nume, -1);
    if (buton.dataset.action === "confirm") confirmaProdus(nume, pret, img);
});

// afișează produsele din coș
// Construiește lista produselor din coș și calculează suma preț × cantitate.
function afiseazaCos() {
    const lista = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-total");

    lista.innerHTML = "";
    let total = 0;

    cos.forEach((prod, index) => {

        total += (Number(prod.pret) || 0) * (Number(prod.cantitate) || 0);

        const li = document.createElement("li");

        li.innerHTML = `
        <div class="cart-card">
            <button class="remove-btn"
                onclick="stergeProdus(${index})">❌</button>

            <img src="${prod.img}" class="cart-img">

            <h4>${prod.nume}</h4>
            <p>${prod.pret} lei</p>

            <span class="badge">x${prod.cantitate}</span>
        </div>
        `;

        lista.appendChild(li);
    });

    const totalAfisat = Number(total.toFixed(2));
    totalEl.innerHTML = `<strong>Total: ${totalAfisat} MDL</strong>`;
}

// sterge produsele din cos

// Scade o bucată din produsul selectat sau elimină produsul dacă a rămas o singură bucată.
function stergeProdus(index) {
    if(!cos[index]) return;

    if(cos[index].cantitate > 1){
        cos[index].cantitate--;
    } else {
        cos.splice(index, 1);
    }

    salveazaCos();
    afiseazaCos();
}


// deschide / închide fereastra
// Deschide fereastra cu detaliile coșului.
function deschideCos() {
    document.getElementById("cart-modal").style.display = "block";
 }

// Închide fereastra coșului.
function inchideCos() {
    document.getElementById("cart-modal").style.display = "none";
}

// salvare + contor
function salveazaCos() {
    localStorage.setItem("cos", JSON.stringify(cos));
    actualizeazaContor();
}

function actualizeazaContor() {
    let total = 0;
    cos.forEach(p => total += p.cantitate);
    let el = document.getElementById("cart-count");
    if(el) el.innerText = total;

}




// Mărește cantitatea unui produs deja adăugat în coș.
function maresteCantitate(index){
    cos[index].cantitate++;
    salveazaCos();
    afiseazaCos();
}

// Micșorează cantitatea unui produs sau îl elimină dacă ajunge la zero.
function scadeCantitate(index){
    if(cos[index].cantitate > 1){
        cos[index].cantitate--;
    } else {
        cos.splice(index,1);
    }
    salveazaCos();
    afiseazaCos();
}


// La încărcarea paginii, actualizăm indicatorul, controalele produselor și conținutul coșului.
    actualizeazaContor();
    actualizeazaControaleProduse();
    if (document.getElementById("cart-list")) {
        afiseazaCos();
    }
});


// Deschide formularul de comandă numai dacă există cel puțin un produs în coș.
function deschideComanda(){
    if(cos.length === 0){
        alert("Coșul este gol!");
        return;
    }
    document.getElementById("order-modal").style.display = "block";
}

// Închide fereastra formularului de comandă.
function inchideComanda(){
    document.getElementById("order-modal").style.display = "none";
}

// Oprește trimiterea HTML implicită, afișează confirmarea și golește coșul local.
function trimiteComanda(e){
    e.preventDefault();

    alert("Comanda a fost trimisă!");

    localStorage.removeItem("cos");
    cos = [];

    afiseazaCos();
    actualizeazaContor();
    inchideComanda();
}


