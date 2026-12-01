import { API_BASE_URL } from "../config/config.js";

export async function getAllAppointments(selectedDate, patientName, token) {
  try {
    const url = new URL(`${API_BASE_URL}/appointments`);

    if (selectedDate) {
      url.searchParams.set("date", selectedDate);
    }

    if (patientName) {
      url.searchParams.set("patientname", patientName);
    }

    const response = await fetch(url, {
      header: { Authorization: `Bearer ${token}` },
      method: "GET",
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        data: data,
        message: "Failed get appointments. ",
      };
    }

    return {
      success: true,
      data: data,
      message: "Successfully get appointments.",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message:
        error.message ||
        "Something went wrong. Please try again in a few moments. ",
    };
  }
}
