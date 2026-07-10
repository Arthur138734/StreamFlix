/* ==========================================
   STREAMFLIX
   PÁGINA DE FAVORITOS
========================================== */

let todosFavoritos = [];

/* ===============================
   CARREGAR FAVORITOS
=============================== */

document.addEventListener(
    "DOMContentLoaded",
    carregarFavoritosPagina
);

async function carregarFavoritosPagina(){

    const container =
    document.getElementById("favoriteMovies");

    const vazio =
    document.getElementById("emptyFavorites");

    const contador =
    document.getElementById("favoriteCount");

    const favoritos =
    obterFavoritos();

    const filmes =
    await buscarFilmes();

    todosFavoritos = filmes.filter(filme =>

        favoritos.includes(Number(filme.id))

    );

    /* ===============================
   HERO
=============================== */

if(todosFavoritos.length){

    atualizarHero(
        todosFavoritos[0]
    );

}

/* ===============================
   HERO
=============================== */

function atualizarHero(filme){

    const hero =
    document.getElementById("favoritesHero");

    hero.style.backgroundImage =
    `url(${filme.banner})`;

    document.getElementById("heroTitle")
    .textContent =
    filme.titulo;

    document.getElementById("heroDescription")
    .textContent =
    filme.sinopse;

}

    atualizarLista(
        todosFavoritos
    );

}

/* ===============================
   ATUALIZAR GRID
=============================== */

function atualizarLista(lista){

    const container =
    document.getElementById("favoriteMovies");

    const vazio =
    document.getElementById("emptyFavorites");

    const contador =
    document.getElementById("favoriteCount");

    container.innerHTML = "";

    contador.textContent =
    `${lista.length} filme${lista.length != 1 ? "s" : ""} favorito${lista.length != 1 ? "s" : ""}`;

    if(lista.length === 0){

        vazio.style.display = "flex";

        return;

    }

    vazio.style.display = "none";

    lista.forEach(filme=>{

        container.innerHTML += `

        <article class="movie-card">

            <div class="movie-image">

                <img
                    src="${filme.imagem}"
                    alt="${filme.titulo}">

                <div class="movie-hover">

                    <a
                    href="detalhes.html?id=${filme.id}">

                        ▶ Ver detalhes

                    </a>

                </div>

            </div>

            <div class="movie-info">

                <h3>

                    ${filme.titulo}

                </h3>

                <div class="details">

                    <span>

                        ⭐ ${filme.nota}

                    </span>

                    <span>

                        ${filme.ano}

                    </span>

                </div>

                <div class="favorite-actions">

    <a
        href="detalhes.html?id=${filme.id}"
        class="details-button">

        ▶ Assistir

    </a>

    <button
        class="remove-favorite"
        data-id="${filme.id}">

        ❤ Remover

    </button>

</div>

            </div>

        </article>

        `;

    });

}

/* ===============================
   REMOVER FAVORITO
=============================== */

document.addEventListener(
"click",
(e)=>{

    const botao =
    e.target.closest(".remove-favorite");

    if(!botao)
        return;

    const id =
    Number(botao.dataset.id);

    alternarFavorito(id);

    carregarFavoritosPagina();

});

/* ==========================================
   PESQUISA
========================================== */

const campoPesquisa =
document.getElementById("favoriteSearch");

campoPesquisa.addEventListener("input",()=>{

    filtrarFavoritos();

});


/* ==========================================
   ORDENAÇÃO
========================================== */

const ordenar =
document.getElementById("favoriteSort");

ordenar.addEventListener("change",()=>{

    filtrarFavoritos();

});


/* ==========================================
   FILTRO
========================================== */

function filtrarFavoritos(){

    let lista =
    [...todosFavoritos];

    const texto =
    campoPesquisa.value
    .toLowerCase();

    lista = lista.filter(filme=>

        filme.titulo
        .toLowerCase()
        .includes(texto)

    );

    switch(ordenar.value){

        case "titulo":

            lista.sort((a,b)=>

                a.titulo.localeCompare(b.titulo)

            );

        break;

        case "nota":

            lista.sort((a,b)=>

                Number(b.nota)-Number(a.nota)

            );

        break;

        case "ano":

            lista.sort((a,b)=>

                Number(b.ano)-Number(a.ano)

            );

        break;

    }

    atualizarLista(lista);

}