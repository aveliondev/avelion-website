document.addEventListener("DOMContentLoaded", () => {
  const board = document.getElementById("kanban-columns");
  const reloadBtn = document.getElementById("reloadTasks");

  function createTaskCard(task) {
    const card = document.createElement("div");
    card.classList.add("task-card", `priority-${task.priority}`);
    card.innerHTML = `
      <p class="task-name">${task.name}</p>
      <span class="task-priority">${task.priority.toUpperCase()}</span>
    `;
    return card;
  }

  function createColumn(col) {
    const column = document.createElement("div");
    column.classList.add("kanban-column");
    column.innerHTML = `<h3>${col.title}</h3>`;

    const taskList = document.createElement("div");
    taskList.classList.add("task-list");

    col.tasks.forEach(task => {
      const taskCard = createTaskCard(task);
      taskList.appendChild(taskCard);
    });

    column.appendChild(taskList);
    return column;
  }

  function loadKanban() {
    fetch("../data/tareas.json")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar tareas.json");
        return res.json();
      })
      .then(data => {
        board.innerHTML = "";
        const kanban = data.kanban;

        kanban.columns.forEach(col => {
          const columnEl = createColumn(col);
          board.appendChild(columnEl);
        });
      })
      .catch(err => {
        console.error(err);
        board.innerHTML = `<p style="color:red;text-align:center;">Error cargando tareas. Revisa la consola.</p>`;
      });
  }

  reloadBtn.addEventListener("click", loadKanban);

  // Inicializar
  loadKanban();
});
