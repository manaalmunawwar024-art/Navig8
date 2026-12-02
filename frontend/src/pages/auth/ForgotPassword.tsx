
import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "Your email has been accepted. Password reset functionality will be available once the backend is connected."
    );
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
          <span>ONE PLATFORM. ALL RESOURCES.</span>
          <h1>Your resources, always within reach.</h1>
          <p>
            Access your university facilities, equipment and
            digital resources through one connected platform.
          </p>
        </div>

        <p className="login-intro-footer">
          Simplifying university resource management.
        </p>
      </section>

      <section className="login-form-section">
        <div className="login-form-wrapper">
          <div className="login-heading">
            <span>ACCOUNT RECOVERY</span>
            <h1>Forgot your password?</h1>
            <p>
              Don't worry. Enter your registered email address
              and we'll help you get back into your account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your registered email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <button type="submit">
              Send Reset Link
            </button>
          </form>

          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}

          <p className="login-register-link">
            Remember your password? <Link to="/">Sign in</Link>
          </p>

          <p className="login-copyright">
            © 2026 Navig8 Core. University Resource Management.
          </p>
        </div>
      </section>
    </div>
  );
}

export default ForgotPassword;
