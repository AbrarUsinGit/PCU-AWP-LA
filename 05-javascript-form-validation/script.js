document.getElementById("registration-form").addEventListener("submit", function (event) {
  event.preventDefault();
  var password = document.getElementById("password").value;
  if (password.length < 6) {
    document.getElementById("message").textContent = "Password must contain at least 6 characters.";
    return;
  }
  document.getElementById("message").textContent = "Form is valid. Registration is ready to be submitted.";
});
