const year = document.querySelector("#year");
const themeButton = document.querySelector("#themeButton");
const jsonInput = document.querySelector("#jsonInput");
const formatButton = document.querySelector("#formatButton");
const copyButton = document.querySelector("#copyButton");
const toolMessage = document.querySelector("#toolMessage");

year.textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem("rustforgood-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeButton.textContent = "☀";
}

themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark ? "☀" : "☾";
  localStorage.setItem("rustforgood-theme", isDark ? "dark" : "light");
});

formatButton.addEventListener("click", () => {
  const value = jsonInput.value.trim();

  if (!value) {
    toolMessage.textContent = "Tempel JSON dulu ya.";
    return;
  }

  try {
    const parsed = JSON.parse(value);
    jsonInput.value = JSON.stringify(parsed, null, 2);
    toolMessage.textContent = "JSON berhasil dirapikan.";
  } catch {
    toolMessage.textContent = "JSON-nya belum valid. Cek koma, tanda kutip, dan kurungnya.";
  }
});

copyButton.addEventListener("click", async () => {
  if (!jsonInput.value.trim()) {
    toolMessage.textContent = "Belum ada hasil untuk disalin.";
    return;
  }

  try {
    await navigator.clipboard.writeText(jsonInput.value);
    toolMessage.textContent = "Hasil sudah disalin.";
  } catch {
    jsonInput.select();
    toolMessage.textContent = "Teks sudah dipilih, tekan Ctrl+C untuk menyalin.";
  }
});
