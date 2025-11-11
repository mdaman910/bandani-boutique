import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "./assets/ChatGPT Image Nov 8, 2025, 01_51_25 PM.png";
import "./index.css";

export default function SiteNavbar() {
  const [hovered, setHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isHomePage = location.pathname === "/";

  const getNavbarBackground = () => {
    if (isHomePage) {
      if (scrolled || hovered) {
        return "rgba(30, 30, 40, 0.85)";
      } else {
        return "transparent"; // 💯 Fully transparent on Home top
      }
    } else {
      return "rgba(25, 25, 35, 0.95)";
    }
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top py-2 fade-in-navbar`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 9999,
        background: getNavbarBackground(),
        transition: "all 0.4s ease-in-out",
        backdropFilter: "none",
        WebkitBackdropFilter: "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.1)"
          : "1px solid transparent",
        boxShadow:
          scrolled || !isHomePage ? "0 4px 14px rgba(0,0,0,0.25)" : "none",
      }}
    >
      <div className="container d-flex align-items-center justify-content-between">
        {/* 🌸 Logo + Brand */}
        <NavLink
          to="/"
          className="d-flex align-items-center text-decoration-none"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={logo}
            alt="Bandani Boutique"
            style={{
              height: "55px",
              width: "55px",
              borderRadius: "50%",
              objectFit: "cover",
              marginRight: "10px",
              boxShadow: hovered
                ? "0 0 18px rgba(255, 192, 203, 0.6)"
                : "0 0 6px rgba(255, 192, 203, 0.3)",
              transition: "all 0.4s ease",
              transform: hovered ? "scale(1.08)" : "scale(1)",
            }}
          />
          <span
            className="fw-bold fs-3"
            style={{
              color: "#fff",
              fontFamily: "Playfair Display, serif",
              letterSpacing: "1px",
              textShadow:
                "0 0 10px rgba(255,192,203,0.3), 0 0 20px rgba(255,182,193,0.2)",
            }}
          >
            Bandani <span style={{ color: "#ffb6c1" }}>Boutique</span>
          </span>
        </NavLink>

        {/* 📱 Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className="navbar-toggler-icon"
            style={{ filter: "invert(1)" }}
          ></span>
        </button>

        {/* 🌐 Navigation Links */}
        <div
          className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-center">
            {["Home", "About", "Services", "Gallery", "Contact"].map(
              (item, i) => (
                <li className="nav-item mx-3" key={i}>
                  <NavLink
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className={({ isActive }) =>
                      `nav-link fw-semibold text-uppercase position-relative ${
                        isActive ? "active-link" : ""
                      }`
                    }
                    style={{
                      color: "#f5f5f5",
                      letterSpacing: "0.6px",
                      fontSize: "0.95rem",
                      padding: "6px 0",
                      transition: "all 0.3s ease",
                    }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item}
                    <span className="nav-underline"></span>
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
