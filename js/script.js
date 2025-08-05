const form = document.getElementById("volunteerForm");
const toast = new bootstrap.Toast(document.getElementById("formToast"));

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (form.checkValidity()) {
    toast.show();
    form.reset();
    form.classList.remove("was-validated");
  } else {
    form.classList.add("was-validated");
  }
});
