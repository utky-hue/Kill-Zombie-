let hp=100;

let coins=0;

let damage=10;

document.getElementById("attack").onclick=function(){

hp-=damage;

if(hp<=0){

coins+=50;

hp=100;

alert("Zombie defeated!");

}

document.getElementById("hp").innerHTML=hp;

document.getElementById("coins").innerHTML=coins;

}

document.getElementById("heal").onclick=function(){

hp=100;

document.getElementById("hp").innerHTML=hp;

}

document.getElementById("upgrade").onclick=function(){

if(coins>=50){

coins-=50;

damage+=5;

alert("Damage upgraded");

}

else{

alert("Need 50 coins");

}

document.getElementById("coins").innerHTML=coins;

}
