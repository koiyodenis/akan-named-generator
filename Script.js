const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

document.getElementById("akanForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const day = parseInt(document.getElementById("day").value);
  const month = parseInt(document.getElementById("month").value);
  const year = parseInt(document.getElementById("year").value);
  const gender = document.querySelector('input[name="gender"]:checked');

  if (day < 1 || day > 31 || month < 1 || month > 12 || !gender) {
    alert("Please enter a valid date and select a gender.");
    return;
  }

  const CC = Math.floor(year / 100);
  const YY = year % 100;

  const d = Math.floor(
    ((4 * CC - 2 * CC - 1) + (5 * YY / 4) + (26 * (month + 1) / 10) + day) % 7
  );

  const akanName = gender.value === "male" ? maleNames[d] : femaleNames[d];

  document.getElementById("result").textContent =
    `You were born on a ${days[d]}. Your Akan name is ${akanName}.`;
});