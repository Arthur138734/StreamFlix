/* ==========================================
   STREAMFLIX
   API LOCAL JSON
========================================== */


async function buscarFilmes(){


    try{


        const resposta = await fetch(
            "assets/database/filmes.json"
        );



        if(!resposta.ok){


            throw new Error(
                "Erro ao acessar filmes.json"
            );


        }



        const dados =
        await resposta.json();



        return dados;



    }



    catch(erro){


        console.error(
            "Erro ao carregar filmes:",
            erro
        );



        return [];

    }


}