export function tokenCheck(token) {
  if (!token) {
    localStorage.removeItem("userRole");
    alert("Session expired or invalid login. Please log in again to continue.");
    window.location.href = "/";
    return {
      success: false,
      message: "Session expired or invalid login. ",
    };
  }

  return { success: true, message: "Token verified. " };
}

export async function parseJson(data) {
  return await data.json().catch(() => ({}));
}
