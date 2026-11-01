function Login() {
  return (
    <div className="auth-container">
      <div className="auth-card">
  <div className="brand">
    <div className="brand-logo">N</div>
    <div>
      <div className="brand-name">Navig8 Core</div>
      <div className="brand-subtitle">Resource Management</div>
    </div>
  </div>

  <h1>Welcome Back!</h1>
        <p>Sign in to your Navig8 Core account.</p>

        <form>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
          />
          <div style={{ textAlign: "right", marginBottom: 10 }}>
            <a
              href="/forgot-password"
              style={{
                color: "#315efb",
                fontSize: 13,
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Forgot Password?
            </a>
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="auth-footer">
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
}

export default Login;