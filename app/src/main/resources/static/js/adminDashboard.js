// TODO-1: correctly collect doctor object

import { openModal } from "./components/modals.js";
import {
  getDoctors,
  filterDoctors,
  addDoctor,
} from "./services/doctorServices.js";
import { createDoctorCard } from "./components/doctorCard.js";

document.addEventListener("DOMContentLoaded", () => {
  // Load Doctor Cards on Page Load
  loadDoctorCards();

  // Implement Search and Filter Logic
  document
    .getElementById("searchBar")
    ?.addEventListener("input", filterDoctorsOnChange);
  document
    .getElementById("filterTime")
    ?.addEventListener("change", filterDoctorsOnChange);
  document
    .getElementById("filterSpecialty")
    ?.addEventListener("change", filterDoctorsOnChange);

  // Add event listener to the "Add Doctor" button
  document.getElementById("addDocBtn")?.addEventListener("click", () => {
    openModal("addDoctor");
  });
});

// Fetch all doctors and display them in the dashboard.
async function loadDoctorCards() {
  const res = await getDoctors();

  if (!res.success) {
    console.log(res.message);
    renderNotFound();
    return;
  }

  renderDoctorCards(res.data);
}

// Filter doctors
async function filterDoctorsOnChange() {
  // Gathers current filter/search values
  const name = document.getElementById("searchBar")?.value.trim() || null;
  const time = document.getElementById("filterTime")?.value || null;
  const specialty = document.getElementById("filterSpecialty")?.value || null;

  // It iterates through the list passed doctors and display the cards.

  const res = await filterDoctors(name, time, specialty);
  if (!res.success) {
    renderNotFound();
    return;
  }
  renderDoctorCards(res.data);
}

export async function adminAddDoctor(event) {
  // TODO-1
  const doctor = event.target.value;

  // Verifies that a valid login token exists (to authenticate the admin).
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Session expired or invalid login. Please log in again.");
    window.location.href = "/";
    return;
  }

  // Send a POST request using saveDoctor() from './services/doctorServices.js'
  const res = await addDoctor(doctor, token);

  if (!res.success) {
    alert(res.message);
    return;
  }

  // If successful, closes the modal,
  document.getElementById("modal").style.display = "none";
  // reloads the page or doctor list
  alert("Add doctor successful! ");
  loadDoctorCards();
}

function renderDoctorCards(data) {
  // Clears existing content.
  const contentDiv = document.getElementById("content");
  contentDiv.innerHTML = "";

  if (!data) {
    renderNotFound();
    return;
  }

  // Iterates through results and injects
  for (let doctor of data) {
    contentDiv.appendChild(createDoctorCard(doctor));
  }
}

function renderNotFound() {
  const contentDiv = document.getElementById("content");
  contentDiv.innerHTML = "<p>No doctors found</p>";
}
