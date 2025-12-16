const items = document.querySelectorAll(".accordion-item");
items.forEach((accordion) => {
  const header = accordion.querySelector(".accordion-header");
  header.addEventListener("click", () => {
    accordion.classList.toggle("active");
  });
});
