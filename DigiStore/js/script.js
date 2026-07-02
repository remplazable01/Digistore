let cart = 0;

const cartCount = document.getElementById("cart-count");
const toast = document.getElementById("toast");

function addToCart() {

    cart++;

    cartCount.textContent = cart;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);

}