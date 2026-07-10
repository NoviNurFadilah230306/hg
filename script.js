// js/script.js
document.addEventListener('DOMContentLoaded', () => {
    console.log("JavaScript berhasil tersambung!");
    
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        cartBadge.innerText = "0"; 
    }
});

function searchProduct() {
    const input = document.getElementById('search-input').value.toLowerCase();
    console.log("Mencari: " + input); // Cek di console (F12) apakah input terbaca
    // Tambahkan logika filter produk Anda di sini
}

// js/script.js
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
});