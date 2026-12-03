// JavaScript for GL Dining
// (Bootstrap handles the nav menu - add our own features here later)

// Catering inquiry preview (no information is sent or stored).
const cateringForm = document.querySelector("#cateringForm");

if (cateringForm) {
  const previewButton = cateringForm.querySelector('button[type="submit"]');
  const feedback = cateringForm.querySelector(".catering-feedback");

  cateringForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const data = new FormData(cateringForm);

    feedback.textContent = [
      "Inquiry preview — not submitted",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Restaurant: ${data.get("restaurant")}`,
      `Event date: ${data.get("date") || "Not specified"}`,
      `Estimated guests: ${data.get("guests")}`,
      `Event details: ${data.get("message")}`,
      "Please call your preferred restaurant to discuss your inquiry."
    ].join("\n");
    feedback.hidden = false;
  });

  cateringForm.addEventListener("input", function () {
    feedback.hidden = true;
    feedback.textContent = "";
  });

  previewButton.disabled = false;
}
