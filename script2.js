const button = document.querySelector('#button');
const content = document.querySelector('#content');

button.addEventListener('click', function(){
    console.log("CLICK!"); 
    content.classList.toggle('content-hidden');
    if (content.classList.contains('content-hidden')){
        button.textContent = "Show block";
    } else{ 
        button.textContent = "Hide block";
    }
})