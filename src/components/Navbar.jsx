// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import LoginModal from "./LoginModal";
import SignupModal from "./SignupModal";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthPage = location.pathname === "/" || location.pathname === "/login";

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  // 🔥 Smooth scroll function
  const scrollToSection = (id) => {
    const targetId = id.toLowerCase(); // lowercase fix

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 500); // wait for DOM render
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    setMobileMenu(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 shadow-lg backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <img src={logo} className="w-10 h-10" alt="Logo" />
            <h1 className="text-xl font-bold text-blue-600">CYBERFORGE</h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            {isAuthPage ? (
              <>
                <span onClick={() => scrollToSection("hero")} className="cursor-pointer hover:text-blue-600">
                  Home
                </span>
                <span onClick={() => scrollToSection("pricing")} className="cursor-pointer hover:text-blue-600">
                  Pricing
                </span>
                <span onClick={() => scrollToSection("contact")} className="cursor-pointer hover:text-blue-600">
                  Contact
                </span>

                <button
                  onClick={() => setShowLogin(true)}
                  className="px-4 py-2 rounded-md border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                >
                  Login
                </button>

                <button
                  onClick={() => setShowSignup(true)}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <button
                className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                onClick={handleLogout}
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden text-2xl">
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden bg-white shadow-lg">
            {isAuthPage ? (
              <>
                <span onClick={() => scrollToSection("hero")} className="block px-6 py-3 hover:bg-gray-100 cursor-pointer">Home</span>
                <span onClick={() => scrollToSection("pricing")} className="block px-6 py-3 hover:bg-gray-100 cursor-pointer">Pricing</span>
                <span onClick={() => scrollToSection("contact")} className="block px-6 py-3 hover:bg-gray-100 cursor-pointer">Contact</span>

                <button
                  onClick={() => setShowLogin(true)}
                  className="block w-full text-left px-6 py-3 hover:bg-gray-100"
                >
                  Login
                </button>

                <button
                  onClick={() => setShowSignup(true)}
                  className="w-full text-white bg-blue-600 hover:bg-blue-700 px-6 py-3 font-medium"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="block w-full text-left px-6 py-3 text-red-600 hover:bg-gray-100"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </nav>

      {/* Modals */}
      {isAuthPage && (
        <>
          <LoginModal show={showLogin} onClose={() => setShowLogin(false)} />
          <SignupModal show={showSignup} onClose={() => setShowSignup(false)} />
        </>
      )}
    </>
  );
}

export default Navbar;