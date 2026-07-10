/* ==========================================
   STREAMFLIX
   SISTEMA DE FAVORITOS
========================================== */


const CHAVE_FAVORITOS = STORAGE.favoritos;


/* ===============================
   LER FAVORITOS
=============================== */


function obterFavoritos(){


    const favoritos =
    localStorage.getItem(CHAVE_FAVORITOS);



    return favoritos
    ? JSON.parse(favoritos)
    : [];


}





/* ===============================
   SALVAR FAVORITOS
=============================== */


function salvarFavoritos(favoritos){


    localStorage.setItem(

        CHAVE_FAVORITOS,

        JSON.stringify(favoritos)

    );


}





/* ===============================
   VERIFICAR FAVORITO
=============================== */


function favoritoExiste(id){


    return obterFavoritos()
    .includes(Number(id));


}





/* ===============================
   ADICIONAR / REMOVER
=============================== */


function alternarFavorito(id){



    let favoritos =
    obterFavoritos();



    id = Number(id);





    if(favoritos.includes(id)){


        favoritos =
        favoritos.filter(
            filmeId => filmeId !== id
        );


    }else{


        favoritos.push(id);


    }





    salvarFavoritos(favoritos);



    atualizarIcones();


}





/* ===============================
   ATUALIZAR BOTÕES
=============================== */


function atualizarIcones(){



    const favoritos =
    obterFavoritos();





   document
.querySelectorAll(".favorite-btn, .detail-favorite-btn")
.forEach(botao => {


        const id =
        Number(botao.dataset.id);





        if(favoritos.includes(id)){



            botao.classList.add("active");



            botao.textContent =
            "❤️ Favoritado";



        }else{



            botao.classList.remove("active");



            botao.textContent =
            "🤍 Favoritar";


        }



    });



}





