import "../css/global.css";
import "../css/auth.css";
import { useState } from "react";

export default function Auth({ onNavigate }) {
  const [activeForm, setActiveForm] = useState("login");
  const [message, setMessage] = useState("");
  function handleSignup(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const email = formData.get("email").trim().toLowerCase();
    const username = formData.get("username");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    // Check if passwords match
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
      setMessage("This email is already registered.");
      return;
    }

    // Create new user
    const newUser = {
      email: email,
      username: username,
      password: password
    };

    // Save user
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setMessage("Account created successfully! Please login.");

    e.target.reset();
  }

  function handleLogin(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const email = formData.get("email");
    const password = formData.get("password");

    // Get saved users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const user = users.find(
      user => user.email === email && user.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify({
        email: user.email,
        username: user.username
      }));

      setMessage(`Welcome back, ${user.username}!`);

      onNavigate("home");
    } else {
      setMessage("Invalid email or password.");
    }
  }
  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">


      {/* Main Page Content */}
      <main
        className="h-[calc(100vh-80px)] flex items-center justify-center px-6 py-12 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: "url('/images/bouquet-31-authpage.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
        }}
      >
        <div className="flex flex-col gap-5 w-full max-w-md bg-bloom-cream/95 backdrop-blur-sm p-8 md:p-10 rounded-3xl shadow-2xl border border-white/60">
          <h1 className=" font-serif text-3xl text-bloom-heading text-center">
            Welcome to Bloom
          </h1>
          <h2 className="font-serif text-2xl text-bloom-heading text-center mb-4">
            Login/Sign Up
          </h2>
          <p className=" font-serif text-bloom-body text-center ">
            Please login to your account.
          </p>
          <div className="flex p-1 bg-bloom-secondary-light rounded-xl mb-3">
            <button
              type="button"
              id="loginButton"
              onClick={() => {
                setActiveForm("login")
                setMessage("");
              }
              }
              className={`w-1/2 py-2.5 rounded-lg font-medium transition-all duration-300 ${activeForm === "login"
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
                setActiveForm("signup")
                setMessage("");
              }}
              className={`w-1/2 py-2.5 rounded-lg font-medium transition-all duration-300 ${activeForm === "signup"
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
                  className="border border-bloom-border rounded px-3 py-2 w-full"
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
                  className="border border-bloom-border rounded px-3 py-2 w-full"
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Password"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-bloom-primary text-white px-4 py-2 rounded hover:bg-bloom-primary-dark"
              >
                Login
              </button>
              {message && (
                <p className="text-center text-sm text-bloom-primary">
                  {message}
                </p>
              )}
            </form>
          )}

          {activeForm === "signup" && (
            <form className="space-y-4" onSubmit={handleSignup}>
              <div className="flex items-center gap-3">
                <label className="w-36" htmlFor="signup-email" >
                  Email:
                </label>
                <input
                  className="border border-bloom-border rounded px-3 py-2 w-full"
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
                  className="border border-bloom-border rounded px-3 py-2 w-full"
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
                  className="border border-bloom-border rounded px-3 py-2 w-full"
                  type="password"
                  name="password"
                  id="signup-password"
                  placeholder="Password"
                  required
                />
              </div>
              <div className="flex items-center gap-3">
                <label className="w-36" htmlFor="confirm-password">
                  Confirm Password:
                </label>
                <input
                  className="border border-bloom-border rounded px-3 py-2 w-full"
                  type="password"
                  name="confirmPassword"
                  id="confirm-password"
                  placeholder="Confirm Password"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-bloom-primary text-white px-4 py-2 rounded hover:bg-bloom-primary-dark"
              >
                Create Account
              </button>
              {message && (
                <p className="text-center text-sm text-bloom-primary">
                  {message}
                </p>
              )}
            </form>
          )}
        </div>
      </main>




    </div>
  );
}