// TODO-1: how to display and collect availability time

export function openModal(type) {
  // Attaches a click listener on the modal's submit button that calls window.adminLoginHandler() or window.doctorLoginHandler().

  let modalContent = "";

  // 'signUpPatient' → inputs for patient details + Sign up button.
  if (type === "signUpPatient") {
    modalContent = `
        <span id="closeModal" class="close-modal">&times;</span>
        <h3>Patient Sign Up</h3>
        <section class="input-section">
            <label for="name"> Name</label>
            <input id="name" type="text" />
        </section>
        <section class="input-section">
            <label for="email"> Email</label>
            <input id="email" type="email" />
        </section>
        <section class="input-section">
            <label for="password"> Password</label>
            <input id="password" type="password" />
        </section>
        <section class="input-section">
            <label for="mobile"> Mobile number</label>
            <input id="mobile" type="tel" />
        </section>
        <section class="input-section">
            <label for="address"> Address</label>
            <input id="address" type="text" />
        </section>
        <button
        id="patientSignUpBtn"
        class="login-sign-btn"
        type="submit"
        onClick="signupPatient()"
        >
        Sign up
        </button>`;
  }

  // 'adminLogin' → inputs for username and password + a Login button.
  if (type === "adminLogin") {
    modalContent = `
        <span id="closeModal" class="close-modal">&times;</span>
        <h3>Admin Login</h3>
        <section class="input-section">
            <label for="username"> Username</label>
            <input id="username" type="text" />
        </section>
        <section class="input-section">
            <label for="password"> Password</label>
            <input id="password" type="password" />
        </section>
        <button id="adminLoginBtn" class="login-sign-btn" type="submit" onClick="adminLoginHandler()" >Login</button>`;
  }

  // 'doctorLogin' → inputs for email and password + a Login button.
  if (type === "doctorLogin") {
    modalContent = `
        <span id="closeModal" class="close-modal">&times;</span>
        <h3>Doctor Login</h3>
        <section class="input-section">
            <label for="email"> Email</label>
            <input id="email" type="email" />
        </section>
        <section class="input-section">
            <label for="password"> Password</label>
            <input id="password" type="password" />
        </section>

        <button id="doctorLoginBtn" class="login-sign-btn" type="submit" onClick="doctorLoginHandler()">Login</button>`;
  }

  // 'patientLogin' → inputs for email and password + a Login button.
  if (type === "patientLogin") {
    modalContent = `
        <span id="closeModal" class="close-modal">&times;</span>
        <h3>Patient Login</h3>
        <section class="input-section">
            <label for="email"> Email</label>
            <input id="email" type="email" />
        </section>
        <section class="input-section">
            <label for="password"> Password</label>
            <input id="password" type="password" />
        </section>

        <button id="patientLoginBtn" class="login-sign-btn" type="submit" onClick="patientLoginHandler()">Login</button>`;
  }

  // 'addDoctor' → inputs for doctor details + a submit button.
  // TODO-1
  if (type === "addDoctor") {
    modalContent = `
        <span id="closeModal" class="close-modal">&times;</span>
        <h3>Add Doctor</h3>
        <section class="input-section">
            <label for="name"> Name</label>
            <input id="name" type="text" />
        </section>        
        <section class="input-section">
            <label for="email"> Email</label>
            <input id="email" type="email" />
        </section>
        <section class="input-section">
            <label for="password"> Password</label>
            <input id="password" type="password" />
        </section>
        <section class="input-section">
            <label for="specialty"> Specialty</label>
            <input id="specialty" type="text" />
        </section>  
        <section class="input-section">
            <label for="mobile"> Mobile number</label>
            <input id="mobile" type="tel" />
        </section>  
        <section class="input-section">
            <label for="availability"> Availability time</label>
            <input id="availability" type="text" />
        </section>  

        <button id="doctorSignUpBtn" class="btn" type="submit" onClick="adminAddDoctor()">Login</button>`;
  }

  // TODO-1
  if (type === "bookAppointment") {
    modalContent = `
        <span id="closeModal" class="close-modal">&times;</span>
        <h3>Book Appointment</h3>
        <section class="input-section">
          <label for="patientName"> Patient Name</label>
          <input id="patientName" type="text" value="John Doe" />
        </section>
        <section class="input-section">
          <label for="doctorName"> Doctor Name</label>
          <input id="doctorName" type="text" value="Jenny Doe" />
        </section>
        <section class="input-section">
          <label for="appointmentDate"> Date</label>
          <input id="appointmentDate" type="date" />
        </section>
        <section class="input-section">
          <label for="appointmentTime"> Time</label>
          <select id="appointmentTime" class="drop-down">
            <option value="0910">09:00-10:00</option>
            <option value="0910">09:00-10:00</option>
            <option value="0910">09:00-10:00</option>
          </select>
        </section>
        <button
          id="bookAppointmentBtn"
          class="btn modal-btn"
          type="submit"
          onClick="bookAppointment()"
        >
          Book Appointment
        </button>`;
  }

  document.getElementById("modal-body").innerHTML = modalContent;
  document.getElementById("modal").style.display = "flex"; // show modal

  // When closeModal onClick, hide modal
  document.getElementById("closeModal").onclick = () => {
    closeModal();
  };
}

export function closeModal() {
  document.getElementById("modal").style.display = "none"; // hide modal
}
