import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useAuth } from "./context/AuthContext";
import AuthCard from "./components/AuthCard";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const successMessage = location.state?.message;

  useEffect(() => {
    if (isAuthenticated) navigate("/home", { replace: true });
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) return null;

  const onSubmit = async (data) => {
    setApiError("");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email: data.email,
        password: data.password,
      });
      if (res.data.success) {
        login(res.data.user);
        const redirectTo = location.state?.from || "/home";
        navigate(redirectTo, { replace: true });
      } else {
        setApiError(res.data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (typeof err.response?.data === "string" ? err.response.data : null) ||
        "Invalid email or password.";
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to order from your favorite restaurants"
      footer={
        <>
          Don&apos;t have an account?
          <Link to="/signup">Create one</Link>
        </>
      }
    >
      {successMessage && (
        <div className="auth-alert auth-alert-success">{successMessage}</div>
      )}
      {apiError && <div className="auth-alert auth-alert-error">{apiError}</div>}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="auth-field">
          <label htmlFor="email">Email address</label>
          <div className="auth-input-wrap">
            <i className="fas fa-envelope"></i>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
              })}
            />
          </div>
          {errors.email && <p className="auth-field-error">{errors.email.message}</p>}
        </div>

        <div className="auth-field">
          <label htmlFor="password">Password</label>
          <div className="auth-input-wrap">
            <i className="fas fa-lock"></i>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              })}
            />
          </div>
          {errors.password && (
            <p className="auth-field-error">{errors.password.message}</p>
          )}
        </div>

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </AuthCard>
  );
}
