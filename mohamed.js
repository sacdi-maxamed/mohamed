document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let faculty = document.getElementById("faculty").value;
  let password = document.getElementById("password").value;
  let message = document.getElementById("message");

  if (name === "" || email === "" || phone === "" || faculty === "" || password === "") {
    message.innerHTML = "All fields are required!";
    message.style.color = "red";
    return;
  }

  if (!email.includes("@")) {
    message.innerHTML = "Enter a valid email!";
    message.style.color = "red";
    return;
  }

  if (isNaN(phone)) {
    message.innerHTML = "Phone number must be numeric!";
    message.style.color = "red";
    return;
  }

  if (password.length < 8) {
    message.innerHTML = "Password must be at least 8 characters!";
    message.style.color = "red";
    return;
  }

  message.innerHTML = "Registration successful ✔";
  message.style.color = "green";
});