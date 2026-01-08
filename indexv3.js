
//modo dificil ( mais jogadores)

let listaDeHerois = [
    { nome: "Bambuzitos", xp: 10500 },
    { nome: "Brock", xp: 7500 },
    { nome: "Iris", xp: 1500 },
    { nome: "Myst", xp: 500 },
    { nome: "Ash", xp: 9500 }
];


for (let i = 0; i < listaDeHerois.length; i++) {
    let nomeHeroi = listaDeHerois[i].nome;
    let experienciaHeroi = listaDeHerois[i].xp;
    let classificacaoHeroi = "";

    if (experienciaHeroi < 1000) {
        classificacaoHeroi = "Ferro";
    } else if (experienciaHeroi < 2001) {
        classificacaoHeroi = "Bronze";
    } else if (experienciaHeroi < 5001) {
        classificacaoHeroi = "Prata";
    } else if (experienciaHeroi < 7001) {
        classificacaoHeroi = "Ouro";
    } else if (experienciaHeroi < 8001) {
        classificacaoHeroi = "Platina";
    } else if (experienciaHeroi < 9001) {
        classificacaoHeroi = "Ascendente";
    } else if (experienciaHeroi <= 10000) {
        classificacaoHeroi = "Imortal";
    } else {
        classificacaoHeroi = "Radiante";
    }

    console.log("O Herói de nome " + nomeHeroi + " está no nível de " + classificacaoHeroi + "!");
}