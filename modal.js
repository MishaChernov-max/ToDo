import { list, saveLocalStorage, render } from "./script.js";
export const modal = {
  open(title, desc, id) {
    const element = list.find((el) => el.id === id);
    const backdrop = document.createElement("div");
    backdrop.className = "backdrop";
    backdrop.innerHTML = `  
      <div class="modal">
        <h4 class="modal-title">${title}</h4>
        <div class="modal-desc">
            ${desc}
        </div>
        <hr />
        <div class="modal-footer">
          <input type="checkbox"  ${
            element.complete ? "checked" : ""
          } /> <span>Выучил</span>
        </div>
      </div>
   `;
    document.body.appendChild(backdrop);
    backdrop.addEventListener("click", (event) => {
      const modalElem = event.target.closest(".modal");
      if (!modalElem) {
        modal.close();
      }
    });
    backdrop.addEventListener("change", (event) => {
      const checkbox = event.target.closest("input");
      if (checkbox) {
        element.complete = checkbox.checked;
        saveLocalStorage();
        render();
      }
    });
  },
  close() {
    const backdrop = document.querySelector(".backdrop");
    backdrop.remove();
  },
};
