import { Select } from "./select/select.js";
const select = new Select("#select", {
  placeholder: "Выберите технологию",
  data: [
    { id: "html", value: "HTML" },
    { id: "css", value: "CSS" },
    { id: "js", value: "JavaScript" },
  ],
  selectedId: "js",
  onSelect(item) {
    console.log("Выбрано:", item);
  },
});
