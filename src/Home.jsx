import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import HeroSection from "./Herosection";
import papaImage from "./assets/papaImage.jpg";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      {/* 🌸 Hero Section */}
      <HeroSection />

      {/* 🌸 About Section */}
      <section
        className="py-5 position-relative"
        style={{
          background: "linear-gradient(180deg, #fff0f5, #ffffff)",
        }}
      >
        <div className="container d-flex flex-column flex-lg-row align-items-center justify-content-between">
          <div data-aos="fade-right" className="mb-4 mb-lg-0 pe-lg-5">
            <h2
              className="fw-bold mb-3 display-6"
              style={{ color: "#d63384", letterSpacing: "1px" }}
            >
              About Bandani Boutique
            </h2>
            <p className="text-muted fs-5 lh-lg">
              <span className="fw-semibold text-dark">Bandani Boutique</span>{" "}
              has been the heart of elegant tailoring for over <b>20 years</b>.
              Known for its fine craftsmanship and attention to detail, our
              boutique blends traditional artistry with modern trends to create
              timeless fashion.
            </p>
            <p className="text-muted fs-6 lh-lg">
              From everyday wear to grand bridal ensembles, each outfit is
              crafted with precision, love, and creativity.
            </p>
            <button
              className="btn mt-3 px-4 py-2 fw-semibold shadow"
              style={{
                background: "linear-gradient(90deg, #ffb6c1, #fce4ec, #ffd1dc)",
                border: "none",
                color: "#4a4a4a",
                transition: "0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 4px 15px rgba(214, 51, 132, 0.3)")
              }
              onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              Learn More
            </button>
          </div>

          <div data-aos="fade-left" className="text-center position-relative">
            <div className="position-relative">
              <img
                src={papaImage}
                alt="Tailoring Studio"
                className="img-fluid rounded-4 shadow-lg border-white"
                style={{
                  maxWidth: "470px",
                  border: "6px solid #fff",
                  transition: "all 0.4s ease-in-out",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
              <div
                className="position-absolute top-100 start-50 translate-middle text-dark fw-bold px-4 py-2 rounded-pill shadow-sm"
                style={{
                  background: "linear-gradient(90deg, #ffe6ea, #ffb6c1)",
                  transform: "translate(-50%, -50%)",
                  fontSize: "0.9rem",
                }}
              >
                20+ Years of Excellence
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🌸 Services Section */}
      <section
        className="py-5"
        style={{
          background: "linear-gradient(180deg, #fff, #fff5f7, #fff)",
        }}
      >
        <div className="container text-center">
          <h2
            data-aos="zoom-in"
            className="fw-bold mb-5 display-6"
            style={{ color: "#d63384" }}
          >
            Our Tailoring Services ✂️
          </h2>
          <div className="row g-4">
            {[
              {
                title: "Designer Suits",
                img: "https://www.k4fashion.com/wp-content/uploads/2020/03/Punjabi-Suit-Neck-Designs-12.jpg",
                desc: "Custom-fitted designer suits with modern embroidery.",
              },
              {
                title: "Bridal Lehengas",
                img: "https://designerblouse.co/blog/wp-content/uploads/2024/11/Wedding-Back-Side-Designer-Blouses.jpg",
                desc: "Tailored lehengas for your special day — made with love.",
              },
              {
                title: "Blouse & Gown Design",
                img: "https://i.pinimg.com/736x/87/d8/4d/87d84d183a70864b96caf53546d0de39.jpg",
                desc: "Modern cuts, designer fits, and premium craftsmanship.",
              },
              {
                title: "Alteration & Fitting",
                img: "https://cdn.shopify.com/s/files/1/0597/5592/1540/files/Techniques_of_Tailoring_1024x1024.jpg?v=1721293802",
                desc: "Perfect alteration for comfort, elegance, and confidence.",
              },
            ].map((service, index) => (
              <div key={index} className="col-md-3" data-aos="fade-up">
                <div
                  className="card border-0 shadow-lg h-100 rounded-4"
                  style={{
                    transition: "transform 0.4s, box-shadow 0.4s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow =
                      "0 10px 20px rgba(214, 51, 132, 0.2)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="overflow-hidden rounded-top-4">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="card-img-top"
                      style={{
                        height: "230px",
                        objectFit: "cover",
                        transition: "transform 0.6s ease",
                      }}
                    />
                  </div>
                  <div className="card-body">
                    <h5 style={{ color: "#d63384" }}>{service.title}</h5>
                    <p className="text-muted small">{service.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🌸 Gallery Section */}
      <section
        className="py-5"
        style={{
          background: "linear-gradient(180deg, #fff, #ffe6ea, #fff)",
        }}
      >
        <div className="container text-center">
          <h2
            data-aos="zoom-in"
            className="fw-bold mb-4 display-6"
            style={{ color: "#d63384" }}
          >
            Our Creations 👗
          </h2>
          <p className="text-muted mb-5">
            Explore soft hues, fine stitches, and modern elegance — all handmade
            with care.
          </p>
          <div className="row g-3">
            {[
              "https://viaanadesignerstudio.com/wp-content/uploads/2024/04/IMG_0155-scaled.jpg",
              "https://cdn.sareeka.com/image/data2024/purple-silk-embroidered-and-thread-work-designer-blouse-for-engagement-278837.jpg",
              "https://i.ytimg.com/vi/TYSS0OqtW6c/maxresdefault.jpg",
              "https://i.ytimg.com/vi/9nh1Wdgi1y4/sddefault.jpg",
              "https://5.imimg.com/data5/SELLER/Default/2020/11/EW/VI/ID/23001002/img-20201113-wa0072-500x500.jpg",
              "https://i.pinimg.com/236x/fc/22/81/fc228179c3c61fd960d00ff21e7c33d4.jpg",
            ].map((img, i) => (
              <div
                className="col-6 col-md-4 col-lg-2"
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div
                  className="overflow-hidden rounded shadow-sm"
                  style={{
                    border: "2px solid #f8cdd4",
                    background: "#fff",
                    transition: "all 0.4s ease",
                  }}
                >
                  <img
                    src={img}
                    alt="design"
                    className="img-fluid"
                    style={{
                      objectFit: "cover",
                      height: "180px",
                      width: "100%",
                      transition: "transform 0.5s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.1)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          {/* 🌸 Redirect to Gallery */}
          <button
            className="btn mt-5 fw-semibold"
            style={{
              background: "linear-gradient(90deg, #ffb6c1, #fce4ec)",
              border: "none",
              color: "#4a4a4a",
              padding: "10px 30px",
              borderRadius: "30px",
              boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 6px 12px rgba(214, 51, 132, 0.3)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.boxShadow = "0 3px 6px rgba(0,0,0,0.1)")
            }
            onClick={() => navigate("/gallery")}
          >
            View All Designs
          </button>
        </div>
      </section>

      {/* 🌸 CTA Section */}
      <section
        className="text-center py-5 position-relative"
        style={{
          background: "linear-gradient(135deg, #ffe6ea, #fff)",
          color: "#4a4a4a",
        }}
      >
        <div data-aos="fade-up">
          <h2 className="fw-bold mb-3 display-6" style={{ color: "#d63384" }}>
            Ready to Stitch Your Perfect Outfit?
          </h2>
          <p className="fs-5 mb-4 text-muted">
            Book an appointment now and let our master tailors craft something
            beautifully yours.
          </p>
          <a
            href="/contact"
            className="btn px-5 py-2 fw-semibold rounded-pill shadow-sm"
            style={{
              background: "linear-gradient(90deg, #ffb6c1, #fce4ec)",
              border: "none",
              color: "#4a4a4a",
              transition: "0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 5px 15px rgba(214, 51, 132, 0.3)")
            }
            onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
          >
            Book Appointment
          </a>
        </div>
      </section>

      {/* 🌸 Footer */}
      <footer className="bg-dark text-light text-center py-5">
        <div className="container">
          <h5 className="fw-bold mb-3" style={{ color: "#ffb6c1" }}>
            Bandani Boutique
          </h5>
          <p className="small text-secondary mb-3">
            123 Fashion Street, Asansol, West Bengal | 📞 +91 98765 43210
          </p>
          <hr className="text-secondary" />
          <p className="small mb-2">
            © {new Date().getFullYear()} Bandani Boutique. All rights reserved.
          </p>
          <p className="small text-secondary mb-0">
            Follow us on{" "}
            <a
              href="https://www.instagram.com/bandani_boutique"
              className="fw-semibold"
              style={{ color: "#ffb6c1" }}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>{" "}
            | Designed with 💗 by <b>Md Aman</b>
          </p>
        </div>
      </footer>
    </>
  );
}
