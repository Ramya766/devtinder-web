import { useSelector, useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constant.js";
import { removeUser } from "../utils/userSlice.js";

const Navbar = () => {
  //subscribe to the store
  const user = useSelector((store) => store.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });
      dispatch(removeUser());
      return navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary/15 text-primary"
        : "text-base-content/75 hover:text-base-content hover:bg-base-300/60"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-base-200/85 backdrop-blur-md border-b border-base-300">
      <div className="navbar max-w-6xl mx-auto px-4 min-h-16">
        <div className="navbar-start gap-2">
          {user && (
            <div className="dropdown md:hidden">
              <div
                tabIndex={0}
                role="button"
                aria-label="Open navigation menu"
                className="btn btn-ghost btn-sm btn-square"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-200 border border-base-300 rounded-box z-50 mt-3 w-48 p-2 shadow-lg"
              >
                <li>
                  <NavLink to="/" end>
                    Feed
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/connections">Connections</NavLink>
                </li>
                <li>
                  <NavLink to="/requests">Requests</NavLink>
                </li>
              </ul>
            </div>
          )}

          <Link
            to="/"
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight hover:opacity-90 transition-opacity"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/15 text-primary border border-primary/30">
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
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </span>
            <span>
              Dev<span className="text-primary">Tinder</span>
            </span>
          </Link>
        </div>

        {user && (
          <nav className="navbar-center hidden md:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Feed
            </NavLink>
            <NavLink to="/connections" className={navLinkClass}>
              Connections
            </NavLink>
            <NavLink to="/requests" className={navLinkClass}>
              Requests
            </NavLink>
          </nav>
        )}

        <div className="navbar-end">
          {user && (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-sm text-base-content/70">
                Hi, <span className="font-medium text-base-content">{user.firstName}</span>
              </span>
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  aria-label="User menu"
                  className="btn btn-ghost btn-circle avatar ring-1 ring-base-300 hover:ring-primary/50 transition-all"
                >
                  <div className="w-9 rounded-full">
                    <img
                      alt={user.firstName ? `${user.firstName}'s photo` : "User Photo"}
                      src={user.photoUrl}
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-200 border border-base-300 rounded-box z-50 mt-3 w-52 p-2 shadow-lg"
                >
                  <li>
                    <Link to="/profile">Profile</Link>
                  </li>
                  <li>
                    <Link to="/connections">Connections</Link>
                  </li>
                  <li>
                    <Link to="/requests">Requests</Link>
                  </li>
                  <div className="divider my-1"></div>
                  <li>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="text-error hover:bg-error/10"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
