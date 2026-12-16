// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Review preview
function previewReview() {
  const name = document.getElementById("reviewName").value.trim();
  const review = document.getElementById("reviewText").value.trim();
  const message = document.getElementById("reviewMessage");

  if (!name || !review) {
    message.textContent = "Please enter your name and review.";
    return;
  }

  message.textContent =
    "Thank you, " + name + "! Your review preview is ready. It has not been submitted or published.";
}