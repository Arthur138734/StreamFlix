/* ==========================================
   STREAMFLIX
   SISTEMA DE PERFIS
========================================== */

const CHAVE_PERFIS = "streamflix_perfis";
const PERFIL_ATUAL = "streamflix_perfil";

/* ===============================
   LER PERFIS
=============================== */

function obterPerfis() {

    return JSON.parse(
        localStorage.getItem(CHAVE_PERFIS)
    ) || [];

}

/* ===============================
   SALVAR PERFIS
=============================== */

function salvarPerfis(perfis) {

    localStorage.setItem(
        CHAVE_PERFIS,
        JSON.stringify(perfis)
    );

}

/* ===============================
   CARREGAR PERFIS
=============================== */

function carregarPerfis() {

    const container =
    document.getElementById("profilesContainer");

    if(!container) return;

    const perfis =
    obterPerfis();

    container.innerHTML = "";

    perfis.forEach(perfil => {

        container.innerHTML += `

        <div
        class="profile-card"
        data-nome="${perfil}">

            <div class="profile-avatar">

                👤

            </div>

            <h3>

                ${perfil}

            </h3>

        </div>

        `;

    });

}

/* ===============================
   NOVO PERFIL
=============================== */

document
.getElementById("newProfile")
.addEventListener("click",()=>{

    const nome =
    prompt("Nome do perfil:");

    if(!nome) return;

    let perfis =
    obterPerfis();

    perfis.push(nome);

    salvarPerfis(perfis);

    carregarPerfis();

});

/* ===============================
   ESCOLHER PERFIL
=============================== */

document.addEventListener(
"click",
(e)=>{

    const card =
    e.target.closest(".profile-card");

    if(!card) return;

    localStorage.setItem(
        PERFIL_ATUAL,
        card.dataset.nome
    );

    window.location.href =
    "index.html";

});

/* ===============================
   PRIMEIRA EXECUÇÃO
=============================== */

document.addEventListener(
"DOMContentLoaded",
()=>{

    let perfis =
    obterPerfis();

if(perfis.length === 0){

    perfis = ["Visitante"];

    salvarPerfis(perfis);

}

    carregarPerfis();

});