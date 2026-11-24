// TODO-1: handle token (e.g. send token to backend for authorization)
// TODO-2: Verify endpoint paths & response shapes against Spring controller

import { API_BASE_URL } from "../config/config.js";

const DOCTOR_API = API_BASE_URL + "/doctor";

export async function getDoctors() {
  // Sends a GET request to the doctor endpoint.
  try {
    const getDoctorsAPI = DOCTOR_API + "/getdoctors";

    const response = await fetch(getDoctorsAPI, {
      method: "GET",
    });

    if (!response.ok) {
      return { success: false, message: [] };
    }

    return { success: true, message: await response.json() };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error.message || "Network error. Please try again. ",
    };
  }
}

// TODO-1
export async function deleteDoctor(id, token) {
  const tokenCheckRes = tokenCheck(token);

  if (!tokenCheckRes.success) {
    return tokenCheckRes;
  }

  try {
    const deleteDoctorAPI = `${DOCTOR_API}/${id}`;
    const response = await fetch(deleteDoctorAPI, {
      method: "DELETE",
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message:
          data.message || `Failed to delete doctor (HTTP ${response.status}).`,
      };
    }

    return {
      success: true,
      message: data.message || "Doctor deleted successfully.",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error.message || "Network error. Please try again. ",
    };
  }
}

// TODO-1
export async function addDoctor(doctor, token) {
  const tokenCheckRes = tokenCheck(token);

  if (!tokenCheckRes.success) {
    return tokenCheckRes;
  }

  try {
    const addDoctorAPI = `${DOCTOR_API}/addnewdoctor`;
    const response = await fetch(addDoctorAPI, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doctor),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message:
          data.message || `Failed to add doctor (HTTP ${response.status}).`,
      };
    }

    return {
      success: true,
      message: data.message || "Doctor added successfully. ",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: error.message || "Network error. Please try again. ",
    };
  }
}

export async function filterDoctors(name, time, specialty) {
  try {
    const url = new URL(`${DOCTOR_API}/filter`);

    if (name) {
      url.searchParams.set("name", name);
    }

    if (time) {
      url.searchParams.set("time", time);
    }

    if (specialty) {
      url.searchParams.set("specialty", specialty);
    }

    const response = await fetch(url, {
      method: "GET",
    });

    if (!response.ok) {
      return { success: false, message: [] };
    }

    return { success: true, message: await response.json() };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error.message || "Network error. Please try again. ",
    };
  }
}

function tokenCheck(token) {
  if (!token) {
    // Redirect to login or show public view
    localStorage.removeItem("userRole");
    alert("Session expired or invalid login. Please log in again.");
    window.location.href = "/";
    return {
      success: false,
      message: "Session expired or invalid login. ",
    };
  }

  return { success: true, message: "Token verified. " };
}
