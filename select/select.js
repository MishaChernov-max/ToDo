const getTemplate = (data = [], placeholder, selectedId) => {
  let text = placeholder ?? "Выберите...";

  const items = data
    .map((item) => {
      const cls =
        item.id === selectedId ? "select-item selected" : "select-item";
      if (item.id === selectedId) text = item.value;
      return `<li class="${cls}" data-type="item" data-id="${item.id}">
        ${item.value}
      </li>`;
    })
    .join("");

  return `
    <div class="select-input" data-type="input">
      <span data-type="value">${text}</span>
      <i class="fas fa-arrow-down" data-type="input"></i>
    </div>
    <div class="select-dropdown">
      <ul class="select-list">
        ${items}
      </ul>
    </div>
  `;
};

export class Select {
  constructor(selector, options) {
    this.$el = document.querySelector(selector);
    this.options = options;
    this.selectedId = options.selectedId ?? null;

    this.#render();
    this.#setup();
  }

  #render() {
    const { data, placeholder } = this.options;
    this.$el.classList.add("select");
    this.$el.innerHTML = getTemplate(data, placeholder, this.selectedId);
  }

  #setup() {
    this.clickHandler = this.clickHandler.bind(this);
    this.$el.addEventListener("click", this.clickHandler);
  }

  clickHandler(event) {
    const { type } = event.target.dataset;

    if (type === "input") {
      this.toggle();
    }

    if (type === "item") {
      const id = event.target.dataset.id;
      this.select(id);
    }
  }

  get isOpen() {
    return this.$el.classList.contains("open");
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.$el.classList.add("open");
  }

  close() {
    this.$el.classList.remove("open");
  }

  get current() {
    return this.options.data.find((item) => item.id === this.selectedId);
  }

  select(id) {
    this.selectedId = id;
    const current = this.current;

    const span = this.$el.querySelector('[data-type="value"]');
    span.textContent = current.value;

    this.$el.querySelectorAll('[data-type="item"]').forEach((el) => {
      el.classList.remove("selected");
    });
    this.$el.querySelector(`[data-id="${id}"]`).classList.add("selected");

    if (this.options.onSelect) {
      this.options.onSelect(current);
    }

    this.close();
  }

  destroy() {
    this.$el.removeEventListener("click", this.clickHandler);
    this.$el.innerHTML = "";
  }
}
