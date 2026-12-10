import "../css/global.css";
import "../css/auth.css";

export default function Auth() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      {/* Shared Navbar (Injected by main.js) */}
      <div id="navbar"></div>

      {/* Main Page Content */}
      <main className="flex flex-col md:flex-row gap-8 items-center max-w-7xl mx-auto w-full px-6 py-12">
        <div className="mt-8">
          {/* img Auth Form Content */}
        </div>
        <div className="flex flex-col gap-4 w-full max-w-md bg-bloom-cream p-8 rounded-2xl shadow-lg md:w-1/2">
          <h1 className=" font-serif text-3xl text-bloom-heading text-center">
            Welcome to Bloom
          </h1>
          <h2 className="font-serif text-2xl text-bloom-heading text-center mb-4">
            Login/Sign Up
          </h2>
          <p className=" font-serif text-bloom-body text-center ">
            Please login to your account.
          </p>
          <div className="flex justify-center gap-4 mb-4">
            <button
              id="loginButton"
              className="bg-bloom-primary text-white px-4 py-2 rounded-lg hover:bg-bloom-primary-dark"
            >
              Login
            </button>
            <button
              id="signupButton"
              className="bg-bloom-secondary text-white px-4 py-2 rounded-lg hover:bg-bloom-secondary-dark "
            >
              Sign Up
            </button>
          </div>
          <form className=" form1 login-form hidden space-y-4">
            <div className="flex items-center gap-3">
              <label className="w-36" htmlFor="email">
                Email:
              </label>
              <input
                className="border border-bloom-border rounded px-3 py-2 w-full"
                type="email"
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
          </form>
          <form className="form2 signup-form hidden space-y-4">
            <div className="flex items-center gap-3">
              <label className="w-36" htmlFor="signup-email">
                Email:
              </label>
              <input
                className="border border-bloom-border rounded px-3 py-2 w-full"
                type="email"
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
          </form>
        </div>
      </main>

      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        <h1 className="font-serif text-3xl text-bloom-heading">Page Title</h1>
      </main>

      {/* Shared Footer (Injected by main.js) */}
      <div id="footer"></div>
    </div>
  );
}