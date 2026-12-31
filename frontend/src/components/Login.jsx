import React, { useState } from "react";

const Login = ({ onSubmit, onForgotPassword }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (typeof onSubmit === "function") {
      onSubmit({ email, password });
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();

    if (typeof onForgotPassword === "function") {
      onForgotPassword(email);
    }
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {/* Email Address Field */}
          <div className="login-group">
            <label className="login-label" htmlFor="login-email">
              Email Address
            </label>

            <input
              className="login-input"
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Field */}
          <div className="login-group">
            <label className="login-label" htmlFor="login-password">
              Password
            </label>

            <div className="login-input-wrap">
              <input
                className="login-input login-input--password"
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className={`login-eye-btn ${showPassword ? "is-visible" : ""}`}
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {/* Eye-off icon (default hidden state) */}
                <svg
                  className="login-eye-off"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 3l18 18" />
                  <path d="M10.6 6.2A9.7 9.7 0 0 1 12 6c6.4 0 10 6 10 6a17.6 17.6 0 0 1-3.4 4.1" />
                  <path d="M6.4 7.7A17.4 17.4 0 0 0 2 12s3.6 6 10 6a9.5 9.5 0 0 0 4.3-1" />
                  <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                </svg>

                {/* Eye-open icon (visible state) */}
                <svg
                  className="login-eye-open"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>

            {/* Forgot Password */}
            <a
              className="login-forgot"
              href="#forgot-password"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </a>
          </div>
          <div className="login-group login-group--submit">
            <button type="submit" className="login-submit">
              Login
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Login;
