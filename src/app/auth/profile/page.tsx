/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { getProfile } from "@/actions/auth";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [originalProfile, setOriginalProfile] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState<{ name: string; password: string }>({ name: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
  async function fetchProfile() {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("No token found. Please login.");
      setTimeout(() => router.push("/auth/login"), 2000);
      return;
    }
    const result = await getProfile(token); // pass token here
    if (result.success) {
      setProfile(result.user);
    } else {
      setError(result.errors?.general || "Failed to fetch profile");
    }
  }
  fetchProfile();
}, [router]);



  // Show error for 5s, then hide and redirect if needed
  if (error) {
    setTimeout(() => {
      setError(null);
      if (error.includes("No token")) {
        router.push("/auth/login");
      }
    }, 10000);
  }

  if (!profile) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  const handleEdit = () => {
    setEditMode(true);
  setForm({ name: profile.name || "", password: "" });
    setSuccessMsg(null);
    setError(null);
  };

  const handleCancel = () => {
    setEditMode(false);
  setForm({ name: originalProfile.name || "", password: "" });
    setSuccessMsg(null);
    setError(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("No token found. Please login.");
      setTimeout(() => router.push("/auth/login"), 2000);
      return;
    }
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    const payload: { id: string; name: string; password?: string } = { id: profile.id, name: form.name };
    if (form.password) payload.password = form.password;
    const result = await (await import("@/actions/auth")).updateUser(payload, token);
    setLoading(false);
    if (result.success) {
      setSuccessMsg(result.message);
      setError(result.errors?.general || "");
      setEditMode(false);
      setProfile({ ...profile, name: form.name });
      setOriginalProfile({ ...profile, name: form.name });
      setForm({ ...form, password: "" });
    } else {
      setSuccessMsg("");
      setError(result.errors?.general || "Update failed");
    }
  };

  const handleDelete = async () => {
          const token = localStorage.getItem("token");
    if (!token) {
      setError("No token found. Please login.");
      setTimeout(() => router.push("/auth/login"), 2000);
      return;
    }
    if (!window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) return;
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    const result = await (await import("@/actions/auth")).deleteUser({ id: profile.id },token);
    setLoading(false);
    if (result.success) {
      setSuccessMsg(result.message + " Redirecting...");
      setTimeout(() => {
        localStorage.removeItem("token");
        router.push("/auth/register");
      }, 2000);
    } else {
      setError(result.errors?.general || "Delete failed");
    }
  };

  return (
    <div className="profile-container" style={{ maxWidth: 500, margin: "2rem auto", padding: "2rem", background: "#f8f8ff", borderRadius: 12 }}>
      <h1 className="profile-title" style={{ color: "var(--system-blue)", marginBottom: "1rem" }}>Profile</h1>
      <div style={{ marginBottom: "1rem" }}>
        {successMsg && <div style={{ color: "green" }}>{successMsg}</div>}
        {error && <div style={{ color: "red" }}>{error}</div>}
      </div>
      <div className="profile-data" style={{ fontSize: "1.1rem" }}>
        <div style={{ color: "var(--system-blue)", marginBottom: "0.5rem" }}>
          <strong>Name:</strong>{" "}
          {editMode ? (
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="register-input"
              style={{ color: '#1d4ed8', marginLeft: 8 }}
            />
          ) : (
            profile.name
          )}
        </div>
        <div style={{ color: "var(--system-blue)", marginBottom: "0.5rem" }}>
          <strong>Email:</strong>{" "}
          <span style={{ color: '#1d4ed8', marginLeft: 8 }}>{profile.email}</span>
        </div>
        <div style={{ color: "var(--system-blue)", marginBottom: "0.5rem" }}>
          <strong>Password:</strong>{" "}
          {editMode ? (
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="register-input"
              style={{ color: '#1d4ed8', marginLeft: 8 }}
              placeholder="Enter new password"
            />
          ) : (
            <span style={{ color: '#888' }}>••••••••</span>
          )}
        </div>
      </div>
      <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
        {!editMode ? (
          <>
            <button onClick={handleEdit} className="register-btn" style={{ background: "var(--system-blue)", color: "#fff" }} disabled={loading}>Edit</button>
            <button onClick={handleDelete} className="register-btn" style={{ background: "red", color: "#fff" }} disabled={loading}>Delete</button>
          </>
        ) : (
          <>
            <button onClick={handleSave} className="register-btn" style={{ background: "green", color: "#fff" }} disabled={loading}>Save</button>
            <button onClick={handleCancel} className="register-btn" style={{ background: "#888", color: "#fff" }} disabled={loading}>Cancel</button>
          </>
        )}
      </div>
    </div>
  );
}
