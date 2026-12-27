
let cos = JSON.parse(localStorage.getItem("cos")) || [];
actualizeazaContor();

// Adaugă automat prima bucată și apoi permite modificarea cantității.
function adaugaProdus(nume, pret, img) {
    schimbaCantitateProdus(nume, pret, img, 1);
}

function schimbaCantitateProdus(nume, pret, img, diferenta) {
    let produs = cos.find(p => p.nume === nume);

    if (!produs && diferenta > 0) {
        cos.push({ nume, pret, img, cantitate: 1 });
    } else if (produs) {
        produs.cantitate += diferenta;
        if (produs.cantitate <= 0) {
            cos = cos.filter(p => p.nume !== nume);
        }
    }

    salveazaCos();
    actualizeazaControaleProduse();
}

function actualizeazaControaleProduse() {
    document.querySelectorAll(".menu-list .menu-item .adauga").forEach(zona => {
        const card = zona.closest(".menu-item");
        const nume = card?.querySelector(".name")?.textContent.trim();
        const imagine = card?.querySelector(".menu-image")?.getAttribute("src");
        const pretText = card?.querySelector(".pret")?.textContent || "";
        const potrivirePret = pretText.match(/\d+(?:[.,]\d+)?/);
        const pret = potrivirePret ? Number(potrivirePret[0].replace(",", ".")) : 0;

        if (!nume || !imagine) return;

        const produs = cos.find(p => p.nume === nume);
        zona.innerHTML = "";

        if (produs) {
            const control = document.createElement("div");
            control.className = "product-quantity";
            control.innerHTML = `
                <button type="button" class="quantity-btn" aria-label="Scade cantitatea">−</button>
                <span class="quantity-value">${produs.cantitate}</span>
                <button type="button" class="quantity-btn" aria-label="Mărește cantitatea">+</button>
            `;

            const [minus, plus] = control.querySelectorAll("button");
            minus.addEventListener("click", () => schimbaCantitateProdus(nume, produs.pret, imagine, -1));
            plus.addEventListener("click", () => schimbaCantitateProdus(nume, produs.pret, imagine, 1));
            zona.appendChild(control);
        } else {
            const buton = document.createElement("button");
            buton.type = "button";
            buton.className = "cumpar product-cart-control";
            buton.textContent = "Adaugă în coș";
            buton.addEventListener("click", () => schimbaCantitateProdus(nume, pret, imagine, 1));
            zona.appendChild(buton);
        }
    });
}

// afișează produsele din coș
function afiseazaCos() {
    const lista = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-total");

    lista.innerHTML = "";
    let total = 0;

    cos.forEach((prod, index) => {

        total += prod.pret * prod.cantitate;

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

    totalEl.innerHTML = `<strong>Total: ${total} lei</strong>`;
}

// sterge produsele din cos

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
function deschideCos() {
    document.getElementById("cart-modal").style.display = "block";
 }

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




function maresteCantitate(index){
    cos[index].cantitate++;
    salveazaCos();
    afiseazaCos();
}

function scadeCantitate(index){
    if(cos[index].cantitate > 1){
        cos[index].cantitate--;
    } else {
        cos.splice(index,1);
    }
    salveazaCos();
    afiseazaCos();
}


window.addEventListener("DOMContentLoaded", function() {
    actualizeazaControaleProduse();
    if (document.getElementById("cart-list")) {
        afiseazaCos();
    }
});
let cos = JSON.parse(localStorage.getItem("cos")) || [];
actualizeazaContor();

// Adaugă automat prima bucată și apoi permite modificarea cantității.
function adaugaProdus(nume, pret, img) {
    schimbaCantitateProdus(nume, pret, img, 1);
}

function schimbaCantitateProdus(nume, pret, img, diferenta) {
    let produs = cos.find(p => p.nume === nume);

    if (!produs && diferenta > 0) {
        cos.push({ nume, pret, img, cantitate: 1 });
    } else if (produs) {
        produs.cantitate += diferenta;
        if (produs.cantitate <= 0) {
            cos = cos.filter(p => p.nume !== nume);
        }
    }

    salveazaCos();
    actualizeazaControaleProduse();
}

function actualizeazaControaleProduse() {
    document.querySelectorAll(".menu-list .menu-item .adauga").forEach(zona => {
        const card = zona.closest(".menu-item");
        const nume = card?.querySelector(".name")?.textContent.trim();
        const imagine = card?.querySelector(".menu-image")?.getAttribute("src");
        const pretText = card?.querySelector(".pret")?.textContent || "";
        const potrivirePret = pretText.match(/\d+(?:[.,]\d+)?/);
        const pret = potrivirePret ? Number(potrivirePret[0].replace(",", ".")) : 0;

        if (!nume || !imagine) return;

        const produs = cos.find(p => p.nume === nume);
        zona.innerHTML = "";

        if (produs) {
            const control = document.createElement("div");
            control.className = "product-quantity";
            control.innerHTML = `
                <button type="button" class="quantity-btn" aria-label="Scade cantitatea">−</button>
                <span class="quantity-value">${produs.cantitate}</span>
                <button type="button" class="quantity-btn" aria-label="Mărește cantitatea">+</button>
            `;

            const [minus, plus] = control.querySelectorAll("button");
            minus.addEventListener("click", () => schimbaCantitateProdus(nume, produs.pret, imagine, -1));
            plus.addEventListener("click", () => schimbaCantitateProdus(nume, produs.pret, imagine, 1));
            zona.appendChild(control);
        } else {
            const buton = document.createElement("button");
            buton.type = "button";
            buton.className = "cumpar product-cart-control";
            buton.textContent = "Adaugă în coș";
            buton.addEventListener("click", () => schimbaCantitateProdus(nume, pret, imagine, 1));
            zona.appendChild(buton);
        }
    });
}

// afișează produsele din coș
function afiseazaCos() {
    const lista = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-total");

    lista.innerHTML = "";
    let total = 0;

    cos.forEach((prod, index) => {

        total += prod.pret * prod.cantitate;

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

    totalEl.innerHTML = `<strong>Total: ${total} lei</strong>`;
}

// sterge produsele din cos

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
function deschideCos() {
    document.getElementById("cart-modal").style.display = "block";
 }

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




function maresteCantitate(index){
    cos[index].cantitate++;
    salveazaCos();
    afiseazaCos();
}

function scadeCantitate(index){
    if(cos[index].cantitate > 1){
        cos[index].cantitate--;
    } else {
        cos.splice(index,1);
    }
    salveazaCos();
    afiseazaCos();
}


window.addEventListener("DOMContentLoaded", function() {
    actualizeazaControaleProduse();
    if (document.getElementById("cart-list")) {
        afiseazaCos();
    }
});


function deschideComanda(){
    if(cos.length === 0){
        alert("Coșul este gol!");
        return;
    }
    document.getElementById("order-modal").style.display = "block";
}

function inchideComanda(){
    document.getElementById("order-modal").style.display = "none";
}

function trimiteComanda(e){
    e.preventDefault();

    alert("Comanda a fost trimisă!");

    localStorage.removeItem("cos");
    cos = [];

    afiseazaCos();
    actualizeazaContor();
    inchideComanda();
}


