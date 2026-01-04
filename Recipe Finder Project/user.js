document.addEventListener("DOMContentLoaded", () => {
    const signupForm = document.getElementById("signupForm");
    const loginForm = document.getElementById("loginForm");
  
    if (signupForm) {
      signupForm.addEventListener("submit", function (e) {
        e.preventDefault();
  
        const username = document.getElementById("signupUsername").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("signupConfirmPassword").value;
  
        if (password.length < 6) {
          alert("Password must be at least 6 characters.");
          return;
        }
  
        if (password !== confirmPassword) {
          alert("Passwords do not match.");
          return;
        }
  
        const users = JSON.parse(localStorage.getItem("users")) || [];
  
        if (users.find(user => user.username === username)) {
          alert("Username already exists.");
          return;
        }
  
        users.push({ username, password });
        localStorage.setItem("users", JSON.stringify(users));
  
        alert("User registered successfully!");
        window.location.href = "index.html";
      });
    }
  
    if (loginForm) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
  
        const username = document.getElementById("loginUsername").value.trim();
        const password = document.getElementById("loginPassword").value;
  
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const user = users.find(user => user.username === username && user.password === password);
  
        if (user) {
          alert("Login successful!");
          window.location.href = "main.html";
        } else {
          alert("Invalid username or password.");
        }
      });
    }
  });
  