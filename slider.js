let index = 0;
const images = [
  "img/picture1.svg",
  "img/picture2.svg",
  "img/picture3.svg",
  "img/picture4.svg",
  "img/picture5.svg",
];
const slider = document.querySelector(".slider");
const imageArea = document.querySelector(".imageArea");
render(index);
slider.addEventListener("click", (event) => {
  const prev = event.target.closest(".btn.prev");
  const next = event.target.closest(".btn.next");
  if (next) {
    index = index === images.length - 1 ? 0 : (index += 1);
    render(index);
  } else if (prev) {
    index = index === 0 ? images.length - 1 : (index -= 1);
    render(index);
  }
  const dotElem = event.target.closest(".dot");
  if (dotElem) {
    const currentIndex = parseInt(dotElem.dataset.id);
    index = currentIndex;
    render(index);
  }
});
function render(index) {
  const imageSection = calculateImageArea(index);
  slider.innerHTML = "";
  slider.innerHTML = `<div class="wrap">
          <button class="btn prev">
            <img src="/img/Left-Arrow.svg" alt="Left-arrow" />
          </button>
          <div class="imageArea">
              ${imageSection}
          </div>
          <button class="btn next">
            <img src="/img/Right-Arrow.svg" alt="Right-arrow" />
          </button>
        </div>
        <div class="dotAreaSize">
        </div>`;
  dotRender();
}
function calculateImageArea(index) {
  let imageSection = "";
  if (index === 0) {
    imageSection += `<img class="active" src=${
      images[index]
    } alt="Right-arrow" />
              <img src=${images[index + 1]} alt="Right-arrow" />`;
  } else if (index === images.length - 1) {
    imageSection += `<img src=${images[index - 1]} alt="Right-arrow" />
              <img class="active" src=${images[index]} alt="Right-arrow" />`;
  } else {
    imageSection += `<img src=${images[index - 1]} alt="Right-arrow" />
              <img class="active" src=${
                images[index]
              } alt="Right-arrow" />  <img src=${
      images[index + 1]
    } alt="Right-arrow" />`;
  }
  return imageSection;
}
function dotRender() {
  const dotAreaSize = document.querySelector(".dotAreaSize");
  dotAreaSize.innerHTML = "";
  const slides = images.length > 6 ? 6 : images.length;
  for (let i = 0; i < slides; i++) {
    const dot = document.createElement("div");
    dot.className = "dot";
    if (index === i) dot.classList.add("active");
    dot.dataset.id = i;
    dotAreaSize.appendChild(dot);
  }
}
