const form = document.querySelector("form");
const formData = {};
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const firstName = document.querySelector("input[name=firstName]");
  const lastName = document.querySelector("input[name=lastName]");
  const email = document.querySelector("input[name=email]");
  const message = document.querySelector("input[name=message]");
  const checkbox = document.querySelector("input[type=checkbox]");
  const radio = document.querySelectorAll("input[type=radio]");
  let isValid = true;
  const clearErrors = () => {
    document.querySelectorAll(".error-text").forEach((error) => error.remove());
    [firstName, lastName, email, message].forEach((input) => {
      input.style.border = "";
    });
  };
  const radioValidate = () => {
    return Array.from(radio).some((btn) => btn.checked);
  };
  const validate = (message, input) => {
    isValid = false;
    const div = document.createElement("div");
    div.className = "error-text";
    div.textContent = message;
    div.style.color = "red";
    input.style.border = "1px solid red";
    div.style.fontSize = "14px";
    input.parentNode.appendChild(div);
  };
  clearErrors();
  if (!firstName.value.trim()) {
    validate("Это поле обязательно для заполнения", firstName);
  } else if (firstName.value.length <= 4 || firstName.value.length > 30) {
    validate("Длина должна быть от 5 до 30", firstName);
  } else if (
    /[!@#$%^&*+=\-\[\]\\';,/{}|\\":<>\?]/.test(firstName.value.trim())
  ) {
    validate("Не должно быть спецсимолов", firstName);
  }

  if (!lastName.value.trim()) {
    validate("Это поле обязательно для заполнения", lastName);
  } else if (lastName.value.length <= 4 || lastName.value.length > 30) {
    validate("Длина должна быть от 5 до 30", lastName);
  } else if (
    /[!@#$%^&*+=\-\[\]\\';,/{}|\\":<>\?]/.test(lastName.value.trim())
  ) {
    validate("Не должно быть спецсимолов", lastName);
  }

  if (!message.value.trim()) {
    validate("Это поле обязательно для заполнения", message);
  } else if (message.value.length <= 4 || message.value.length > 30) {
    validate("Длина должна быть от 5 до 30", message);
  } else if (/[!@#$%^&*+=\-\[\]\\';,/{}|\\":<>\?]/.test(message.value.trim())) {
    validate("Не должно быть спецсимолов", message);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    validate("Введите email корректно", email);
  } else if (email.value.length <= 4 || email.value.length > 30) {
    validate("Длина должна быть от 5 до 30", email);
  }
  if (!checkbox.checked) {
    validate("Вы должны дать согласие", checkbox);
  }
  const radiobtn = radioValidate();
  if (!radiobtn) {
    validate("Это поле обязательно для заполнения", radio[0]);
  }

  if (isValid) {
    console.log(formData);
    form.reset();
  }
});
form.addEventListener("change", (event) => {
  const target = event.target;
  const name = target.name;
  const value = target.value;
  formData[name] = value;
});
