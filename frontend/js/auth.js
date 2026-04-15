// ✅ Redirect to Register Page
function goToRegister() {
    window.location.href = "register.html";
}

// ✅ Login Function (NO BACKEND AUTH FOR NOW)
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // 🔒 Basic validation
    if (!email || !password) {
        alert("Please enter email and password!");
        return;
    }

    // ✅ TEMPORARY LOGIN (Direct Redirect)
    alert("Login Successful!");

    // 🔥 REDIRECT TO DASHBOARD
    window.location.href = "dashboard.html";
}