(function () {
    const loader = document.getElementById("page-loader");
    if (!loader) return;

    const hide = () => loader.classList.remove("active");

    window.addEventListener("load", () => {
        window.setTimeout(hide, 420);
    });

    document.addEventListener("click", (event) => {
        const link = event.target.closest("a[href]");
        if (!link) return;
        if (link.target === "_blank" || link.hasAttribute("download")) return;
        if (link.origin !== window.location.origin) return;
        if (!link.href || link.href === window.location.href) return;
        if (link.getAttribute("href").startsWith("#")) return;

        event.preventDefault();
        loader.classList.add("active");
        window.setTimeout(() => {
            window.location.href = link.href;
        }, 520);
    });
})();
