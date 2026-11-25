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

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        data: [],
        message: body.message || "Failed to get doctor. ",
      };
    }

    return {
      success: true,
      data: body,
      message: body.message || "Get doctor successfully. ",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      data: [],
      message: error.message || "Network error. Please try again. ",
    };
  }
}

export async function deleteDoctor(id, token) {
  const tokenCheckRes = tokenCheck(token);

  if (!tokenCheckRes.success) {
    return tokenCheckRes;
  }

  try {
    const deleteDoctorAPI = `${DOCTOR_API}/${id}`;
    const response = await fetch(deleteDoctorAPI, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "DELETE",
    });

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        message:
          body.message || `Failed to delete doctor (HTTP ${response.status}).`,
      };
    }

    return {
      success: true,
      data: body,
      message: body.message || "Doctor deleted successfully.",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error.message || "Network error. Please try again. ",
    };
  }
}

export async function addDoctor(doctor, token) {
  const tokenCheckRes = tokenCheck(token);

  if (!tokenCheckRes.success) {
    return tokenCheckRes;
  }

  try {
    const addDoctorAPI = `${DOCTOR_API}/addnewdoctor`;
    const response = await fetch(addDoctorAPI, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(doctor),
    });

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        message:
          body.message || `Failed to add doctor (HTTP ${response.status}).`,
      };
    }

    return {
      success: true,
      data: body,
      message: body.message || "Doctor added successfully. ",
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

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        data: [],
        message: body.message || "Failed filter doctors. ",
      };
    }

    return {
      success: true,
      data: body,
      message: body.message || "Filter doctors successfully. ",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      data: [],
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

async function parseJson(data) {
  return await data.json().catch(() => ({}));
}
