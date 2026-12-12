const form = document.getElementById("resourceForm");
const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const subjectInput = document.getElementById("subject");
const formError = document.getElementById("formError");
const shelf = document.getElementById("shelf");

let resources = [];

function loadResources() {
  const savedData = localStorage.getItem("resourceShelfData");

  if (savedData === null) {
    resources = [];
    renderResources();
    return;
  }

  try {
    const data = JSON.parse(savedData);

    if (Array.isArray(data)) {
      resources = data;
    } else {
      resources = [];
    }
  } catch (error) {
    resources = [];

    formError.textContent = "Saved data was damaged; starting fresh";

    console.log("Saved data was damaged");
  }

  renderResources();
}

function saveResources() {
  localStorage.setItem("resourceShelfData", JSON.stringify(resources));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

function renderResources() {
  shelf.innerHTML = "";

  resources.forEach(function (resource) {
    const card = document.createElement("div");

    card.className = "resource-card";

    const safeURL = /^https?:\/\//i.test(resource.url)
      ? escapeHTML(resource.url)
      : "";

    card.innerHTML = `
            <h3>${escapeHTML(resource.title)}</h3>

            <p>Subject: ${escapeHTML(resource.subject)}</p>

            ${
              safeURL
                ? `<a href="${safeURL}" target="_blank"
                         rel="noopener noreferrer">
                         Open Resource
                       </a>`
                : `<p>No valid URL provided</p>`
            }

            <button class="delete-btn"
                    data-id="${resource.id}">
                Delete
            </button>
        `;

    shelf.appendChild(card);
  });
}

function deleteResource(id) {
  resources = resources.filter(function (resource) {
    return resource.id !== Number(id);
  });

  saveResources();
  renderResources();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = {
    title: titleInput.value,
    url: urlInput.value.trim(),
    subject: subjectInput.value,
  };

  const error = validateForm(data);

  if (error !== "") {
    formError.textContent = error;
    return;
  }

  const duplicate = resources.some(function (resource) {
    return (
      resource.title.trim().toLowerCase() === data.title.trim().toLowerCase() &&
      resource.subject.trim().toLowerCase() ===
        data.subject.trim().toLowerCase()
    );
  });

  if (duplicate) {
    formError.textContent = "Already on your shelf";
    return;
  }

  const newResource = {
    id: Date.now(),
    title: data.title.trim(),
    url: data.url,
    subject: data.subject,
  };

  resources.push(newResource);

  saveResources();
  renderResources();

  formError.textContent = "";

  form.reset();
});

shelf.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    const id = event.target.dataset.id;

    deleteResource(id);
  }
});

loadResources();
