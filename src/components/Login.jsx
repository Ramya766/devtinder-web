import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    setIsLoading(true);
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true }
      );
      dispatch(addUser(res.data));
      return navigate("/");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async () => {
    setError("");
    setIsLoading(true);
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true }
      );
      dispatch(addUser(res.data.data));
      return navigate("/profile");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoading) return;
    if (isLoginForm) {
      handleLogin();
    } else {
      handleSignUp();
    }
  };

  const errorMessage =
    typeof error === "string"
      ? error
      : error?.message || "Something went wrong";

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-8">
      <div className="card w-full max-w-md bg-base-200 border border-base-300 shadow-xl">
        <div className="card-body p-6 sm:p-8 gap-5">
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight">
              {isLoginForm ? "Sign in to DevTinder" : "Create your account"}
            </h1>
            <p className="text-sm text-base-content/70">
              Match with developers, share ideas &amp; build together.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginForm && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <fieldset className="fieldset p-0">
                  <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                    First Name
                  </legend>
                  <input
                    type="text"
                    value={firstName}
                    placeholder="Ada"
                    className="input w-full"
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </fieldset>
                <fieldset className="fieldset p-0">
                  <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                    Last Name
                  </legend>
                  <input
                    type="text"
                    value={lastName}
                    placeholder="Lovelace"
                    className="input w-full"
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </fieldset>
              </div>
            )}

            <fieldset className="fieldset p-0">
              <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                Email Address
              </legend>
              <input
                type="email"
                value={emailId}
                placeholder="dev@example.com"
                className="input w-full"
                onChange={(e) => setEmailId(e.target.value)}
                required
              />
            </fieldset>

            <fieldset className="fieldset p-0">
              <legend className="fieldset-legend text-xs font-medium text-base-content/80">
                Password
              </legend>
              <label className="input w-full pr-2">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  placeholder="Enter your password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="btn btn-ghost btn-xs btn-circle text-base-content/60 hover:text-base-content"
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </label>
            </fieldset>

            {error && (
              <div role="alert" className="alert alert-error text-sm py-2.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 shrink-0 stroke-current"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full mt-2"
            >
              {isLoading && (
                <span className="loading loading-spinner loading-sm" />
              )}
              {isLoading
                ? isLoginForm
                  ? "Signing in..."
                  : "Creating account..."
                : isLoginForm
                ? "Login"
                : "Sign Up"}
            </button>
          </form>

          <div className="text-center pt-1">
            <button
              type="button"
              className="text-sm text-base-content/70 hover:text-primary transition-colors cursor-pointer"
              onClick={() => {
                setError("");
                setIsLoginForm((value) => !value);
              }}
            >
              {isLoginForm ? (
                <>
                  New to DevTinder?{" "}
                  <span className="font-semibold text-primary">Sign up</span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span className="font-semibold text-primary">Login</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;