const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");

/* Click to open file */
dropArea.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", e => handleFiles(e.target.files));

/* Drag events */
dropArea.addEventListener("dragover", e => {
  e.preventDefault();
  dropArea.classList.add("hover");
});

dropArea.addEventListener("dragleave", () => {
  dropArea.classList.remove("hover");
});

dropArea.addEventListener("drop", e => {
  e.preventDefault();
  dropArea.classList.remove("hover");
  handleFiles(e.dataTransfer.files);
});

/* Handle Files */
function handleFiles(files) {
  [...files].forEach(file => {
    const card = document.createElement("div");
    card.className = "file-card";

    let previewHTML = `<p><b>${file.name}</b> (${(file.size/1024).toFixed(1)} KB)</p>`;

    if (file.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      card.appendChild(img);
    }

    card.innerHTML += `
      <div class="progress">
        <div class="progress-bar"></div>
      </div>
      <span class="remove">✖</span>
    `;

    preview.appendChild(card);

    const bar = card.querySelector(".progress-bar");

    /* Fake Upload Progress */
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      bar.style.width = progress + "%";
      if (progress >= 100) clearInterval(interval);
    }, 100);

    /* Remove file */
    card.querySelector(".remove").onclick = () => card.remove();
  });
}
