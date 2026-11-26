import { API_BASE_URL } from "../config/config.js";

const PATIENT_API = API_BASE_URL + "/patient";

export async function patientSignup(data) {
  try {
    const response = await fetch(`${PATIENT_API}/signup`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(data),
    });

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        message: body.message || "Failed to sign up patient. ",
      };
    }

    return {
      success: true,
      data: body,
      message: body.message || "Paient sign up successfully. ",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error.message || "Network error. Please try again. ",
    };
  }
}

export async function patientLogin(data) {
  try {
    const response = await fetch(`${PATIENT_API}/login`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(data),
    });

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        message: body.message || "Failed to login patient. ",
      };
    }

    return { success: true, data: body, message: body.message || "Patient " };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error.message || "Network error. Please try again. ",
    };
  }
}

export async function getPatientData(token) {
  try {
    const tokenCheckRes = tokenCheck(token);

    if (!tokenCheckRes.success) {
      return tokenCheckRes;
    }

    const response = await fetch(`${PATIENT_API}/getdata`, {
      headers: { Authorization: `Bearer ${token}` },
      method: "GET",
    });

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        data: null,
        message: body.message || "Failed to get patient. ",
      };
    }

    return {
      success: true,
      data: body,
      message: body.message || "Get patient data successfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      data: null,
      message: `${error.name}: ${error.message}`,
    };
  }
}

export async function getPatientAppointments(id, token, user) {
  try {
    const tokenCheckRes = tokenCheck(token);

    if (!tokenCheckRes.success) {
      return tokenCheckRes;
    }

    if (!id) {
      return { success: false, message: "Missing ID. " };
    }

    if (!user) {
      return { success: false, message: "Missing user. " };
    }

    const response = await fetch(`${PATIENT_API}/${id}/appointments`, {
      headers: { Authorization: `Bearer ${token}`, "user-type": user },
      method: "GET",
    });

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        data: null,
        message: body.message || "Failed to get patient appointments. ",
      };
    }

    return {
      success: true,
      data: body,
      message: body.message || "Get patient appointment successfully. ",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      data: null,
      message: `${error.name}: ${error.message}`,
    };
  }
}

export async function filterAppointments(condition, name, token) {
  try {
    const url = new URL(PATIENT_API);

    if (condition) {
      url.searchParams.set("condition", condition);
    }

    if (name) {
      url.searchParams.set("name", name);
    }

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      method: "GET",
    });

    const body = await parseJson(response);

    if (!response.ok) {
      return {
        success: false,
        data: [],
        message: body.message || "Failed to filter appointments. ",
      };
    }

    return {
      success: true,
      data: body,
      message: body.message || "Filter appointment successfully. ",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      data: [],
      message: `${error.name}: ${error.message}`,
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
