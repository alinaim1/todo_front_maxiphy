"use client";
import Link from "next/link";
import { login } from "@/actions/auth";
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type LoginErrors = {
  general?: string;
  email?: string;
  password?: string | string[];
  [key: string]: string | string[] | undefined;
};

type LoginState = {
  email?: string;
  token?: string;
  success?: boolean;
  message?: string;
  errors?: LoginErrors;
};

export default function LoginPage() {
  function loginReducer(state: LoginState, formData: FormData): Promise<LoginState> {
    return login(formData);
  }
  const initialState: LoginState = {};
const [state, action, isPending] = useActionState<LoginState, FormData>(
    loginReducer,
    initialState
  );  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (state?.token && state?.success) {
      localStorage.setItem("token", state.token);
      // Delay redirect for 5 seconds after success
      const timer = setTimeout(() => {
        router.push("/");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state, router]);

  return (
    <div className="register-container">
      <h1 className="register-title">Login</h1>
      {state?.success && (
        <div className="register-success" style={{ color: "var(--system-blue)", marginBottom: "1rem", fontWeight: "bold" }}>
          {state.message}
          <br />
          <span style={{ fontSize: "0.95rem", color: "#555" }}>
            You will be redirected in 5 seconds...
          </span>
        </div>
      )}
      {state?.errors?.general && (
        <div className="register-error" style={{ color: "red", marginBottom: "1rem" }}>
          {state.errors.general}
        </div>
      )}
      <form action={action}>
        <div>
          <label className="register-label">Email</label>
          <input
            type="email"
            name="email"
            defaultValue={state?.email || ""}
            className="register-input"
            autoComplete="email"
            style={{ color: '#1d4ed8' }}
          />
          {state?.errors?.email && (
            <p className="register-error">{state.errors.email}</p>
          )}
        </div>
        <div style={{ position: "relative" }}>
          <label className="register-label">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            className="register-input"
            autoComplete="current-password"
            style={{ color: '#1d4ed8' }}
          />
          <span
            onClick={() => setShowPassword((v) => !v)}
            style={{
              position: "absolute",
              right: 12,
              top: 38,
              cursor: "pointer",
              color: showPassword ? "var(--system-blue)" : "#888",
              fontSize: "1.2rem"
            }}
            title={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="24" height="24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 1 12 6c3.978 0 7.432 2.19 9.02 5.223a2.25 2.25 0 0 1 0 1.554A10.477 10.477 0 0 1 12 18c-3.978 0-7.432-2.19-9.02-5.223a2.25 2.25 0 0 1 0-1.554z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="24" height="24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M9.88 9.88A3 3 0 0 0 12 15a3 3 0 0 0 2.12-5.12M6.53 6.53A10.477 10.477 0 0 1 12 6c3.978 0 7.432 2.19 9.02 5.223a2.25 2.25 0 0 1 0 1.554A10.477 10.477 0 0 1 12 18c-1.13 0-2.21-.19-3.22-.54" />
              </svg>
            )}
          </span>
          {state?.errors?.password && (
            Array.isArray(state.errors.password) ? (
              <ul className="register-error list-disc list-inside ml-4">
                {state.errors.password.map((err: string) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            ) : (
              <p className="register-error">{state.errors.password}</p>
            )
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "1rem" }}>
          <button
            disabled={false}
            className="register-btn"
          >
            Login
          </button>
          <Link href="/auth/register" className="text-link" style={{ marginLeft: "1rem" }}>
            or register here
          </Link>
        </div>
      </form>
    </div>
  );
}