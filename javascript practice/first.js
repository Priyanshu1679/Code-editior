document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop form from submitting

  const rno = document.getElementById("rno.").value;
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("errorMsg");

  // Very basic validation (replace with real backend validation later)
  if (rno === "123" && password === "123") {
    errorMsg.textContent = "";
    alert("Login successful! Redirecting...");
    // Redirect to dashboard (placeholder)
    window.location.href = "dashboard.html";
  } else {
    errorMsg.textContent = "Invalid rno or password.";
  }
});
