import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaScissors } from "react-icons/fa6";
import { FaUserEdit } from "react-icons/fa";
import { FaTshirt } from "react-icons/fa";
import { FaFeatherAlt } from "react-icons/fa";
import { FaGem } from "react-icons/fa";

export default function Services() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const services = [
    {
      icon: <FaScissors size={40} />,
      title: "Custom Tailoring",
      desc: "Perfectly fitted dresses designed with precision and passion — tailored exclusively for you.",
    },
    {
      icon: <FaGem size={40} />,
      title: "Bridal & Party Wear",
      desc: "Make your special day unforgettable with our luxurious, handcrafted bridal and party wear.",
    },
    {
      icon: <FaUserEdit size={40} />,
      title: "Alterations & Restyling",
      desc: "Expert alterations to make every outfit feel brand new — refined, restyled, and ready to shine.",
    },
    {
      icon: <FaFeatherAlt size={40} />,
      title: "Embroidery Work",
      desc: "Intricate embroidery and thread detailing that adds timeless elegance to every piece.",
    },
    {
      icon: <FaTshirt size={40} />,
      title: "Ready-to-Wear Collection",
      desc: "Explore our range of pre-stitched kurtis, blouses, and suits, tailored for comfort and class.",
    },
  ];

  return (
    <section
      className="services-section py-5 mt-5"
      style={{
        background: "linear-gradient(180deg, #fff5f7 0%, #fff 100%)",
        minHeight: "100vh",
      }}
    >
      <div className="container text-center" data-aos="fade-down">
        <h2
          className="fw-bold display-5 mb-3"
          style={{
            color: "#e91e63",
            fontFamily: "Playfair Display, serif",
          }}
        >
          ✨ Our Boutique Services ✨
        </h2>
        <p
          className="lead mb-5"
          style={{
            color: "#555",
            maxWidth: "750px",
            margin: "0 auto",
            lineHeight: "1.7",
          }}
        >
          For over 20 years, <b>Bandani Boutique</b> has been dedicated to
          crafting elegant designs that blend <b>modern fashion</b> with{" "}
          <b>traditional artistry</b>. Discover our range of services below.
        </p>
      </div>

      {/* 🧵 Service Cards */}
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2rem",
        }}
      >
        {services.map((s, i) => (
          <div
            key={i}
            data-aos="zoom-in"
            data-aos-delay={i * 100}
            className="p-4 text-center shadow-sm rounded-4 position-relative bg-white"
            style={{
              border: "1px solid #fce4ec",
              transition: "all 0.4s ease",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow =
                "0 10px 25px rgba(233,30,99,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
            }}
          >
            {/* Icon Circle */}
            <div
              className="icon mb-3 mx-auto d-flex align-items-center justify-content-center"
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #ffb6c1, #e91e63)",
                color: "white",
                boxShadow: "0 6px 10px rgba(233,30,99,0.3)",
              }}
            >
              {s.icon}
            </div>

            {/* Content */}
            <h4
              className="fw-bold mb-2"
              style={{
                color: "#c2185b",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              {s.title}
            </h4>
            <p
              className="text-muted mb-0"
              style={{
                fontSize: "0.95rem",
                lineHeight: "1.7",
                padding: "0 10px",
              }}
            >
              {s.desc}
            </p>

            {/* Gradient background hover effect */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,192,203,0.1), rgba(233,30,99,0.1))",
                zIndex: -1,
                transition: "opacity 0.3s ease",
                opacity: 0,
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div
        className="text-center mt-5"
        data-aos="fade-up"
        style={{ paddingBottom: "3rem" }}
      >
        <a
          href="/contact"
          className="btn btn-lg fw-semibold shadow-sm px-5 py-3"
          style={{
            background: "linear-gradient(90deg, #e91e63, #ffb6c1)",
            color: "#fff",
            borderRadius: "50px",
            letterSpacing: "0.8px",
            border: "none",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(90deg, #ffb6c1, #e91e63)";
            e.currentTarget.style.boxShadow = "0 6px 18px rgba(233,30,99,0.4)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(90deg, #e91e63, #ffb6c1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Book Your Stitch Now 💕
        </a>
      </div>
    </section>
  );
}
