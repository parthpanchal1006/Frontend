const message = document.getElementById("message");
const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

const allBtn = document.getElementById("allBtn");
const doneBtn = document.getElementById("doneBtn");
const pendingBtn = document.getElementById("pendingBtn");

let tasks = [];
let currentFilter = "All";

fetch("https://jsonplaceholder.typicode.com/todos?userId=3")
  .then(function (response) {
    if (!response.ok) {
      message.textContent = `Could not load checklist (status ${response.status})`;

      return Promise.reject("Request failed");
    }

    return response.json();
  })
  .then(function (data) {
    if (!data) {
      return;
    }

    tasks = data.slice(0, 10);

    message.textContent = "Checklist loaded successfully.";

    updateCounts();
    renderTasks();
  })
  .catch(function (error) {
    if (error !== "Request failed") {
      message.textContent = "Could not load checklist.";
    }
  });

function updateCounts() {
  let doneCount = 0;
  let pendingCount = 0;

  for (let task of tasks) {
    if (task.completed === true) {
      doneCount++;
    } else {
      pendingCount++;
    }
  }

  allBtn.textContent = `All (${tasks.length})`;
  doneBtn.textContent = `Done (${doneCount})`;
  pendingBtn.textContent = `Pending (${pendingCount})`;
}

function renderTasks() {
  taskList.innerHTML = "";

  for (let task of tasks) {
    if (currentFilter === "Done" && task.completed === false) {
      continue;
    }

    if (currentFilter === "Pending" && task.completed === true) {
      continue;
    }

    const li = document.createElement("li");

    li.textContent = `${task.title} - ${task.completed ? "Done" : "Pending"}`;

    taskList.appendChild(li);
  }
}

allBtn.addEventListener("click", function () {
  currentFilter = "All";

  renderTasks();
});

doneBtn.addEventListener("click", function () {
  currentFilter = "Done";

  renderTasks();
});

pendingBtn.addEventListener("click", function () {
  currentFilter = "Pending";

  renderTasks();
});

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (title === "") {
    message.textContent = "Please enter a task.";
    return;
  }

  fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",

    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },

    body: JSON.stringify({
      title: title,
      completed: false,
      userId: 3,
    }),
  })
    .then(function (response) {
      if (!response.ok) {
        message.textContent = `Could not save task (status ${response.status})`;

        return Promise.reject("POST failed");
      }

      return response.json();
    })
    .then(function (data) {
      if (!data) {
        return;
      }

      tasks.push(data);

      message.textContent = `Saved with id ${data.id}`;

      taskInput.value = "";

      updateCounts();
      renderTasks();
    })
    .catch(function (error) {
      if (error !== "POST failed") {
        message.textContent = "Could not save task.";
      }
    });
});
