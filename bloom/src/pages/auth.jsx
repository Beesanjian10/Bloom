import "../css/global.css";
import "../css/auth.css";
import { useState } from "react";

export default function Auth({
  onNavigate,
  user,
  login,
  register,
  logout,
  authError,
  setAuthError,
}) {
  const [activeForm, setActiveForm] = useState("login");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSignup(e) {
    e.preventDefault();
    setMessage("");
    if (setAuthError) setAuthError("");

    const formData = new FormData(e.target);
    const email = formData.get("email").trim().toLowerCase();
    const username = formData.get("username").trim();
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    const success = await register(username, email, password);
    setSubmitting(false);

    if (success) {
      e.target.reset();
      onNavigate("home");
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    if (setAuthError) setAuthError("");

    const formData = new FormData(e.target);
    const email = formData.get("email").trim();
    const password = formData.get("password");

    setSubmitting(true);
    const success = await login(email, password);
    setSubmitting(false);

    if (success) {
      onNavigate("home");
    }
  }

  const displayMessage = authError || message;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      {/* Main Page Content */}
      <main
        className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-12 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: "url('/images/bouquet-31-authpage.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
        }}
      >
        <div className="flex flex-col gap-5 w-full max-w-md bg-bloom-cream/95 backdrop-blur-sm p-8 md:p-10 rounded-3xl shadow-2xl border border-white/60">
          <h1 className="font-serif text-3xl text-bloom-heading text-center">
            Welcome to Bloom
          </h1>

          {user ? (
            <div className="text-center space-y-4 py-4">
              <p className="font-serif text-xl text-bloom-heading">
                Signed in as {user.displayName || user.email}
              </p>
              <p className="text-sm text-bloom-body">{user.email}</p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate("shop")}
                  className="bg-bloom-primary text-white px-5 py-2.5 rounded-full hover:bg-bloom-primary-hover transition-colors cursor-pointer"
                >
                  Browse Shop
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="border border-bloom-primary text-bloom-primary px-5 py-2.5 rounded-full hover:bg-bloom-secondary-light transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="font-serif text-2xl text-bloom-heading text-center mb-4">
                Login/Sign Up
              </h2>
              <p className="font-serif text-bloom-body text-center">
                {activeForm === "login"
                  ? "Please login to your account."
                  : "Create your Bloom Floral account."}
              </p>

              <div className="flex p-1 bg-bloom-secondary-light rounded-xl mb-3">
                <button
                  type="button"
                  id="loginButton"
                  onClick={() => {
                    setActiveForm("login");
                    setMessage("");
                    if (setAuthError) setAuthError("");
                  }}
                  className={`w-1/2 py-2.5 rounded-lg font-medium transition-all duration-300 cursor-pointer ${
                    activeForm === "login"
                      ? "bg-bloom-primary text-white shadow-md"
                      : "text-bloom-body hover:text-bloom-primary"
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  id="signupButton"
                  onClick={() => {
                    setActiveForm("signup");
                    setMessage("");
                    if (setAuthError) setAuthError("");
                  }}
                  className={`w-1/2 py-2.5 rounded-lg font-medium transition-all duration-300 cursor-pointer ${
                    activeForm === "signup"
                      ? "bg-bloom-primary text-white shadow-md"
                      : "text-bloom-body hover:text-bloom-primary"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {activeForm === "login" && (
                <form className="space-y-4" onSubmit={handleLogin}>
                  <div className="flex items-center gap-3">
                    <label className="w-36" htmlFor="email">
                      Email:
                    </label>
                    <input
                      className="border border-bloom-border rounded px-3 py-2 w-full bg-white"
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Email"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="w-36" htmlFor="password">
                      Password:
                    </label>
                    <input
                      className="border border-bloom-border rounded px-3 py-2 w-full bg-white"
                      type="password"
                      name="password"
                      id="password"
                      placeholder="Password"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-bloom-primary text-white px-4 py-2.5 rounded-full hover:bg-bloom-primary-hover transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? "Logging in..." : "Login"}
                  </button>
                  {displayMessage && (
                    <p className="text-center text-sm text-bloom-primary font-medium">
                      {displayMessage}
                    </p>
                  )}
                </form>
              )}

              {activeForm === "signup" && (
                <form className="space-y-4" onSubmit={handleSignup}>
                  <div className="flex items-center gap-3">
                    <label className="w-36" htmlFor="signup-email">
                      Email:
                    </label>
                    <input
                      className="border border-bloom-border rounded px-3 py-2 w-full bg-white"
                      type="email"
                      name="email"
                      id="signup-email"
                      placeholder="Email"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="w-36" htmlFor="signup-username">
                      Username:
                    </label>
                    <input
                      className="border border-bloom-border rounded px-3 py-2 w-full bg-white"
                      type="text"
                      name="username"
                      id="signup-username"
                      placeholder="Username"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="w-36" htmlFor="signup-password">
                      Password:
                    </label>
                    <input
                      className="border border-bloom-border rounded px-3 py-2 w-full bg-white"
                      type="password"
                      name="password"
                      id="signup-password"
                      placeholder="Password (min 6 chars)"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="w-36" htmlFor="confirm-password">
                      Confirm Password:
                    </label>
                    <input
                      className="border border-bloom-border rounded px-3 py-2 w-full bg-white"
                      type="password"
                      name="confirmPassword"
                      id="confirm-password"
                      placeholder="Confirm Password"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-bloom-primary text-white px-4 py-2.5 rounded-full hover:bg-bloom-primary-hover transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? "Creating Account..." : "Create Account"}
                  </button>
                  {displayMessage && (
                    <p className="text-center text-sm text-bloom-primary font-medium">
                      {displayMessage}
                    </p>
                  )}
                </form>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}