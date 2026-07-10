/* ==========================================
   STREAMFLIX
   Aplicação Principal
========================================== */


const slider = document.querySelector("#trendingMovies");



async function carregarFilmes(){


    if(!slider) return;



    try {


        const filmes = await buscarFilmes();



        filmes.forEach((filme)=>{


            const card = document.createElement("article");


            card.classList.add("movie-card");



            card.innerHTML = `


            <div class="movie-image">


                <img 
                src="${filme.imagem}"
                alt="${filme.titulo}">



                <button
                class="favorite-btn"
                data-id="${filme.id}">

                    🤍

                </button>



                <div class="movie-hover">


                    <a 
                    href="detalhes.html?id=${filme.id}"
                    class="watch-button">


                        ▶ Assistir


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





                <p>

                    ${filme.genero}

                </p>



            </div>


            `;



            slider.appendChild(card);



        });



        if(typeof atualizarIcones === "function"){


            atualizarIcones();


        }



    } catch(error){


        console.error(
            "Erro ao carregar filmes:",
            error
        );


    }


}



carregarFilmes();