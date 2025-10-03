function checkEmptyList() {
  const todoList = document.getElementById("todo-list");
  const emptyMessage = document.getElementById("empty-message");

  if (todoList.children.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
}

// Saat load pertama kali
checkEmptyList();

document.getElementById("todo-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const taskInput = document.getElementById("task");
  const dateInput = document.getElementById("date");
  const taskError = document.getElementById("task-error");
  const dateError = document.getElementById("date-error");

  let valid = true;

  // Reset error
  taskError.textContent = "";
  dateError.textContent = "";

  // Validasi
  if (taskInput.value.trim() === "") {
    taskError.textContent = "Tugas tidak boleh kosong!";
    valid = false;
  }

  if (dateInput.value === "") {
    dateError.textContent = "Tanggal harus diisi!";
    valid = false;
  }

  if (!valid) return;

  // Buat elemen list
  const li = document.createElement("li");

  const divLeft = document.createElement("div");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  const span = document.createElement("span");
  span.textContent = `${taskInput.value} - ${dateInput.value}`;

  divLeft.appendChild(checkbox);
  divLeft.appendChild(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Hapus";

  deleteBtn.addEventListener("click", function () {
    li.remove();
    checkEmptyList();
  });

  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      span.classList.add("completed");
    } else {
      span.classList.remove("completed");
    }
    applyFilter();
  });

  li.appendChild(divLeft);
  li.appendChild(deleteBtn);

  document.getElementById("todo-list").appendChild(li);

  // Reset input
  taskInput.value = "";
  dateInput.value = "";

  checkEmptyList();
  applyFilter();
});

// Filter
document.getElementById("filter").addEventListener("change", applyFilter);

function applyFilter() {
  const filterValue = document.getElementById("filter").value;
  const todos = document.querySelectorAll("#todo-list li");

  todos.forEach(todo => {
    const span = todo.querySelector("span");
    const isCompleted = span.classList.contains("completed");

    if (filterValue === "all") {
      todo.style.display = "flex";
    } else if (filterValue === "completed" && !isCompleted) {
      todo.style.display = "none";
    } else if (filterValue === "uncompleted" && isCompleted) {
      todo.style.display = "none";
    } else {
      todo.style.display = "flex";
    }
  });
}
