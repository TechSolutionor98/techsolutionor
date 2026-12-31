"use client";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import Toast from "@/components/Admin/Toast";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const showError = useCallback((message) => {
    setError(message);
    setToast({ message, type: "error" });
  }, []);

  function validate() {
    const cleanEmail = email.trim();
    if (!cleanEmail) return "Please enter your email address.";
    if (!EMAIL_RE.test(cleanEmail)) return "Please enter a valid email address.";
    if (!password) return "Please enter your password.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return null;
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setToast(null);

    // Client-side security checks before sending credentials
    const validationError = validate();
    if (validationError) {
      showError(validationError);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        const { user } = data;
        // Session token lives only in the httpOnly cookie set by the server.
        localStorage.removeItem("jwt");
        localStorage.setItem("user", JSON.stringify(user || {}));
        window.location.href = "/admin"; // Force reload and navigate to admin
        return;
      }

      // Never reveal whether the email exists: server returns a generic message.
      if (res.status === 401) {
        showError("Invalid email or password. Please check your credentials and try again.");
      } else if (res.status === 429) {
        const wait = data?.retryAfter ? ` Try again in ${data.retryAfter} seconds.` : " Please try again later.";
        showError("Too many failed login attempts." + wait);
      } else if (res.status === 503) {
        showError("Server authentication is not configured. Please contact the administrator.");
      } else {
        showError(data?.error || "Login failed. Please try again.");
      }
    } catch (err) {
      console.error("Login request failed:", err);
      showError("Connection error. Please check your network and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    //   background: "linear-gradient(135deg, #20507C 0%, #0e6b50 100%)"
    }}>
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <form
        onSubmit={handleLogin}
        noValidate
        style={{
          background: "#fff",
          padding: "40px 32px",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          minWidth: 340,
          display: "flex",
          flexDirection: "column",
          gap: 18
        }}
      >
        <h2 style={{ textAlign: "center", color: "#20507C", marginBottom: 8 }}>Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          autoComplete="username"
          onChange={e => setEmail(e.target.value)}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            color:'black'
          }}
        />
        <div style={{ position: "relative", width: "100%" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            required
            autoComplete="current-password"
            onChange={e => setPassword(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "12px",
              paddingRight: "40px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
              color:'black'
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(prev => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6b7280"
            }}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px",
            borderRadius: "8px",
            background: "#34953C",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "16px",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
            marginTop: "8px"
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        {error && (
          <div style={{ color: "red", textAlign: "center", marginTop: "4px" }}>
            {error}
          </div>
        )}
      </form>
    </div>
  );
}
