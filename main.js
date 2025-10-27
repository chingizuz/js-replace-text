const form = document.querySelector(".form");
const input1 = document.querySelector(".input1");
const input2 = document.querySelector(".input2");
const text = document.querySelector(".text");
const errorText = document.querySelector(".error");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let piece1 = input1.value.trim();
  let piece2 = input2.value.trim();

  if (!text.textContent.includes(piece1)) {
    errorText.textContent = "Bu qism matnda yo'q";
  } else if (!piece1 || !piece2) {
    errorText.textContent = "To'ldiring";
  } else {
    errorText.textContent = "Kerakli qism o'zgardi";
    text.textContent = text.textContent.replaceAll(piece1, piece2);
  }
});
