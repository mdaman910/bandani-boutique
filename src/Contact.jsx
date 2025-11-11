import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnnlqqjv"; // 👈 Replace with your Form ID

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields before submitting.");
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 3500);
      } else {
        alert("Something went wrong. Please try again later.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Please try again later.");
    }
  };

  return (
    <>
      {/* 🩷 Hero Banner */}
      <section
        className="hero-banner text-center d-flex align-items-center justify-content-center"
        style={{
          height: "50vh",
          background: "linear-gradient(135deg, #ffebee, #ffe4ec)",
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/white-paper.png')",
          color: "#c2185b",
        }}
        data-aos="fade-down"
      >
        <div>
          <h1
            className="fw-bold display-4"
            style={{
              fontFamily: "Playfair Display, serif",
              letterSpacing: "1px",
            }}
          >
            Let’s Stitch Together 💕
          </h1>
          <p className="lead text-muted">
            Have a question or a design idea? We're always happy to connect!
          </p>
        </div>
      </section>

      {/* 💌 Contact Section */}
      <section
        className="contact-section py-5"
        style={{
          background: "linear-gradient(180deg, #fff5f7 0%, #fff 100%)",
        }}
      >
        <div className="container py-4">
          <div className="row g-5 align-items-start">
            {/* 🧵 Contact Info */}
            <div
              className="col-lg-5"
              data-aos="fade-right"
              style={{
                background: "#fff",
                borderRadius: "20px",
                boxShadow: "0 5px 25px rgba(233,30,99,0.1)",
                padding: "30px",
              }}
            >
              <h4
                className="fw-bold mb-3"
                style={{ color: "#e91e63", fontFamily: "Poppins, sans-serif" }}
              >
                Contact Information
              </h4>
              <p style={{ color: "#555", lineHeight: "1.7" }}>
                Feel free to reach out via phone, email, or visit our boutique
                in person. Our team is always ready to assist you!
              </p>

              <div className="mt-4">
                <p>
                  <FaPhoneAlt className="me-2 text-danger" />{" "}
                  <b>+91 9614550648</b>
                </p>
                <p>
                  <FaEnvelope className="me-2 text-danger" />{" "}
                  <b>amanansari25801@gmail.com</b>
                </p>
                <p>
                  <FaMapMarkerAlt className="me-2 text-danger" />{" "}
                  <b>Bandani Boutique, Court More, Asansol, West Bengal</b>
                </p>
              </div>

              {/* 🗺️ Map */}
              <div className="mt-4 rounded-4 overflow-hidden shadow-sm">
                <iframe
                  title="Bandani Boutique - Asansol Court More"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.2423121998127!2d86.97296557508457!3d23.687496278708565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f71f0a4b9d7967%3A0x62e2f7df2efc3c7c!2sCourt%20More%2C%20Asansol%2C%20West%20Bengal%20713201!5e0!3m2!1sen!2sin!4v1731276720000!5m2!1sen!2sin"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* ✨ Contact Form */}
            <div className="col-lg-7" data-aos="fade-left">
              <form
                onSubmit={handleSubmit}
                className="bg-white p-5 rounded-4 shadow-sm"
                style={{
                  boxShadow: "0 5px 25px rgba(233,30,99,0.1)",
                }}
              >
                <h4
                  className="fw-bold mb-4"
                  style={{
                    color: "#e91e63",
                    fontFamily: "Poppins, sans-serif",
                  }}
                >
                  Send Us a Message
                </h4>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    style={{
                      borderRadius: "10px",
                      border: "1px solid #f8bbd0",
                    }}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    style={{
                      borderRadius: "10px",
                      border: "1px solid #f8bbd0",
                    }}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    className="form-control"
                    rows="5"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    style={{
                      borderRadius: "10px",
                      border: "1px solid #f8bbd0",
                      resize: "none",
                    }}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-lg w-100 fw-semibold"
                  style={{
                    background: "linear-gradient(90deg, #e91e63, #ffb6c1)",
                    border: "none",
                    color: "#fff",
                    borderRadius: "50px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background =
                      "linear-gradient(90deg, #ffb6c1, #e91e63)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background =
                      "linear-gradient(90deg, #e91e63, #ffb6c1)";
                  }}
                >
                  {submitted ? "✅ Message Sent!" : "Send Message 💌"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
