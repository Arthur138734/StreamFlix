const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const registerBox = document.getElementById("registerBox");
const loginBox = document.querySelector(".login-box");

const abrirCadastro = document.getElementById("abrirCadastro");
const voltarLogin = document.getElementById("voltarLogin");

/* =========================
   USUÁRIOS
========================= */

function obterUsuarios() {
    return JSON.parse(localStorage.getItem("streamflix_usuarios")) || [];
}

function salvarUsuarios(lista) {
    localStorage.setItem("streamflix_usuarios", JSON.stringify(lista));
}

/* =========================
   LOGIN
========================= */

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    const usuarios = obterUsuarios();

    const usuario = usuarios.find(u =>
        u.email === email && u.senha === senha
    );

    if (!usuario) {
        alert("E-mail ou senha incorretos.");
        return;
    }

    localStorage.setItem("streamflix_usuario", JSON.stringify(usuario));

    window.location.href = "loading.html";
});

/* =========================
   CADASTRO
========================= */

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nomeCadastro").value.trim();
    const email = document.getElementById("emailCadastro").value.trim();
    const senha = document.getElementById("senhaCadastro").value;
    const confirmar = document.getElementById("confirmarSenha").value;

    if (!nome || !email || !senha || !confirmar) {
        alert("Preencha todos os campos.");
        return;
    }

    if (senha !== confirmar) {
        alert("As senhas não coincidem.");
        return;
    }

    const usuarios = obterUsuarios();

    if (usuarios.some(u => u.email === email)) {
        alert("Este e-mail já está cadastrado.");
        return;
    }

    usuarios.push({ nome, email, senha });

    salvarUsuarios(usuarios);

    alert("Conta criada com sucesso!");

    registerForm.reset();

    mostrarLogin();
});

/* =========================
   TROCA DE TELAS
========================= */

abrirCadastro.addEventListener("click", (e) => {
    e.preventDefault();

    loginBox.classList.add("hidden");
    registerBox.classList.add("active");
});

voltarLogin.addEventListener("click", (e) => {
    e.preventDefault();

    registerBox.classList.remove("active");
    loginBox.classList.remove("hidden");
});

/* =========================
   SENHA VISUAL
========================= */

document.querySelectorAll(".togglePassword")
.forEach(btn => {
    btn.addEventListener("click", () => {

        const input = document.getElementById(btn.dataset.target);

        input.type = input.type === "password"
            ? "text"
            : "password";

        btn.textContent = input.type === "password" ? "👁" : "🙈";
    });
});