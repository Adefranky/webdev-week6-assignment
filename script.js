

// ----------- Custom Form Validation -----------
document.getElementById("signupForm").addEventListener("submit", function(event) {
  event.preventDefault(); // prevent form submission for validation
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let message = "";

  // Custom validation rules
  if (username.length < 3) {
    message = "Username must be at least 3 characters long.";
  } else if (!email.includes("@") || !email.includes(".")) {
    message = "Please enter a valid email address.";
  } else if (password.length < 6) {
    message = "Password must be at least 6 characters long.";
  } else {
    message = "Form submitted successfully!";
  }

  document.getElementById("formMessage").textContent = message;
  document.getElementById("formMessage").style.color =
    message.includes("successfully") ? "green" : "red";
});

// ----------- Interactive Feature 1: Click Counter -----------
let count = 0;
document.getElementById("countBtn").addEventListener("click", function() {
  count++;
  document.getElementById("countDisplay").textContent = count;
});

// ----------- Interactive Feature 2: Show/Hide Content -----------
let toggleContent = document.getElementById("toggleContent");
document.getElementById("toggleBtn").addEventListener("click", function() {
  if (toggleContent.style.display === "none") {
    toggleContent.style.display = "block";
  } else {
    toggleContent.style.display = "none";
  }
});
