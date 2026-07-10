console.log("categories.js carregado");
/* ==========================================
   STREAMFLIX
   SISTEMA DE CATEGORIAS
========================================== */


async function carregarCategorias(){


    const filmes = await buscarFilmes();



    const categorias = {

        releasesMovies: "Lançamentos",

        mostWatchedMovies: "Mais Assistidos"

    };



    Object.keys(categorias).forEach((id)=>{


        const container =
        document.getElementById(id);



        if(!container) return;



        const filmesCategoria =
        filmes.filter((filme)=>{


            return filme.categoria === categorias[id];


        });



        filmesCategoria.forEach((filme)=>{


            const card =
            document.createElement("article");



            card.classList.add("movie-card");



            card.innerHTML = `


            <div class="movie-image">


                <img 
                src="${filme.imagem}"
                alt="${filme.titulo}">



                <button
                class="favorite-btn catalog-card-favorite"
                data-id="${filme.id}">

                    🤍

                </button>



                <div class="movie-hover">


                    <a href="detalhes.html?id=${filme.id}"
                    class="watch-button">

                    ▶ Assistir

                    </a>


                </div>


            </div>



            <div class="movie-info">


                <h3>${filme.titulo}</h3>


                <div class="details">

                    <span>
                    ⭐ ${filme.nota}
                    </span>


                    <span>
                    ${filme.ano}
                    </span>

                </div>


                <p>
                ${filme.genero}
                </p>


            </div>


            `;



            container.appendChild(card);


        });


    });



    if(typeof atualizarIcones === "function"){

        atualizarIcones();

    }


}



carregarCategorias();