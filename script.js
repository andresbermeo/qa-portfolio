document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page refresh

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const errorMessage = document.getElementById("error");

    // Empty fields validation
    if (email === "" || password === "") {
        errorMessage.textContent = "Please fill in all fields.";
        errorMessage.style.display = "block";
        return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorMessage.textContent = "Please enter a valid email address.";
        errorMessage.style.display = "block";
        return;
    }

    // Password length validation
    if (password.length < 6) {
        errorMessage.textContent = "Password must be at least 6 characters.";
        errorMessage.style.display = "block";
        return;
    }

    // Success
    errorMessage.style.display = "none";
    alert("Login successful!");

    // Redirect simulation
    window.location.href = "dashboard.html";
});
