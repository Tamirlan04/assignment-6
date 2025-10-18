const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    let tasks = []; 

    function renderTasks() {
      taskList.innerHTML = ''; 

      tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text;

        if (task.completed) {
          li.classList.add('completed');
        }

        li.addEventListener('click', () => {
          tasks[index].completed = !tasks[index].completed;
          renderTasks();
        });

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.className = 'deleteBtn';
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation(); // чтобы не срабатывал click на задаче
          tasks.splice(index, 1);
          renderTasks();
        });

        li.appendChild(delBtn);
        taskList.appendChild(li);
      });
    }

    addBtn.addEventListener('click', () => {
      const text = taskInput.value.trim();
      if (text !== '') {
        tasks.push({ text: text, completed: false });
        taskInput.value = '';
        renderTasks();
      }
    });

    taskInput.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') addBtn.click();
    });