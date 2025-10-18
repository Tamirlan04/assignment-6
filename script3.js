const button = document.querySelector('#button');
const content = document.querySelector('#content');
const button2 = document.querySelector('#button2');
const button3 = document.querySelector('#button3');

button.addEventListener('click', function(){
    console.log("CLICK!"); 
    content.classList.toggle('content-hidden');
    if (content.classList.contains('content-hidden')){
        button.textContent = "Show block";
    } else{ 
        button.textContent = "Hide block";
    }
});
let isBig = false;
const text = document.querySelector('#content');
button2.addEventListener('click', function(){
    if(!isBig){
        text.style.fontSize = "18px";
        isBig = true;
    }else {
        text.style.fontSize = "";
        isBig = false;
    }
});
let isPaint = false;
button3.addEventListener('click', function(){
    if(!isPaint){
        content.style.backgroundColor = "black";
        content.style.color = "white";
        isPaint = true;
    }else {
        content.style.backgroundColor = "";
        content.style.color = "";
        isPaint = false;
    }
});