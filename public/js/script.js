const preview = document.getElementById("preview");
const avatarInput = document.getElementById("avatarInput");
const randomBtn = document.getElementById("randomAvatarButton");
const form = document.getElementById("createStudentFrom");

// Функция для загрузки случайной аватарки
async function loadRandomAvatar() {
  try {
    const res = await fetch("/api/random-avatar");
    const data = await res.json();

    if (data.filename) {
      const url = `/imgs/${encodeURIComponent(data.filename)}`;
      preview.src = url;
      preview.style.display = "inline-block";
      avatarInput.value = data.filename;
    }
  } catch (err) {
    console.error(err);
    alert("Не удалось загрузить аватарку");
  }
}

randomBtn.addEventListener("click", loadRandomAvatar);

createStudentButton.addEventListener("click", async (e) => {
  e.preventDefault();
  if (!avatarInput.value) {
    alert("Сначала выберите аватарку!");
    return;
  }

  const formData = new FormData(form);
  const res = await fetch("/admin/student", {
    method: "POST",
    body: formData,
  });

  const result = await res.json();
  responseText.value = result.message;

  renderButton.click();
});

dumpButton.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = "/students/json-dump";
  link.download = "students.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

renderButton.addEventListener("click", async () => {
  const response = await fetch("/students");

  if (response.ok) {
    const data = await response.text();
    container.innerHTML = data;
  }
});

getJsonButton.addEventListener("click", async () => {
  const response = await fetch("/students/json");
  if (response.ok) {
    const data = await response.json();
    responseText.value = JSON.stringify(data, null, "\t");
  }
});

getTopAvgButton.addEventListener("click", async () => {
  const response = await fetch("/statistics/top-by-avg");
  if (response.ok) {
    const data = await response.json();
    responseText.value = JSON.stringify(data, null, "\t");
  }
});

getTopCoinButton.addEventListener("click", async () => {
  const response = await fetch("/statistics/top-by-coin");
  if (response.ok) {
    const data = await response.json();
    responseText.value = JSON.stringify(data, null, "\t");
  }
});

createRandomGroupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = new FormData(createRandomGroupForm);

  const response = await fetch("/admin/random-group", {
    method: "POST",
    body: form,
  });

  const data = await response.json();

  responseText.value = JSON.stringify(data, null, "\t");

  renderButton.click();
});

sendGiftsForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = new FormData(sendGiftsForm);

  const response = await fetch("/admin/random-gift", {
    method: "POST",
    body: form,
  });

  const data = await response.json();

  responseText.value = JSON.stringify(data, null, "\t");

  renderButton.click();
});
