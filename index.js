const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let passwordOne=document.getElementById("pw1-el");
let passwordTwo=document.getElementById("pw2-el");
function generate() {
    passwordOne.textContent = "";
    passwordTwo.textContent = "";
    for (let i = 0; i<15; i++) {
        let randomIndexOne = Math.floor(Math.random()*characters.length);
        let randomIndexTwo = Math.floor(Math.random()*characters.length);
        let firstGen = characters[randomIndexOne];
        let secondGen = characters[randomIndexTwo];
        passwordOne.textContent += firstGen;
        passwordTwo.textContent += secondGen;
    }
}

function showPopUp() {
    let popup = document.getElementById("popup");
    popup.classList.add("show");

    setTimeout(()=>{
        popup.classList.remove("show");
    }, 1500);
}

function copyText(text) {
    navigator.clipboard.writeText(text)
    .then(()=>showPopUp())
    .catch(err=>console.error(err));
}

function copyPwOne() {
        const text = document.getElementById("pw1-el").textContent;
        copyText(text);

}

function copyPwTwo() {
        const text = document.getElementById("pw2-el").textContent;
        copyText(text);

}



