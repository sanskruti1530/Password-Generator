// Character sets
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+{}[]:;<>,.?/~`";
const SIMILAR = "l1I0O";

// DOM elements
const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const upperEl = document.getElementById("upper");
const lowerEl = document.getElementById("lower");
const numberEl = document.getElementById("number");
const symbolEl = document.getElementById("symbol");
const excludeEl = document.getElementById("exclude");
const customEl = document.getElementById("custom");
const strengthEl = document.getElementById("strength");
const crackTimeEl = document.getElementById("crackTime");

// Generate password
function generatePassword() {
  let length = parseInt(lengthEl.value);
  let charset = "";

  if (upperEl.checked) charset += UPPER;
  if (lowerEl.checked) charset += LOWER;
  if (numberEl.checked) charset += NUMBERS;
  if (symbolEl.checked) charset += SYMBOLS;
  if (customEl.value) charset += customEl.value;

  if (excludeEl.checked) {
    charset = charset
      .split("")
      .filter((char) => !SIMILAR.includes(char))
      .join("");
  }

  if (!charset) {
    passwordEl.textContent = "Select at least one character set!";
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset[Math.floor(Math.random() * charset.length)];
  }

  passwordEl.textContent = password;
  checkStrength(password);
  estimateCrackTime(password);
}

// Password strength (simple)
function checkStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) strengthEl.textContent = "Strength: Weak";
  else if (score === 3 || score === 4) strengthEl.textContent = "Strength: Medium";
  else strengthEl.textContent = "Strength: Strong";
}

// Estimate crack time (very rough)
function estimateCrackTime(password) {
  const combinations = Math.pow(94, password.length); // assuming ~94 possible chars
  const guessesPerSecond = 1e10; // rough estimate
  const seconds = combinations / guessesPerSecond;
  const years = seconds / (60 * 60 * 24 * 365);
  crackTimeEl.textContent = `Estimated Crack Time: ~${Math.round(years)} years`;
}

// Preset shortcuts
function applyPreset(preset) {
  if (preset === "strong") {
    lengthEl.value = 16;
    upperEl.checked = true;
    lowerEl.checked = true;
    numberEl.checked = true;
    symbolEl.checked = true;
  } else if (preset === "medium") {
    lengthEl.value = 12;
    upperEl.checked = true;
    lowerEl.checked = true;
    numberEl.checked = true;
    symbolEl.checked = false;
  } else if (preset === "pin") {
    lengthEl.value = 4;
    upperEl.checked = false;
    lowerEl.checked = false;
    numberEl.checked = true;
    symbolEl.checked = false;
  }
  generatePassword();
}

// Optional: Click password to copy
passwordEl.addEventListener("click", () => {
  const text = passwordEl.textContent;
  navigator.clipboard.writeText(text).then(() => {
    alert("Password copied to clipboard!");
  });
});
