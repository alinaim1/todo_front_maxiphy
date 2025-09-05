/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
export async function register(formData: FormData) {
  if (!formData || typeof formData.get !== "function") {
    return { errors: { general: "Invalid form data" } };
  }
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  const errors: { [key: string]: string | string[] } = {};

  // Basic validation
  if (!name) errors.name = "Name is required";
  if (name && /[<>]/.test(name)) errors.name = "Name must not contain HTML tags.";
  if (!email) errors.email = "Email is required";
  if (email && /[<>]/.test(email)) errors.email = "Email must not contain HTML tags.";
  if (!password) errors.password = ["Password is required"];
  if (password && /[<>]/.test(password)) errors.password = ["Password must not contain HTML tags."];
  if (password && password.length < 6) errors.password = ["Password must be at least 6 characters."];
  if (password !== confirmPassword)
    errors.confirmPassword = "Passwords do not match";

  if (Object.keys(errors).length > 0) return { errors, name, email };

  try {
    console.log("Attempting to register user:", { name, email });
    const res = await fetch(`http://localhost:3000/users/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    console.log("Response status:", res.status);
    const data = await res.json();

    if (!res.ok) {
      return {
        errors: { general: Array.isArray(data.message) ? data.message.join(", ") : data.message || "Registration failed" },
        name,
        email,
        success: false,
        message: data.message || "Registration failed",
      };
    }


    // Registration success
    // Save token to cookie (if available) and return for redirect
    const token = data.token || data.access_token;
    const successMessage = data.message || "Registration successful! You will be redirected shortly.";
    if (token) {
      // Set cookie (server actions can't set cookies directly, but you can return the token for client-side storage)
      return { name: data.name, email: data.email, user: data, token, success: true, message: successMessage };
    }
    return { name: data.name, email: data.email, user: data, success: true, message: successMessage };
  } catch {
    return { errors: { general: "Server error" }, name, email, success: false, message: "Server error" };
  }
}
export async function login(formData: FormData) {
  if (!formData || typeof formData.get !== "function") {
    return { success: false, errors: { general: "Invalid form data" } };
  }
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const errors: { [key: string]: string | string[] } = {};
  if (!email) errors.email = "Email is required";
  if (email && /[<>]/.test(email)) errors.email = "Email must not contain HTML tags.";
  if (!password) errors.password = "Password is required";
  if (password && /[<>]/.test(password)) errors.password = "Password must not contain HTML tags.";
  if (password && password.length < 6) errors.password = "Password must be at least 6 characters.";

  if (Object.keys(errors).length > 0) return { success: false, errors, email };

  try {
    const res = await fetch("http://localhost:3000/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        errors: { general: Array.isArray(data.message) ? data.message.join(", ") : data.message || "Login failed" },
        email,
        message: data.message || "Login failed",
      };
    }

    // Login success
    const token = data.access_token || data.token;
    return {
      success: true,
      token,
      email,
      message: "Login successful! You will be redirected shortly.",
    };
  } catch {
    return { success: false, errors: { general: "Server error" }, email, message: "Server error" };
  }
}
export async function getProfile(token: string) {
  try {
    console.log("Fetching profile with token:", token);
    const res = await fetch(`http://localhost:3000/users/profile`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    console.log("Profile fetch response status:", res.status);

    const data = await res.json();

    if (!res.ok) {
      return { success: false, errors: { general: data.message || "Failed to fetch profile" } };
    }

    return { success: true, user: data };
  } catch {
    return { success: false, errors: { general: "Server error" } };
  }
}
export async function updateUser(payload: { id: string; name?: string; email?: string; password?: string }, token?: string) {

  if (!token) {
    return { success: false, errors: { general: "No token found. Please login." } };
  }
  try {
    const res = await fetch(`http://localhost:3000/users/update`, {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        errors: { general: data.message || "User update failed" },
      };
    }
    return { success: true, message: data.message };
  } catch (error: any) {
    return { success: false, errors: { general: error?.message || "Server error" } };
  }
}

export async function deleteUser(payload: { id: string },token?: string) {

  if (!token) {
    return { success: false, errors: { general: "No token found. Please login." } };
  }
  try {
    const res = await fetch(`http://localhost:3000/users/delete`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        errors: { general: data.message || "User deletion failed" },
      };
    }
    return { success: true, message: data.message };
  } catch (error: any) {
    return { success: false, errors: { general: error?.message || "Server error" } };
  }
}