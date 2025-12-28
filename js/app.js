"use strict";

let cart = JSON.parse(localStorage.getItem("robard_cart")) || [];

document.addEventListener("DOMContentLoaded", () => {
    updateUI();

    // Winkelwagen logica
    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("js-add-to-cart")) {
            const product = {
                id: e.target.dataset.id,
                name: e.target.dataset.name,
                price: parseFloat(e.target.dataset.price),
                quantity: 1
            };
            addToCart(product);
        }
    });

    document.getElementById("js-clear-cart").addEventListener("click", () => {
        cart = [];
        save();
    });

    // Contact form logica
    const form = document.getElementById("js-contact-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            form.classList.add("d-none");
            document.getElementById("js-contact-feedback").classList.remove("d-none");
        });
    }
});

function addToCart(prod) {
    const exists = cart.find(i => i.id === prod.id);
    exists ? exists.quantity++ : cart.push(prod);
    save();
}

function save() {
    localStorage.setItem("robard_cart", JSON.stringify(cart));
    updateUI();
}

function updateUI() {
    const list = document.getElementById("js-cart-list");
    const totalEl = document.getElementById("js-cart-total");
    const badge = document.querySelector(".js-cart-count");
    
    let total = 0;
    list.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `<li class="list-group-item d-flex justify-content-between small">
                    <span>${item.name} (x${item.quantity})</span>
                    <span>€${(item.price * item.quantity).toFixed(2)}</span>
                </li>`;
    }).join("") || '<li class="list-group-item">Leeg</li>';

    totalEl.innerText = `€${total.toFixed(2)}`;
    badge.innerText = cart.reduce((a, b) => a + b.quantity, 0);
}