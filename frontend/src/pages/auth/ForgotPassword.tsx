function ForgotPassword() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Forgot Password?</h1>

        <p>
          Enter your email address and we'll help you
          reset your password.
        </p>

        <form>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your registered email"
          />

          <button type="submit">
            Send Reset Link
          </button>
        </form>

        <p className="auth-footer">
          Remember your password? <a href="/">Login</a>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;