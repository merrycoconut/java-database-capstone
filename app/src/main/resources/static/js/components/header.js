// TODO: click event listener to openModal
// TODO: test

function renderHeader() {
  // Checks the current page.We don't want to show the role-based header on the homepage
  if (window.location.pathname.endsWith("/")) {
    localStorage.removeItem("userRole");
    localStorage.removeItem("token");
  }

  //  Looks at the user's role and login token in localStorage ,to determine which header layout to show.
  const role = localStorage.getItem("userRole");
  const token = localStorage.getItem("token");

  // Add the condition to check invalid handle button.
  if (
    (role === "loggedPatient" || role === "admin" || role === "doctor") &&
    !token
  ) {
    localStorage.removeItem("userRole");
    alert("Session expired or invalid login. Please log in again.");
    window.location.href = "/";
    return;
  }

  let headerContent = "";

  // Injects the appropriate header HTML into the page.
  if (role == "admin") {
    headerContent += `
        <button id="addDocBtn" class="admin-btn" onclick="openModal('addDoctor')">Add Doctor</button>
        <a href="#" onclick="logout()">Logout</a>`;
  }

  // doctor: Show "Home" and Logout
  if (role == "doctor") {
    headerContent += `
        <a href="/home">Home</a>
        <a href="#" onclick="logout()">Logout</a>`;
  }

  // patient: Show "Login" and "Sign Up"
  if (role == "patient") {
    headerContent += `
        <button id="patientLoginBtn" class="patient-login-btn" onclick="openModal('loginPatient')">Login</button>
        <button id="patientSignUpBtn" class="patient-sign--btn" onclick="openModal('signUpPatient')">Sign Up</button>`;
  }

  // loggedPatient: Show "Home", "Appointments", and Logout
  if (role == "loggedPatient") {
    headerContent += `
        <a href="/home">Home</a>
        <a href="/appointments">Appointments</a>
        <a href="#" onclick="logout()">Logout</a>`;
  }

  let headerDiv = document.getElementById(header);

  headerDiv.innerHTML = headerContent;
  attachHeaderButtonListeners();
}

function attachHeaderButtonListeners() {
  console.log("test");
  document.addEventListener("DOMContentLoaded", renderHeader);
}

function logout() {
  //Remove both token and userRole from localStorage.
  localStorage.removeItem("userRole");
  localStorage.removeItem("token");

  // Redirect to homepage
  window.location.href = "/";

  // For patient we can retain their "role" as just patient, not loggedPatient, to show login/signup again.
}

function logoutPatient() {
  // Remove token
  localStorage.removeItem("token");

  // Set role back to "patient"
  localStorage.setItem("userRole", "patient");

  // Redirect to patient dashboard
  window.location.href = "/patientDashboard.html";
}
