/* ==========================================
   STREAMFLIX
   RECOMENDAÇÕES
========================================== */

async function carregarRecomendacoes(filmeAtual) {

    const container =
    document.getElementById("recommendationSlider");

    if (!container) return;

    const filmes = await buscarFilmes();

    const recomendados = filmes.filter(filme => {

        return filme.id !== filmeAtual.id &&
               filme.genero === filmeAtual.genero;

    });

    container.innerHTML = "";

    if (recomendados.length === 0) {

        container.innerHTML = `
            <p style="color:white">
                Nenhuma recomendação encontrada.
            </p>
        `;

        return;

    }

    recomendados.slice(0,4).forEach(filme => {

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

                <h3>${filme.titulo}</h3>

                <div class="details">

                    <span>⭐ ${filme.nota}</span>

                    <span>${filme.ano}</span>

                </div>

                <p>${filme.genero}</p>

            </div>

        </article>

        `;

    });

}