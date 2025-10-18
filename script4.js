const list = document.querySelector('#list');
const add = document.querySelector('#add');
const remove = document.querySelector('#remove');
let count = 3;

add.addEventListener('click', function(){
    count++;
    const li = document.createElement('li');
    li.textContent = `item ${count}`;
    li.classList.add(`list-inline-item`);
    list.appendChild(li);
});
remove.addEventListener('click', function() {
  if (list.lastChild) {
    list.removeChild(list.lastChild);
    count--;
    if (count <= 1){
      count = 0;
    }
  }
});