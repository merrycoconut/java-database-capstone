import { createElement } from "react";

export function openModal(type) {
  // Finds #modal, #modal-body, and #closeModal.
  // Builds different HTML inside #modal-body depending on type:
  // 'adminLogin' → inputs for username and password + a Login button.
  // 'doctorLogin' → inputs for email and password + a Login button.
  // (Later, header.js also calls openModal for 'addDoctor', 'loginPatient', and 'signUpPatient', so using an if / else if or switch makes it easy to expand later.)
  // Shows the modal (modal.style.display = "block" or "flex" — note index.css centers .modal with Flexbox, so "flex" centers it nicely).
  // Wires #closeModal to hide the modal (modal.style.display = "none").
  // Attaches a click listener on the modal's submit button that calls window.adminLoginHandler() or window.doctorLoginHandler().

  let modalContent = "";

  // 'adminLogin' → inputs for username and password + a Login button.
  if (type == "adminLogin") {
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
        <button id="adminLoginBtn" class="login-btn" type="submit" onClick="adminLoginHandler()" >Login</button>`;
  }

  // 'doctorLogin' → inputs for email and password + a Login button.
  if (type == "doctorLogin") {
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

        <button id="doctorLoginBtn" class="login-btn" type="submit onClick="doctorLoginHandler()"">Login</button>`;
  }

  document.getElementById("modal-body").innerHTML = modalContent;
  document.getElementById("modal").style.display = "flex"; // show modal

  // When closeModal onClick, hide modal
  document.getElementById("closeModal").onclick = () => {
    document.getElementById("modal").style.display = "none";
  };

}
