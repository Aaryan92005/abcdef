document.getElementById("learnMore")?.addEventListener("click", () => {
    window.location.href = "about.html";
  });
  

// Contact form console output
document.getElementById("contactForm")?.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload
  
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
  
    console.log("Form Submitted:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);
  
    // Optional: feedback in UI
    alert("Message logged to console!");
    this.reset();
  });
  
  // ==== LOGIN & REGISTER HANDLING ====
const toggleLink = document.getElementById("toggleForm");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const formTitle = document.getElementById("formTitle");

toggleLink?.addEventListener("click", (e) => {
  e.preventDefault();

  if (registerForm.classList.contains("hidden")) {
    // Switch to Register
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    formTitle.textContent = "Register";
    toggleLink.textContent = "Login";
  } else {
    // Switch to Login
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    formTitle.textContent = "Login";
    toggleLink.textContent = "Register";
  }
});

// Log Login form data
loginForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  console.log("Login Attempt:");
  console.log("Email:", email);
  console.log("Password:", password);
  alert("Login data logged to console!");
});

// Log Register form data
registerForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  console.log("Registration Submitted:");
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Password:", password);
  alert("Registration data logged to console!");
});
