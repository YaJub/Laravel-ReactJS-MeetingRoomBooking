import React, { useMemo, useState } from "react";
import "../../assets/stylesheet/Header.css";
import { Outlet, Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useContext } from "react";
import { AuthContext } from "../../context/contexts";

const Header = () => {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const userName = localStorage.getItem("user_name") || "";
  const isAuthenticated = !!localStorage.getItem("auth_token");
  const initials = useMemo(() => {
    return userName
      .split(" ")
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }, [userName]);
  const userRole = localStorage.getItem("user_role") || "";

  const handleLogout = async () => {
    await logout(); // gọi hàm logout từ context, context sẽ clear localStorage + setUser(null)
    navigate("/login");
  };

  return (
    <header>
      <nav className="bg-gradient-to-r from-blue-500 to-blue-600 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="text-white !no-underline font-bold text-lg"
            >
              CodeComplete
            </Link>

            {/* Mobile toggle */}
            <div className="lg:hidden">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-white hover:text-gray-100 focus:outline-none"
              >
                {menuOpen ? (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>

            {/* Desktop nav */}
            <div className="hidden lg:flex lg:items-center lg:space-x-10">
              <Link
                to="/"
                className="text-white hover:text-gray-100 !no-underline"
              >
                Home
              </Link>
              <Link
                to="rooms"
                className="text-white hover:text-gray-100 !no-underline"
              >
                Room
              </Link>
              <Link
                to="booking"
                className="text-white hover:text-gray-100 !no-underline"
              >
                Booking
              </Link>
            </div>

            {/* Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link
                to="booking"
                className="!no-underline px-3 py-1.5 bg-white text-blue-600 rounded-lg shadow hover:bg-gray-100"
              >
                + Booking
              </Link>

              {!isAuthenticated ? (
                <>
                  <Link
                    to="/login"
                    className="px-3 py-1.5 border border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition !no-underline"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-3 py-1.5 bg-white text-blue-600 rounded-lg hover:bg-gray-100 !no-underline"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-700 text-white font-bold focus:outline-none">
                      {initials}
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-white rounded-md shadow-lg border border-gray-200 z-50" align="end">
                    <DropdownMenuLabel>{userName}</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-slate-600 hover:bg-gray-100 !no-underline"
                      >
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    {userRole == "admin" && (
                      <DropdownMenuItem>
                        <Link
                          to="/admin/users"
                          className="block px-4 py-2 text-slate-600 hover:bg-gray-100 !no-underline"
                        >
                          Admin DashBoard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-slate-600 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden px-4 pb-4 space-y-3">
            <Link
              to="/"
              className="block !no-underline text-white hover:text-gray-100"
            >
              Home
            </Link>
            <Link
              to="/rooms"
              className="block !no-underline text-white hover:text-gray-100"
            >
              Rooms
            </Link>
            <Link
              to="/booking"
              className="block !no-underline text-white hover:text-gray-100"
            >
              Booking
            </Link>

            <div className="flex flex-col space-y-2 pt-2 border-t border-white/30">
              <Link
                to="/booking"
                className="px-3 py-1.5 !no-underline bg-white text-blue-600 rounded-lg shadow hover:bg-gray-100 text-center"
              >
                + Booking
              </Link>

              {!isAuthenticated || !userName ? (
                <>
                  <Link
                    to="/login"
                    className="px-3 py-1.5 border !no-underline border-white text-white rounded-lg hover:bg-white hover:text-blue-600 text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-3 py-1.5 bg-white !no-underline text-blue-600 rounded-lg hover:bg-gray-100 text-center"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <div className="flex flex-col space-y-1">
                  <span className="text-white font-semibold">{userName}</span>
                  <Link
                    to="/profile"
                    className="px-3 py-1.5 !no-underline bg-white text-blue-600 rounded-lg hover:bg-gray-100 text-center"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 text-center"
                  >
                    Logout
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">
                    <li>
                      <span className="dropdown-item-text fw-bold">{userName}</span>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><a className="dropdown-item" href="/profile">Profile</a></li>
                    <li><button className="dropdown-item" onClick={handleLogout}>Logout</button></li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
      <Outlet />
    </header>
  );
};

export default Header;

