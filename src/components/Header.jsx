import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/DarkMode";

const Header = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const { isDarkMode, toggleTheme } = useTheme();

  console.log(isDarkMode);

  const pathname = location.pathname;

  return (
    <div>
      <header
        id="navbar"
        className={`header-area sticky top-0 z-50 shadow-md transition duration-200 dark:bg-black dark:text-white`}
      >
        <div className="container mx-auto px-4">
          <div className="col-12 flex justify-between items-center">
            <nav className="main-nav flex justify-between w-full">
              <div className="container mx-auto px-4">
                <div className="relative flex items-center justify-between">
                  {/* Logo */}
                  <Link className="inline-block" to="/">
                    <img
                      className="rounded-full w-36 sm:w-24 md:w-48"
                      src={
                        isDarkMode
                          ? "../images/3.png"
                          : "../images/Logo.png"
                      }
                      alt="Logo"
                    />
                  </Link>

                  {/* Desktop Nav */}
                  <div className="hidden sm:block">
                    <ul className="flex space-x-8 dark:text-white">
                      {[
                        { name: "Home", to: "/" },
                        { name: "About", to: "/about" },
                        { name: "Portfolio", to: "/portfolio" },
                        { name: "Services", to: "/services" },
                      ].map((link) => (
                        <li key={link.to}>
                          <Link
                            to={link.to}
                            className={`hover:text-orange-300 ${
                              pathname === link.to
                                ? "text-orange-600"
                                : ""
                            }`}
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Social icons */}
                  <div className="hidden sm:block">
                    <div className="flex space-x-4">
                      <a
                        href="https://web.facebook.com/corewave1/"
                        target="_blank"
                        className="text-blue-500 hover:text-blue-400"
                      >
                        <i className="fab fa-facebook"></i>
                      </a>
                      <a
                        href="https://www.linkedin.com/company/corewave0"
                        target="_blank"
                        className="text-blue-500 hover:text-blue-400"
                      >
                        <i className="fab fa-linkedin"></i>
                      </a>
                      <a
                        href="https://www.instagram.com/corewave1/"
                        target="_blank"
                        className="text-pink-300 hover:text-red-400"
                      >
                        <i className="fab fa-instagram"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </nav>

            {/* Theme toggle */}
            <div className="flex flex-col justify-center ml-3">
              <button
                type="button"
                onClick={toggleTheme}
                className={`items-center gap-x-2 py-2 px-3 rounded-full text-sm focus:outline-none ${
                  isDarkMode
                    ? "bg-white/40 hover:bg-white/60 text-black"
                    : "bg-black/30 hover:bg-black/60 text-white"
                }`}
              >
                {isDarkMode ? "☀️ Light" : "🌙 Dark"}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      {mobileNavOpen && (
        <div className="fixed top-0 left-0 bottom-0 w-5/6 max-w-md z-50">
          <div
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-gray-600 opacity-20"
          ></div>
          <nav
            className={`relative flex flex-col justify-start py-7 px-10 w-full h-full overflow-y-auto ${
              isDarkMode ? "bg-gray-900 text-white" : "bg-white text-black"
            }`}
          >
            {/* Logo */}
            <div className="flex items-center">
              <Link className="inline-block mr-auto" to="/">
                <img
                  className="h-10"
                  src="casper-assets/logos/casper-logo.svg"
                  alt=""
                />
              </Link>
              <div className="flex justify-start w-full">
                <a href="/login" className="flex justify-center">
                  <img
                    src={
                      isDarkMode
                        ? "../images/3.png"
                        : "../images/Logo.png"
                    }
                    alt="Logo"
                    className="w-32 rounded"
                  />
                </a>
              </div>

              <button onClick={() => setMobileNavOpen(false)}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 18L18 6M6 6L18 18"
                    stroke="#F86E00"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </button>
            </div>

            {/* Links */}
            <div className="py-12">
              <nav className="mt-10">
                {[
                  { name: "FEATURED", to: "/featured" },
                  { name: "SOLUTIONS", to: "/solutions" },
                  { name: "PRODUCTS", to: "/products" },
                  { name: "ARTICLES", to: "/articles" },
                ].map((link) => (
                  <Link
                    key={link.to}
                    className={`flex items-center px-6 py-2 mt-4 uppercase ${
                      isDarkMode
                        ? "text-gray-200 hover:bg-gray-700"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                    to={link.to}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

export default Header;
