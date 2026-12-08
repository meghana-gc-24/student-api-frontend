const API_URL = "https://student-api-bwif.onrender.com/api";

export const loginUser = async (credentials) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
};

export const getAllStudents = async (token, search = "", page = 1, limit = 5) => {
  const response = await fetch(
    `${API_URL}/students?name=${encodeURIComponent(search)}&page=${page}&limit=${limit}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not load students");
  }

  return data;
};

export const createStudent = async (student, token) => {
    const response = await fetch(`${API_URL}/students`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(student)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Could not create student");
    }

    return data;
};

export const updateStudent = async (id, student, token) => {
    const response = await fetch(`${API_URL}/students/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(student)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Could not update student");
    }

    return data;
};

export const deleteStudent = async (id, token) => {
    const response = await fetch(`${API_URL}/students/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Could not delete student");
    }

    return data;
};