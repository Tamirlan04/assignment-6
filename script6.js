const input = document.querySelector('#input');
const output = document.querySelector('#output');

input.addEventListener('keyup', function(){
    output.textContent = "You typed: " + input.value;
})