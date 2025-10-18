const box = document.querySelector("#colorbox");

box.addEventListener('mouseover', function(){
    box.style.backgroundColor = "lightblue";
});

box.addEventListener('mouseout', function(){
    box.style.backgroundColor = "lightgreen";
});