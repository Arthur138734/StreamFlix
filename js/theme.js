/* ==========================================
   STREAMFLIX
   Sistema de Tema
========================================== */


const themeButton =
document.getElementById(
"theme-btn"
);



const temaSalvo =
localStorage.getItem(
"tema"
);



if(temaSalvo === "light"){

    document.body.classList.add(
        "light"
    );

}




if(themeButton){


themeButton.addEventListener(
"click",
()=>{


document.body.classList.toggle(
"light"
);



if(
document.body.classList.contains(
"light"
)
){


localStorage.setItem(
"tema",
"light"
);



themeButton.textContent="☀️";


}else{


localStorage.setItem(
"tema",
"dark"
);



themeButton.textContent="🌙";


}


});


}