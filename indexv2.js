
//modo melhorado
let nomeHeroi = "Bambuzitos"
let experienciaHeroi = 0;
let classificacaoHeroi = ""

while (experienciaHeroi<10006){

//Cada fase o heroi recebe 1000 de xp
experienciaHeroi += 1000;

if (experienciaHeroi < 1001){
    classificacaoHeroi = "Ferro"      
} 
else if (experienciaHeroi < 2001){
    classificacaoHeroi = "Bronze"
}  
else if (experienciaHeroi < 5001){
    classificacaoHeroi = "Prata"
}
else if (experienciaHeroi < 7001){
    classificacaoHeroi = "Ouro"
}
else if (experienciaHeroi < 8001){
    classificacaoHeroi = "Platina"
}
else if (experienciaHeroi < 9001){
    classificacaoHeroi = "Ascendente"
}
else if (experienciaHeroi < 10001){
    classificacaoHeroi = "Imortal"
}
else {
    classificacaoHeroi = "Radiante"
}

console.log("O Herói de nome " + nomeHeroi + " está no nível de " + classificacaoHeroi + "!" )
console.log("Buscando nova fase ...")

}

console.log("--------------------------------");
console.log("O Herói de nome " + nomeHeroi + " finalizou a jornada no nível de " + classificacaoHeroi + "!");