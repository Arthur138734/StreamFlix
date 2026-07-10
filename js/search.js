/* ==========================================
   STREAMFLIX
   PESQUISA VISUAL
========================================== */


const inputPesquisa =
document.getElementById("searchInput");


const resultados =
document.getElementById("searchResults");


let filmesPesquisa = [];



async function carregarPesquisa(){

    filmesPesquisa = await buscarFilmes();

    console.log(
        "Pesquisa carregada",
        filmesPesquisa
    );

}


carregarPesquisa();



if(inputPesquisa){


inputPesquisa.addEventListener(
"input",
()=>{


    const texto =
    inputPesquisa.value
    .toLowerCase()
    .trim();



    resultados.innerHTML="";



    if(texto === ""){

        return;

    }



    const encontrados =
    filmesPesquisa.filter(
        filme =>
        filme.titulo
        .toLowerCase()
        .includes(texto)
    );



    encontrados.forEach(
    filme=>{


        const item =
        document.createElement("div");


        item.classList.add(
            "search-item"
        );



        item.innerHTML=`

        <img src="${filme.imagem}">


        <div class="search-info">

            <h4>
            ${filme.titulo}
            </h4>

            <span>
            ⭐ ${filme.nota} | ${filme.ano}
            </span>

        </div>

        `;



        item.onclick=()=>{

            window.location.href =
            `detalhes.html?id=${filme.id}`;

        };



        resultados.appendChild(item);


    });



});


}