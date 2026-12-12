console.log("Resource Shelf App Started");

function loadResources() {
  const data = localStorage.getItem("resourceShelfData");

  return data ? JSON.parse(data) : [];
}

function saveResources() {
  console.log("saveResources");
}

class ResourceStore {
  constructor() {
    this.resources = loadResources();
  }

  add(resource) {
    this.resources.push(resource);
    this.save();
  }

  remove(id) {
    this.resources = this.resources.filter(
      (resource) => resource.id !== Number(id),
    );

    this.save();
  }

  getAll() {
    return this.resources;
  }

  save() {
    localStorage.setItem("resourceShelfData", JSON.stringify(this.resources));
  }
}

const store = new ResourceStore();

function readForm() {
  console.log("readForm");

  const title = document.getElementById("title").value.trim();
  const url = document.getElementById("url").value.trim();
  const subject = document.getElementById("subject").value;

  return {
    id: Date.now(),
    title: title,
    url: url,
    subject: subject,
  };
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
  console.log("renderResources");

  const shelf = document.getElementById("shelf");
  const resources = store.getAll();

  shelf.innerHTML = resources
    .map(
      (resource) => `
        <div class="resource-card">
            <h3>${escapeHTML(resource.title)}</h3>

            <span class="badge">
                ${escapeHTML(resource.subject)}
            </span>

            <a
                href="${escapeHTML(resource.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="resource-link"
            >
                Open Resource
            </a>

            <button
                class="delete-btn"
                data-id="${resource.id}"
            >
                Delete
            </button>
        </div>
    `,
    )
    .join("");
}

function deleteResource(id) {
  console.log("deleteResource");

  store.remove(Number(id));

  saveResources();
  renderResources();
}

document
  .getElementById("resourceForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const resource = readForm();

    store.add(resource);

    saveResources();

    renderResources();

    this.reset();
  });

document.getElementById("shelf").addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    const id = Number(event.target.dataset.id);

    deleteResource(id);
  }
});

renderResources();
