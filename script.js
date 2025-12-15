import { modal } from "./modal.js";
const raw = localStorage.getItem("technology");
const list = raw ? JSON.parse(raw) : [];
const form = document.querySelector("form");
const ul = document.querySelector("ul");
const stripe = document.querySelector(".stripe");
ul.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (item) {
    const description = item.dataset.description;
    const id = parseInt(item.dataset.id);
    modal.open(item.textContent, description, id);
  }
});
render();
renderProgress();
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const inputTitle = event.currentTarget.querySelector("input[name=title]");
  const descTitle = event.currentTarget.querySelector(
    "input[name=description]"
  );
  const formData = new FormData(event.currentTarget);
  const title = formData.get("title");
  if (!title) {
    inputTitle.style.border = `1px solid red`;
  } else {
    inputTitle.style.border = `1px solid black`;
  }
  const description = formData.get("description");
  if (!description) {
    descTitle.style.border = `1px solid red`;
  } else {
    descTitle.style.border = `1px solid black`;
  }
  if (title && description) {
    const technology = {
      id: Date.now(),
      title: title,
      description: description,
      complete: false,
    };
    list.push(technology);
    saveLocalStorage();
    event.currentTarget.reset();
    render();
  }
});
function render() {
  const parent = document.querySelector("ul");
  parent.innerHTML = "";
  list.forEach((technology) => {
    const li = document.createElement("li");
    if (technology.complete) li.style.background = "green";
    li.className = "technology";
    li.textContent = technology.title;
    li.dataset.description = technology.description;
    li.dataset.id = technology.id;
    parent.appendChild(li);
    renderProgress();
  });
}
function saveLocalStorage() {
  localStorage.setItem("technology", JSON.stringify(list));
}
function renderProgress() {
  let background;
  const percent = computeProgress();
  if (percent <= 20) {
    background = "red";
  } else if (percent > 20 && percent < 70) {
    background = "yellow";
  } else if (percent > 70 && percent < 100) {
    background = "lime";
  } else {
    background = "green";
  }
  stripe.textContent = percent + "%";
  stripe.style.background = background;
  stripe.style.width = percent + "%";
}
function computeProgress() {
  if (list.length === 0) {
    return 0;
  }
  let doneCount = 0;
  for (let index = 0; index < list.length; index++) {
    if (list[index].complete) doneCount++;
  }
  return Math.round((100 * doneCount) / list.length);
}
export { list, saveLocalStorage, render };
