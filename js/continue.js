/* ==========================================
   STREAMFLIX
   CONTINUE ASSISTINDO
========================================== */

const CHAVE_CONTINUE =
STORAGE.continueAssistindo;

/* ===============================
   SALVAR FILME
=============================== */

function salvarContinueAssistindo(id){

    let lista = JSON.parse(
        localStorage.getItem(CHAVE_CONTINUE)
    ) || [];

    id = Number(id);

    lista = lista.filter(
        item => item.id !== id
    );

    lista.unshift({

        id:id,

        progresso:Math.floor(
            Math.random()*70
        )+30

    });

    lista = lista.slice(0,10);

    localStorage.setItem(
        CHAVE_CONTINUE,
        JSON.stringify(lista)
    );

}
    

/* ===============================
   CARREGAR CONTINUE ASSISTINDO
=============================== */

async function carregarContinueAssistindo() {

    const slider =
    document.getElementById("continueSlider");

    if (!slider) return;

    const ids = JSON.parse(
        localStorage.getItem(CHAVE_CONTINUE)
    ) || [];

    if (ids.length === 0) {

        slider.innerHTML = `
            <p style="color:white">
                Você ainda não assistiu nenhum filme.
            </p>
        `;

        return;

    }

    const filmes = await buscarFilmes();

    slider.innerHTML = "";

    ids.forEach(item=>{

const filme = filmes.find(
    f => Number(f.id) === Number(item.id)
);

    if(!filme) return;

        slider.innerHTML += `

        <article class="movie-card">

            <div class="movie-image">

                <img
                    src="${filme.imagem}"
                    alt="${filme.titulo}">

                <div class="progress-bar">

    <div
        class="progress-fill"
        style="width:${item.progresso}%">

    </div>

</div>
                
                    <div class="movie-hover">

                    <a href="detalhes.html?id=${filme.id}">

                        ▶ Continuar

                    </a>

                </div>

            </div>

            <div class="movie-info">

                <h3>${filme.titulo}</h3>

                <div class="details">

                    <span>⭐ ${filme.nota}</span>

                    <span>${filme.ano}</span>

                </div>

            </div>

        </article>

        `;

    });

}

document.addEventListener(
    "DOMContentLoaded",
    carregarContinueAssistindo
);