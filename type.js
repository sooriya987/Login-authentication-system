
const validUsername = "admin";
const validPassword = "12345";

function authenticate() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");
  if (username === "" || password === "") {
    message.style.color = "yellow";
    message.innerHTML = "⚠️ Please fill in all fields.";
    return;
  }

  if (username === validUsername && password === validPassword) {
    message.style.color = "lightgreen";
    message.innerHTML = "✅ Login Successful! Redirecting...";
 successful login
    setTimeout(() => {
      window.location.href = "welcome.html";
    }, 1500);
  } else {
    message.style.color = "red";
    message.innerHTML = "❌ Invalid Username or Password!";
  }
}