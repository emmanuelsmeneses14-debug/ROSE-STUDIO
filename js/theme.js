(function () {
    const savedTheme = localStorage.getItem("roseTheme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
})();

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");
    const transition = document.getElementById("theme-transition");
    const icon = toggle?.querySelector("i");

    function applyIcon(theme) {
        if (!icon) return;
        icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }

    let current = document.documentElement.getAttribute("data-theme") || "light";
    applyIcon(current);

    toggle?.addEventListener("click", () => {
        const next = current === "dark" ? "light" : "dark";
        transition?.classList.add("active");

        window.setTimeout(() => {
            current = next;
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("roseTheme", next);
            applyIcon(next);
        }, 360);

        window.setTimeout(() => {
            transition?.classList.remove("active");
        }, 1050);
    });
});
