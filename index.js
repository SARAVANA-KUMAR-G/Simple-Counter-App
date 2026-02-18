const num = document.getElementById("num");
const decbtn = document.getElementById("decbtn");
const resbtn = document.getElementById("resbtn");
const incbtn = document.getElementById("incbtn");

let counter = 0;

incbtn.onclick = function(){
    counter++;
    num.textContent = counter;
}
decbtn.onclick = function(){
    counter--;
    num.textContent = counter;
}
resbtn.onclick = function(){
    counter = 0;
    num.textContent = counter;
}
