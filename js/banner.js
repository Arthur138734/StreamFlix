const heroMovies = [

{
    id:1,
    titulo:"Interestelar",
    nota:"8.7",
    ano:"2014",
    duracao:"2h 49min",
    genero:"Ficção Científica",
    descricao:"Quando a Terra se torna cada vez menos habitável...",
    imagem:"img/banners/interestelar.jpeg"
},

{
    id:2,
    titulo:"Duna",
    nota:"8.5",
    ano:"2024",
    duracao:"2h 46min",
    genero:"Aventura",
    descricao:"Paul Atreides embarca em uma jornada épica...",
    imagem:"img/banners/dune.jpeg"
},

{
    id:3,
    titulo:"Avatar",
    nota:"8.1",
    ano:"2022",
    duracao:"3h 12min",
    genero:"Fantasia",
    descricao:"Uma aventura em um mundo alienígena...",
    imagem:"img/banners/avatar.jpeg"
}

];


let heroIndex = 0;


function changeHero(){


const movie = heroMovies[heroIndex];

const hero = document.querySelector(".hero");

hero.classList.add("hero-change");

setTimeout(()=>{

    hero.classList.remove("hero-change");

},1000);


document.querySelector(".hero").style.backgroundImage =
`
linear-gradient(
90deg,
rgba(0,0,0,.9),
rgba(0,0,0,.3)
),
url('${movie.imagem}')
`;


document.getElementById("heroTitle").textContent =
movie.titulo;


document.getElementById("heroRating").textContent =
"⭐ " + movie.nota;


document.getElementById("heroYear").textContent =
movie.ano;


document.getElementById("heroDuration").textContent =
movie.duracao;


document.getElementById("heroGenre").textContent =
movie.genero;


document.getElementById("heroDescription").textContent =
movie.descricao;

document.getElementById("heroWatchButton").href =
    `detalhes.html?id=${movie.id}`;

const botaoFavorito =
document.getElementById("heroFavoriteButton");

botaoFavorito.onclick = () => {

    alternarFavorito(movie.id);

};


heroIndex++;


if(heroIndex >= heroMovies.length){

heroIndex = 0;

}


}


changeHero();


setInterval(changeHero,7000);