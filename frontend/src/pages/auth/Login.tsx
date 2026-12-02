
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || "Login failed. Please try again."
        );
      }

      navigate("/dashboard");
    } catch (error) {
      if (error instanceof TypeError) {
        setMessage(
          "Unable to connect to the server. Please check whether the backend is running."
        );
      } else {
        setMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <section className="login-intro">
        <div className="login-brand">
          <div className="login-logo">N</div>
          <div>
            <h2>Navig8 Core</h2>
            <p>University Resource Management</p>
          </div>
        </div>

        <div className="login-intro-content">
          <span className="login-eyebrow">ONE PLATFORM. ALL RESOURCES.</span>
          <h1>Manage your university resources with ease.</h1>
          <p>
            Discover, access and manage university facilities,
            equipment and digital resources through one
            connected platform.
          </p>
        </div>

        <div className="login-intro-footer">
          Simplifying university resource management.
        </div>
      </section>

      <section className="login-form-section">
        <div className="login-form-wrapper">
          <div className="login-mobile-brand">
            <div className="login-logo">N</div>
            <span>Navig8 Core</span>
          </div>

          <span className="login-welcome">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="login-description">
            Enter your details to access your workspace.
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="name@university.edu"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>
              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-forgot">
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {message && (
            <p className="login-message" role="alert">
              {message}
            </p>
          )}

          <div className="login-register">
            Don't have an account?
            <Link to="/register">Create an account</Link>
          </div>

          <p className="login-bottom-note">
            © 2026 Navig8 Core. University Resource Management.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Login;
