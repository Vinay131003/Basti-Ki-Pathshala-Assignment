const form = document.getElementById("volunteerForm");
const toast = new bootstrap.Toast(document.getElementById("formToast"));

const namePattern = /^[A-Za-z\s]{3,50}$/;
const phonePattern = /^[6-9]\d{9}$/;

function showAlert(message, type = "danger") {
  const alertBox = document.createElement("div");
  alertBox.className = `alert alert-${type} alert-dismissible fade show mt-3`;
  alertBox.role = "alert";
  alertBox.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
  form.appendChild(alertBox);

  setTimeout(() => {
    alertBox.remove();
  }, 4000);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  form.classList.remove("was-validated");

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const interest = document.getElementById("interest").value;
  const message = document.getElementById("message").value.trim();

  let isValid = true;

  if (!namePattern.test(name)) {
    isValid = false;
    showAlert("Please enter a valid name (3–50 letters only).");
  }

  if (!email) {
    isValid = false;
    showAlert("Email is required.");
  }

  if (!phonePattern.test(phone)) {
    isValid = false;
    showAlert("Please enter a valid 10-digit phone number.");
  }

  if (!interest) {
    isValid = false;
    showAlert("Please select an area of interest.");
  }

  if (message.length < 10) {
    isValid = false;
    showAlert(
      "Please provide more details in your message (at least 10 characters)."
    );
  }

  if (isValid) {
    toast.show();
    form.reset();
  }

  form.classList.add("was-validated");
});
