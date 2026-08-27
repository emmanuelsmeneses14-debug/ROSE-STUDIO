
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form");
    const loginMessage = document.getElementById("login-message");

    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const email = document.getElementById("login-email").value.trim().toLowerCase();
            const password = document.getElementById("login-password").value;
            const users = JSON.parse(localStorage.getItem("roseUsers") || "[]");
            const user = users.find(u => u.email === email && u.password === password);

            if (!user) {
                loginMessage.textContent = "Correo o contraseña incorrectos.";
                loginMessage.className = "login-message error";
                return;
            }

            localStorage.setItem("roseCurrentUser", JSON.stringify({
                name:user.name, email:user.email, phone:user.phone || ""
            }));
            loginMessage.textContent = `Bienvenido, ${user.name}.`;
            loginMessage.className = "login-message success";
            setTimeout(() => window.location.href = "pages/cuenta.html", 700);
        });
    }

    const togglePassword = document.getElementById("toggle-password");
    const password = document.getElementById("login-password");
    togglePassword?.addEventListener("click", () => {
        const hidden = password.type === "password";
        password.type = hidden ? "text" : "password";
        togglePassword.innerHTML = hidden
            ? '<i class="fa-solid fa-eye-slash"></i>'
            : '<i class="fa-solid fa-eye"></i>';
    });

    const registerForm = document.getElementById("register-form");
    const registerMessage = document.getElementById("register-message");

    if (registerForm) {
        registerForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const name = document.getElementById("register-name").value.trim();
            const email = document.getElementById("register-email").value.trim().toLowerCase();
            const phone = document.getElementById("register-phone").value.trim();
            const pass = document.getElementById("register-password").value;
            const confirm = document.getElementById("register-confirm").value;
            const terms = document.getElementById("register-terms").checked;
            const users = JSON.parse(localStorage.getItem("roseUsers") || "[]");

            if (!name || !email || !pass || !confirm) {
                return setRegisterMessage("Completa los campos obligatorios.", true);
            }
            if (pass.length < 6) {
                return setRegisterMessage("La contraseña debe tener al menos 6 caracteres.", true);
            }
            if (pass !== confirm) {
                return setRegisterMessage("Las contraseñas no coinciden.", true);
            }
            if (!terms) {
                return setRegisterMessage("Debes aceptar los términos para crear la cuenta.", true);
            }
            if (users.some(u => u.email === email)) {
                return setRegisterMessage("Ese correo ya tiene una cuenta.", true);
            }

            const user = {name,email,phone,password:pass,createdAt:new Date().toISOString()};
            users.push(user);
            localStorage.setItem("roseUsers", JSON.stringify(users));
            localStorage.setItem("roseCurrentUser", JSON.stringify({name,email,phone}));
            setRegisterMessage("Cuenta creada correctamente. Entrando a tu cuenta…", false);
            setTimeout(() => window.location.href = "pages/cuenta.html", 800);
        });
    }

    function setRegisterMessage(text, error) {
        if (!registerMessage) return;
        registerMessage.textContent = text;
        registerMessage.className = `login-message ${error ? "error" : "success"}`;
    }
});
