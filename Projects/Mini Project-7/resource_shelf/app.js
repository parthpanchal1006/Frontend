import { validateForm, validateURL } from "./validate.js";

import { initializeTheme, toggleTheme } from "./theme.js";

const form = document.getElementById("resourceForm");

const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const subjectInput = document.getElementById("subject");

const formError = document.getElementById("formError");
const shelf = document.getElementById("shelf");

const submitBtn = document.getElementById("submitBtn");
const themeBtn = document.getElementById("themeBtn");

let resources = [];

let currentEditingId = null;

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
                ? `<a href="${safeURL}"
                         target="_blank"
                         rel="noopener noreferrer">
                         Open Resource
                       </a>`
                : `<p>No valid URL provided</p>`
            }

            <div class="card-buttons">

                <button class="edit-btn"
                        data-id="${resource.id}">
                    Edit
                </button>

                <button class="delete-btn"
                        data-id="${resource.id}">
                    Delete
                </button>

            </div>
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

function editResource(id) {
  const resource = resources.find(function (item) {
    return item.id === Number(id);
  });

  if (!resource) {
    return;
  }

  titleInput.value = resource.title;
  urlInput.value = resource.url;
  subjectInput.value = resource.subject;

  currentEditingId = resource.id;

  submitBtn.textContent = "Update";

  formError.textContent = "";

  titleInput.focus();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = {
    title: titleInput.value,
    url: urlInput.value.trim(),
    subject: subjectInput.value,
  };

  const formMessage = validateForm(data);

  if (formMessage !== "") {
    formError.textContent = formMessage;
    return;
  }

  const urlMessage = validateURL(data.url);

  if (urlMessage !== "") {
    formError.textContent = urlMessage;
    return;
  }

  const duplicate = resources.some(function (resource) {
    return (
      resource.id !== currentEditingId &&
      resource.title.trim().toLowerCase() === data.title.trim().toLowerCase() &&
      resource.subject.trim().toLowerCase() ===
        data.subject.trim().toLowerCase()
    );
  });

  if (duplicate) {
    formError.textContent = "Already on your shelf";
    return;
  }

  if (currentEditingId !== null) {
    resources = resources.map(function (resource) {
      if (resource.id === currentEditingId) {
        return {
          id: resource.id,
          title: data.title.trim(),
          url: data.url,
          subject: data.subject,
        };
      }

      return resource;
    });
  } else {
    const newResource = {
      id: Date.now(),
      title: data.title.trim(),
      url: data.url,
      subject: data.subject,
    };

    resources.push(newResource);
  }

  saveResources();
  renderResources();

  formError.textContent = "";

  form.reset();

  currentEditingId = null;

  submitBtn.textContent = "Add Resource";
});

shelf.addEventListener("click", function (event) {
  if (event.target.classList.contains("edit-btn")) {
    const id = event.target.dataset.id;

    editResource(id);
  }

  if (event.target.classList.contains("delete-btn")) {
    const id = event.target.dataset.id;

    deleteResource(id);
  }
});

themeBtn.addEventListener("click", function () {
  toggleTheme();
});

initializeTheme();

loadResources();
