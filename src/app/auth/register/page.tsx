"use client";
import { register } from "@/actions/auth";
import Link from "next/link";
import { useState, useEffect, useActionState } from "react";
import { useRouter } from "next/navigation";

type RegisterErrors = {
  general?: string;
  name?: string;
  email?: string;
  password?: string | string[];
  confirmPassword?: string;
  [key: string]: string | string[] | undefined;
};

type RegisterState = {
  name?: string;
  email?: string;
  user?: unknown;
  token?: string;
  success?: string | boolean;
  errors?: RegisterErrors;
};

export default function RegisterPage() {
  function registerReducer(state: RegisterState, formData: FormData): Promise<RegisterState> {
    return register(formData);
  }
  const initialState: RegisterState = {};
  const [state, action, isPending] = useActionState<RegisterState, FormData>(registerReducer, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (state?.token) {
      localStorage.setItem("token", state.token);
    }
    if (state?.success) {
      // Delay redirect for 5 seconds after success
      const timer = setTimeout(() => {
        router.push("/");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [state, router]);

  return (
    <div className="register-container">
      <h1 className="register-title">Register</h1>
      {state?.success && (
        <div className="register-success" style={{ color: "var(--system-blue)", marginBottom: "1rem", fontWeight: "bold" }}>
          {state.success}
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
          <label className="register-label">Name</label>
          <input
            type="text"
            name="name"
            defaultValue={state?.name || ""}
            className="register-input"
            autoComplete="name"
                        style={{ color: '#1d4ed8' }}

          />
          {state?.errors?.name && (
            <p className="register-error">{state.errors.name}</p>
          )}
        </div>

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
            autoComplete="new-password"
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

        <div style={{ position: "relative" }}>
          <label className="register-label">Confirm Password</label>
          <input
            type={showConfirm ? "text" : "password"}
            name="confirmPassword"
            className="register-input"
            autoComplete="new-password"
                                    style={{ color: '#1d4ed8' }}

          />
          <span
            onClick={() => setShowConfirm((v) => !v)}
            style={{
              position: "absolute",
              right: 12,
              top: 38,
              cursor: "pointer",
              color: showConfirm ? "var(--system-blue)" : "#888",
              fontSize: "1.2rem"
            }}
            title={showConfirm ? "Hide password" : "Show password"}
          >
            {showConfirm ? (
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
          {state?.errors?.confirmPassword && (
            <p className="register-error">{state.errors.confirmPassword}</p>
          )}
        </div>
          
   

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "1rem" }}>
          <button
            disabled={isPending}
            className="register-btn"
          >
            {isPending ? "Registering..." : "Register"}
          </button>
          <Link href="/auth/login" className="text-link" style={{ marginLeft: "1rem" }}>
            or login here
          </Link>
        </div>
      </form>
    </div>
  );
}