/* ==================================
   MENU MOBILE
================================== */


const menuButton =
document.querySelector(
".menu-toggle"
);



const navbar =
document.querySelector(
".navbar"
);



if(menuButton){


menuButton.addEventListener(
"click",
()=>{


navbar.classList.toggle(
"active"
);


});


}

const botaoPerfil =
document.getElementById("changeProfile");

if(botaoPerfil){

    botaoPerfil.addEventListener("click",()=>{

        localStorage.removeItem(
            "streamflix_perfil"
        );

        window.location.href =
        "perfil.html";

    });

}