
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            const open = mobileMenu.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(open));
        });
        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const header = document.querySelector(".site-header");
    const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", updateHeader, {passive:true});
    updateHeader();

    updateCartCount();

    const account = document.querySelector(".account-button");
    if (account) {
        try {
            const user = JSON.parse(localStorage.getItem("roseCurrentUser") || "null");
            if (user) {
                account.title = `Cuenta de ${user.name}`;
                account.setAttribute("aria-label", `Cuenta de ${user.name}`);
                account.innerHTML = '<i class="fa-solid fa-user-check"></i>';
            }
        } catch {}
    }
});

function updateCartCount() {
    const counter = document.getElementById("cart-count");
    if (!counter) return;
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem("roseCart")) || []; } catch {}
    const quantity = cart.reduce((sum,item) => sum + (Number(item.quantity) || 0), 0);
    counter.textContent = quantity;
}
