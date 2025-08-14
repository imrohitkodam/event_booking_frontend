import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "./Navbar.css";
import logo from "../assets/logo3.png";


function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // NEW

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const handleLogout = async() => {

    await axios.get("http://localhost:8000/api/user/logout", {
      withCredentials: true
    });
    setIsLoggedIn(false);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/user/check-auth", {
          withCredentials: true
        });
  
        if (response.data.loggedIn) {
          setIsLoggedIn(true);
        }
      } catch (err) {
        console.error("Error checking login:", err);
      }
    };
  
    checkLogin();
  }, []);
  

  const toggleMenu = () => setMenuOpen(!menuOpen); // NEW

  return (
    <>
      <nav className="navbar">
        <div className="container navbar-container d-flex align-items-center justify-content-between">
          
          {/* Logo */}
          <Link to="/" className="navbar-brand d-flex align-items-center">
            <img src={logo} alt="Logo" className="logo me-2" style={{ height: "60px" }} />
          </Link>


          {/* Navigation Links */}
          <div className={`nav-links ${menuOpen ? "show" : ""}`}>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/events" onClick={() => setMenuOpen(false)}>Events</Link>

            {/* <Link to="/" onClick={() => setMenuOpen(false)}>Gallery</Link> */}
            <Link to="/consent" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          </div>

          {/* User Icon */}
          <div className="user-icon-container" onClick={toggleDropdown}>
            <FaUserCircle className="user-icon" />
            {dropdownOpen && (
              <div className="dropdown">
                {isLoggedIn ? (
                  <>
                    <Link to="/profile">Profile</Link>
                    <button onClick={handleLogout}>Logout</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setShowLoginForm(true)}>Login</button>
                    <button onClick={() => setShowRegisterForm(true)}>Register</button>
                  </>
                )}
              </div>
            )}
          </div>


          {/* Toggler for Mobile */}
          <div className="mobile-menu-icon d-md-none" onClick={toggleMenu}>
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </div>
          
        </div>
      </nav>

      {/* Modals */}
      {showLoginForm && (
        <LoginForm
          onClose={() => setShowLoginForm(false)}
          onSwitch={() => {
            setShowLoginForm(false);
            setShowRegisterForm(true);
          }}
          onLoginSuccess={() => {
            setIsLoggedIn(true);        // ✅ set user as logged in
            setShowLoginForm(false);    // ✅ close login form
          }}
        />
      )}
      {showRegisterForm && (
        <RegisterForm
          onClose={() => setShowRegisterForm(false)}
          onBackToLogin={() => {
            setShowRegisterForm(false);
            setShowLoginForm(true);
          }}
        />
      )}
    </>
  );
}

export default Navbar;
