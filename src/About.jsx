import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import aboutImg from "./assets/papa2.jpg"; // 👈 apna image lagao

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="about-section"
      style={{
        background: "linear-gradient(135deg, #fffafc 0%, #fff0f6 100%)",
        padding: "100px 0",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <div className="row align-items-center g-5">
          {/* 🖼️ Left Side Image Card */}
          <div
            className="col-lg-6 text-center"
            data-aos="fade-right"
            style={{ position: "relative" }}
          >
            <div
              className="position-relative d-inline-block"
              style={{
                borderRadius: "30px",
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(233,30,99,0.15)",
                transform: "translateY(0)",
                transition: "transform 0.5s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "translateY(-10px)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <img
                src={aboutImg}
                alt="Tailoring Studio"
                className="img-fluid"
                style={{
                  borderRadius: "20px",
                  maxWidth: "90%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            {/* Gradient glow behind image */}
            <div
              className="position-absolute top-50 start-50 translate-middle"
              style={{
                width: "320px",
                height: "320px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(255,182,193,0.3), transparent 70%)",
                zIndex: -1,
              }}
            ></div>
          </div>

          {/* 🧵 Right Side Text */}
          <div className="col-lg-6" data-aos="fade-left">
            <div
              style={{
                borderLeft: "5px solid #ff80ab",
                paddingLeft: "20px",
              }}
            >
              <h2
                className="fw-bold mb-3"
                style={{
                  color: "#e91e63",
                  fontSize: "2.6rem",
                  fontFamily: "Playfair Display, serif",
                }}
              >
                The Art of Perfection
              </h2>
              <p
                className="text-muted fs-5 mb-4"
                style={{
                  lineHeight: "1.8",
                  color: "#555",
                }}
              >
                <b>Bandani Boutique</b> brings <b>two decades of expertise</b>{" "}
                in tailoring & design craftsmanship. Every outfit we create
                blends <b>modern elegance</b> with <b>traditional detailing</b>,
                stitched with love and precision.
              </p>

              <p
                className="text-muted fs-5 mb-4"
                style={{
                  lineHeight: "1.8",
                }}
              >
                From{" "}
                <span style={{ color: "#d63384" }}>custom bridal couture</span>{" "}
                to daily wear, our boutique ensures that every client feels
                confident, beautiful, and truly special.
              </p>

              <a
                href="/services"
                className="btn btn-lg fw-semibold"
                style={{
                  color: "#fff",
                  background: "linear-gradient(90deg, #e91e63, #ffb6c1)",
                  border: "none",
                  padding: "10px 26px",
                  borderRadius: "50px",
                  transition: "all 0.3s ease",
                  boxShadow: "0 6px 20px rgba(233,30,99,0.25)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 8px 25px rgba(233,30,99,0.35)";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 6px 20px rgba(233,30,99,0.25)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                Discover More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
