// TODO-1: Store JWT token in localStorage
// TODO-2: Redirects user to loggedPatientDashboard.html

import { createDoctorCard } from "./components/doctorCard.js";
import { closeModal, openModal } from "./components/modals.js";
import { getDoctors, filterDoctors } from "./services/doctorServices.js";
import { patientSignup, patientLogin } from "./services/patientServices.js";

document.addEventListener("DOMContentLoaded", () => {
  loadDoctorCards();

  // The Signup button (#patientSignup) → opens the patientSignup modal.
  document.getElementById("patientSignUpBtn")?.addEventListener("click", () => {
    openModal("signUpPatient");
  });

  // The Login button (#patientLogin) → opens the patientLogin modal.
  document.getElementById("patientLoginBtn")?.addEventListener("click", () => {
    openModal("loginPatient");
  });

  document
    .getElementById("searchBar")
    ?.addEventListener("input", filterDoctorsOnChange);
  document
    .getElementById("filterTime")
    ?.addEventListener("change", filterDoctorsOnChange);
  document
    .getElementById("filterSpecialty")
    ?.addEventListener("change", filterDoctorsOnChange);
});

async function loadDoctorCards() {
  const doctors = await getDoctors();

  const contentDiv = document.getElementById("content");
  if (contentDiv) {
    contentDiv.innerHTML = "";
  }

  for (let doctor of doctors) {
    const doctorCard = createDoctorCard(doctor);
    contentDiv.appendChild(doctorCard);
  }
}

async function filterDoctorsOnChange() {
  // Gathers current values from all three controls at once
  const name = document.getElementById("searchBar")?.value.trim() || null;
  const time = document.getElementById("filterTime")?.value || null;
  const specialty = document.getElementById("filterSpecialty")?.value || null;

  const contentDiv = document.getElementById("content");

  try {
    const response = await filterDoctors(name, time, specialty);

    // if response failed
    if (!response.success) {
      contentDiv.appendChild(
        renderMsg(response.message || "Failed filter doctors. "),
      );
      return;
    }

    renderDoctorCards(response.data);
  } catch (error) {
    console.error(error);
    contentDiv.innerHTML = "";
    contentDiv.appendChild(renderMsg(error.message || "Network error. "));
  }
}

function renderDoctorCards(data) {
  // Clears existing content.
  const contentDiv = document.getElementById("content");
  contentDiv.innerHTML = "";

  if (!Array.isArray(data) || data.length === 0) {
    contentDiv.appendChild(
      renderMsg("No doctors found with the given filters."),
    );
    return;
  }

  // Iterates through results and injects
  for (let doctor of data) {
    contentDiv.appendChild(createDoctorCard(doctor));
  }
}

function renderMsg(message) {
  const p = document.createElement("p");
  p.textContent = message;
  return p;
}

async function signupPatient(event) {
  // Prevent the browser's default form submission
  event.preventDefault();

  const form = document.getElementById("form");
  const formData = new FormData(form);

  try {
    const response = await patientSignup(formData);

    if (!response.success) {
      alert(response.message || "Failed sign up patient. ");
      return;
    }

    alert("Sign up successfully! ");
    closeModal(); // close sign up modal
    window.location.reload(); // reload page
    openModal("patientLogin"); // open login modal
  } catch (error) {
    console.error(error);
    alert(
      `${error.name}: ${error.message}` || "Network error. Please try again. ",
    );
  }
}

async function loginPatient(event) {
  event.preventDefault();

  const form = document.getElementById("form");
  const formData = Object.fromEntries(new FormData(form));

  try {
    const response = await patientLogin(formData);

    if (!response.success) {
      alert("Failed login patient. ");
      return;
    }

    // On success:
    // TODO-1
    // TODO-2
  } catch (error) {
    console.error(error);
    alert("Network error. Please try again. ");
  }
}
