import { openModal } from "../components/modals";
import { API_BASE_URL } from "../config/config";

const ADMIN_API = API_BASE_URL + "/admin";
const DOCTOR_API = API_BASE_URL + "/doctor/login";

window.onload = function () {
  const adminBtn = document.getElementById("adminLogin");
  if (adminBtn) {
    adminBtn.addEventListener("click", () => {
      openModal("adminLogin");
    });
  }

  const doctorBtn = document.getElementById("doctorLogin");
  if (doctorBtn) {
    doctorBtn.addEventListener("click", () => {
      openModal("doctorLogin");
    });
  }
};

export async function adminLoginHandler() {
  try {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const admin = { username, password };

    const response = await fetch(ADMIN_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(admin),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem("token", data.token);
      selectRole("admin");
    } else {
      throw new Error("Invalid credentials! ");
    }
  } catch (error) {
    console.error("Admin login error:", error.message);
    alert("Something went wrong. Please try again.");
  }
}

export async function doctorLoginHandler() {
  try {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const doctor = { email, password };

    const response = await fetch(DOCTOR_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doctor),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem("token", data.token);
      selectRole("doctor");
    } else {
      throw new Error("Invalid credentials! ");
    }
  } catch (error) {
    console.error("Doctor login error:", error.message);
    alert("Something went wrong. Please try again.");
  }
}
