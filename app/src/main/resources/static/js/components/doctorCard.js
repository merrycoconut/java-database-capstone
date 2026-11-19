// TODO-1: display availability. Note: you can join an array with join(", ") to display multiple times)
// TODO-2: finish the delete button
export function createDoctorCard(doctor) {
  // Create doctor card div.
  const cardDiv = document.createElement("div");
  cardDiv.classList.add("doctor-card");

  // Fetch the User’s Role
  const role = localStorage.getItem("userRole");

  // Create Doctor Info Section
  const contentDiv = document.createElement("div");
  contentDiv.classList.add("card-content");

  const name = document.createElement("p");
  name.textContent = "Dr. " + doctor.name;
  name.classList.add("card-title");

  const specialty = document.createElement("p");
  specialty.textContent = "Specialization: " + doctor.specialty;

  const email = document.createElement("p");
  email.textContent = "Email: " + doctor.email;

  // TODO-1
  const availability = document.createElement("p");
  availability.textContent = "Avaliable: " + doctor.availability;

  contentDiv.appendChild(name);
  contentDiv.appendChild(specialty);
  contentDiv.appendChild(email);
  contentDiv.appendChild(availability);

  // Create Button Container
  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("card-actions");

  // Conditionally Add Buttons Based on Role
  if (role === "admin") {
    // Add a delete button only for admins.
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Delete";
    // TODO-2
    removeBtn.addEventListener("click", async () => {
      // 1. Confirm deletion
      let isDelete = confirm("Are you sure you want to delete this doctor"); // return true or false
      // 2. Get token from localStorage
      const token = localStorage.getItem("token");
      // 3. Call API to delete
      // 4. On success: remove the card from the DOM

    });
  } else if (role === "patient") {
    // Patient (not logged in)
    const bookNow = document.createElement("button");
    bookNow.textContent = "Book Now";
    bookNow.addEventListener("click", () => {
      alert("Patient needs to login first.");
    });
  } else if (role === "loggedPatient") {
    // Patient (logged)
    const bookNow = document.createElement("button");
    bookNow.textContent = "Book Now";
    bookNow.addEventListener("click", async (e) => {
      const token = localStorage.getItem("token");
      const patientData = await getPatientData(token);
      showBookingOverlay(e, doctor, patientData);
    });
  }

  // Add card content and card buttons to card
  card.appendChild(infoDiv);
  card.appendChild(actionsDiv);

  return card;
}
