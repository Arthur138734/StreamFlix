/* ==========================================
   STREAMFLIX
   Página de Detalhes
========================================== */


let container;


document.addEventListener("DOMContentLoaded", () => {

    container = document.getElementById("movie-details");

    carregarDetalhes();

});



async function carregarDetalhes() {


    try {


        const filmes = await buscarFilmes();


        const parametros = new URLSearchParams(
            window.location.search
        );


        const id = Number(
            parametros.get("id")
        );



        const filme = filmes.find(
            item => Number(item.id) === id
        );



        console.log("Filme encontrado:", filme);



        if(!filme){


            container.innerHTML = `

                <div class="error-message">

                    <h1>Filme não encontrado</h1>

                    <p>Verifique o endereço do filme.</p>

                </div>

            `;


            return;

        }



        container.innerHTML = `


<div 
class="details-banner"
style="background-image:url('${filme.banner}')">


    <div class="details-overlay">


        <div class="details-content">





                    <div class="details-info">


                        <h1>

                            ${filme.titulo}

                        </h1>





                        <div class="details-meta">


                            <span>
                                ⭐ ${filme.nota}
                            </span>


                            <span>
                                ${filme.ano}
                            </span>


                            <span>
                                ${filme.genero}
                            </span>


                            <span>
                                ${filme.duracao}
                            </span>


                        </div>





                        <p>

                            ${filme.sinopse}

                        </p>





                        <div class="details-buttons">



                            <button
                            class="btn-primary"
                            id="abrirTrailer"
                            data-trailer="${filme.trailer}">


                                ▶ Assistir


                            </button>





                            <button
class="btn-secondary detail-favorite-btn"
id="favoriteMovie"
data-id="${filme.id}">

🤍 Favoritar

</button>



                        </div>

                        <div class="rating-section">

    <h3>Sua avaliação</h3>

    <div class="stars" id="ratingStars">

        <span data-star="1">☆</span>
        <span data-star="2">☆</span>
        <span data-star="3">☆</span>
        <span data-star="4">☆</span>
        <span data-star="5">☆</span>

    </div>

    <p id="ratingText">

        Ainda não avaliado

    </p>

</div>



                    </div>



                </div>



            </div>



        </div>

        <!-- ===============================
     RECOMENDAÇÕES
=============================== -->

<section class="recommendations">

    <h2>Você também pode gostar</h2>

    <div
        id="recommendationSlider"
        class="movie-slider">

    </div>

</section>





        <div class="trailer-modal" id="trailerModal">


            <div class="trailer-content">


                <button
                class="close-modal"
                id="fecharTrailer">


                    ✕


                </button>



                <iframe
                id="videoTrailer"
                src=""
                width="100%"
                height="500"
                frameborder="0"
                allowfullscreen>


                </iframe>



            </div>



        </div>


        `;



        // ===============================
        // TRAILER
        // ===============================


        const modal =
        document.getElementById("trailerModal");


        const iframe =
        document.getElementById("videoTrailer");


        const abrir = document.getElementById("abrirTrailer");
const fechar = document.getElementById("fecharTrailer");

if (abrir && fechar) {

    abrir.addEventListener("click", () => {

        iframe.src = filme.trailer + "?autoplay=1";

        modal.classList.add("active");

        salvarContinueAssistindo(filme.id);

    });

    fechar.addEventListener("click", () => {

        iframe.src = "";
        modal.classList.remove("active");

    });

}
const favoriteButton =
document.getElementById("favoriteMovie");

favoriteButton.addEventListener("click", () => {

    alternarFavorito(filme.id);

    atualizarIcones();

});





        abrir.addEventListener("click", () => {

    iframe.src = filme.trailer + "?autoplay=1";

    modal.classList.add("active");

    salvarContinueAssistindo(filme.id);

});







        fechar.addEventListener("click",()=>{


            iframe.src = "";


            modal.classList.remove("active");


        });





        modal.addEventListener("click",(e)=>{


            if(e.target === modal){


                iframe.src = "";


                modal.classList.remove("active");


            }


        });





        // ===============================
        // FAVORITOS
        // ===============================


        if(typeof atualizarIcones === "function"){


            atualizarIcones();


        }

        if(typeof iniciarAvaliacao === "function"){

    console.log("Chamando iniciarAvaliacao");

iniciarAvaliacao(filme.id);

}

if(typeof carregarRecomendacoes === "function"){

    carregarRecomendacoes(filme);

}



    }



    catch(erro){


        console.error(
            "Erro ao carregar detalhes:",
            erro
        );



        container.innerHTML = `


        <div class="error-message">


            <h1>
                Erro ao carregar o filme.
            </h1>


        </div>


        `;


    }



}



