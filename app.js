const form = document.getElementById("intakeForm");
const output = document.getElementById("output");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("type").value;
  const target = document.getElementById("target").value.trim();
  const notes = document.getElementById("notes").value.trim();

  const summary = [
    `التصنيف: ${type}`,
    `الهدف: ${target}`,
    `التاريخ: ${new Date().toISOString().slice(0, 10)}`,
    `الملخص: ${notes || "غير مرفق"}`
  ].join("\n");

  output.textContent = summary;
  output.hidden = false;
});
