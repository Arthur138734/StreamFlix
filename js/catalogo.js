 /* ==========================================
   STREAMFLIX
   CATÁLOGO
========================================== */


let catalogFilmes = [];



document.addEventListener(
    "DOMContentLoaded",
    iniciarCatalogo
);



async function iniciarCatalogo(){


    console.log("Iniciando catálogo");


    catalogFilmes = await buscarFilmes();


    console.log(
        "Filmes carregados:",
        catalogFilmes
    );


    renderizarCatalogo();


    atualizarContador();


}




function renderizarCatalogo(){


    const grid = 
    document.getElementById("catalogGrid");



    if(!grid) return;



    grid.innerHTML = "";



    catalogFilmes.forEach(filme=>{


        grid.innerHTML += criarCardCatalogo(filme);


    });



    if(typeof atualizarIcones === "function"){

        atualizarIcones();

    }


}




function criarCardCatalogo(filme){


    return `


    <article class="catalog-card">


        <div class="movie-image">


            <img
                src="${filme.imagem}"
                alt="${filme.titulo}">



            <button

                class="favorite-btn catalog-card-favorite"

                data-id="${filme.id}">


                🤍


            </button>



            <div class="catalog-card-hover">


                <a
                    href="detalhes.html?id=${filme.id}">


                    ▶ Assistir


                </a>


            </div>


        </div>




        <div class="catalog-card-info">


            <h3 class="catalog-card-title">


                ${filme.titulo}


            </h3>



            <div class="catalog-card-details">


                <span>

                    ⭐ ${filme.nota}

                </span>



                <span>

                    ${filme.ano}

                </span>


            </div>



            <p class="catalog-card-category">


                ${filme.genero}


            </p>


        </div>



    </article>


    `;


}





function atualizarContador(){


    const contador =
    document.getElementById(
        "catalogCount"
    );



    if(!contador) return;



    contador.textContent =

    `${catalogFilmes.length} filmes`;


}