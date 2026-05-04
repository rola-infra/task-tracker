let editIndex = -1;
let currentFilter = "all";
const stored = localStorage.getItem("tasks");
const tasks = stored ? JSON.parse(stored) : [];
const btnadd = document.querySelector(".btn-add");
const main = document.querySelector(".main");
const modal = document.querySelector(".modal");

btnadd.addEventListener("click", function () {
  main.style.display = "none";
  modal.style.display = "flex";
  modalInput.focus();
});

const btnsave = document.querySelector(".btn-save-modal");
const modalInput = document.querySelector(".enter");
const ulList = document.querySelector(".task-list ul");

btnsave.addEventListener("click", function () {
  if (modalInput.value === "") {
    return;
  }
  main.style.display = "flex";
  modal.style.display = "none";

  if (editIndex === -1) {
    tasks.push({ text: modalInput.value, completed: false });
  } else {
    tasks[editIndex].text = modalInput.value;
    editIndex = -1;
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  rendorTasks();
  modalInput.value = "";
});

function rendorTasks() {
  ulList.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tasks[i].completed;

    const li = document.createElement("li");
    const span = document.createElement("span");
    const editBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    editBtn.classList.add("btn-edit");
    deleteBtn.classList.add("btn-delete");

    editBtn.addEventListener("click", function () {
      editIndex = i;
      modalInput.value = tasks[i].text;
      main.style.display = "none";
      modal.style.display = "flex";
    });

    deleteBtn.addEventListener("click", function () {
      tasks.splice(i, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      rendorTasks();
    });

    checkbox.addEventListener("click", function () {
      tasks[i].completed = checkbox.checked;
      localStorage.setItem("tasks", JSON.stringify(tasks));
    });

    span.innerText = tasks[i].text;
    editBtn.innerText = "edit";
    deleteBtn.innerText = "delete";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    if (currentFilter === "all") {
      ulList.appendChild(li);
    } else if (currentFilter === "active" && tasks[i].completed === false) {
      ulList.appendChild(li);
    } else if (currentFilter === "completed" && tasks[i].completed === true) {
      ulList.appendChild(li);
    }
  }
}

const filterBtns = document.querySelectorAll(".filter-btn");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach((btn) => btn.classList.remove("active-filter")); // remove from all
    btn.classList.add("active-filter"); // add to clicked one
    currentFilter = btn.dataset.filter;
    rendorTasks();
  });
});

modalInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    btnsave.click();
  }
});

rendorTasks();
