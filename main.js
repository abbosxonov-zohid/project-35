document.addEventListener("DOMContentLoaded", () => {

  const passwordEl = document.getElementById("password");
  const lengthInput = document.getElementById("length");
  const lengthVal = document.getElementById("lengthVal");
  const upper = document.getElementById("upper");
  const lower = document.getElementById("lower");
  const number = document.getElementById("number");
  const symbol = document.getElementById("symbol");
  const generateBtn = document.getElementById("generateBtn");
  const copyBtn = document.getElementById("copyBtn");

  const strengthText = document.getElementById("strengthText");
  const strengthBar = document.getElementById("strengthBar");

  const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const LOWER = "abcdefghijklmnopqrstuvwxyz";
  const NUMBERS = "0123456789";
  const SYMBOLS = "!@#$%^&*()_+{}[]<>?";

  lengthVal.textContent = lengthInput.value;

  lengthInput.addEventListener("input", () => {
    lengthVal.textContent = lengthInput.value;
    generatePassword();
  });

  generateBtn.addEventListener("click", generatePassword);

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(passwordEl.value);
    copyBtn.textContent = "✔";
    setTimeout(() => copyBtn.textContent = "📋", 1000);
  });

  function generatePassword() {
    let chars = "";
    if (upper.checked) chars += UPPER;
    if (lower.checked) chars += LOWER;
    if (number.checked) chars += NUMBERS;
    if (symbol.checked) chars += SYMBOLS;

    if (!chars) return;

    let password = "";
    for (let i = 0; i < lengthInput.value; i++) {
      password += chars[Math.floor(Math.random() * chars.length)];
    }

    passwordEl.value = password;
    updateStrength(password);
  }

  function updateStrength(password) {
    let strength = 0;
    if (password.length >= 12) strength++;
    if (upper.checked && lower.checked) strength++;
    if (number.checked) strength++;
    if (symbol.checked) strength++;

    if (strength <= 1) {
      strengthText.textContent = "Weak";
      strengthBar.style.width = "25%";
      strengthBar.style.background = "red";
    } else if (strength === 2) {
      strengthText.textContent = "Medium";
      strengthBar.style.width = "50%";
      strengthBar.style.background = "orange";
    } else {
      strengthText.textContent = "Strong";
      strengthBar.style.width = "100%";
      strengthBar.style.background = "green";
    }
  }

  generatePassword();
});
