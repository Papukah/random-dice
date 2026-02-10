const random1 = Math.floor(Math.random() * 6) + 1;
const randomImgSorce = "images/dice" + random1 + ".png";
document.querySelectorAll("img")[0].setAttribute("src", randomImgSorce);


const random2 = Math.floor(Math.random() * 6) + 1;
const randomImgSorce2 = "images/dice" + random2 + ".png";
document.querySelectorAll("img")[1].setAttribute("src", randomImgSorce2);

if (random1 > random2){
    document.querySelector("h1").innerHTML = "Player 1 Wins!"
}
else if (random2 > random1){
    document.querySelector("h1").innerHTML = "Player 2 Wins!"
}
else {
    document.querySelector("h1").innerHTML = "Draw!"
}