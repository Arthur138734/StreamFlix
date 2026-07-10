/* ==========================================
   STREAMFLIX
   SISTEMA DE AVALIAÇÃO
========================================== */
const CHAVE_AVALIACOES =
STORAGE.avaliacoes;

/* ===============================
   LER AVALIAÇÕES
=============================== */

function obterAvaliacoes() {

    return JSON.parse(
        localStorage.getItem(CHAVE_AVALIACOES)
    ) || {};

}

/* ===============================
   SALVAR AVALIAÇÃO
=============================== */

function salvarAvaliacao(id, nota) {

    const avaliacoes = obterAvaliacoes();

    avaliacoes[id] = nota;

    localStorage.setItem(
        CHAVE_AVALIACOES,
        JSON.stringify(avaliacoes)
    );

}

/* ===============================
   CARREGAR AVALIAÇÃO
=============================== */

function carregarAvaliacao(id) {

    const estrelas =
    document.querySelectorAll("#ratingStars span");

    const texto =
    document.getElementById("ratingText");

    const avaliacoes =
    obterAvaliacoes();

    const nota =
    avaliacoes[id] || 0;

    estrelas.forEach((estrela, indice) => {

        estrela.textContent =
            indice < nota ? "★" : "☆";

    });

    if (nota > 0) {

        texto.textContent =
        `Sua avaliação: ${nota}/5`;

    } else {

        texto.textContent =
        "Ainda não avaliado";

    }

}

/* ===============================
   INICIALIZAR
=============================== */

function iniciarAvaliacao(id) {

    const estrelas =
    document.querySelectorAll("#ratingStars span");

    estrelas.forEach((estrela, indice) => {

        // Hover
        estrela.addEventListener("mouseenter", () => {

            estrelas.forEach((s, i) => {

                s.textContent =
                i <= indice ? "★" : "☆";

            });

        });

        // Clique
        estrela.addEventListener("click", () => {

            const nota =
            Number(estrela.dataset.star);

            salvarAvaliacao(id, nota);

            carregarAvaliacao(id);

            estrela.classList.add("pop");

            setTimeout(() => {

                estrela.classList.remove("pop");

            },300);

        });

    });

    document
    .getElementById("ratingStars")
    .addEventListener("mouseleave", () => {

        carregarAvaliacao(id);

    });

    carregarAvaliacao(id);

}