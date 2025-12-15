const items = Array.from({ length: 40 }, (_, index) => ({
  id: index + 1,
  title: `Item ${index + 1}`,
}));
let page = 1;
const ul = document.querySelector("ul");
const wrap = document.querySelector(".wrap");
const totalPages = Math.ceil(items.length / 10);
render();

wrap.addEventListener("click", (event) => {
  const tab = event.target.closest(".tab");
  if (tab) {
    const number = parseInt(tab.dataset.id);
    page = number;
    render();
  }
});

function render() {
  ul.innerHTML = "";
  wrap.innerHTML = "";
  for (let index = 1; index <= totalPages; index++) {
    const element = document.createElement("div");
    element.className = "tab";
    if (index === page) element.classList.add("active");
    element.textContent = "Tab" + index;
    element.dataset.id = index;
    wrap.appendChild(element);
  }
  const elements = paginate(items, page, 10);
  elements.forEach((elem) => {
    const li = document.createElement("li");
    li.textContent = elem.title;
    ul.appendChild(li);
  });
}
function paginate(array, currentPage, pageSize) {
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return array.slice(startIndex, endIndex);
}
