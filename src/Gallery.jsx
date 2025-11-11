import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Boutique Images
import shopImage from "./assets/papa2.jpg";
import images from "./assets/shop.jpg";
import images2 from "./assets/cloth3.jpg";
import image3 from "./assets/machine2.jpg";
import image4 from "./assets/machine5.jpg";
import image5 from "./assets/machine.jpg";
import image6 from "./assets/cloth1.jpg";
import image7 from "./assets/front.jpg";

export default function Gallery() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const galleryImages = [
    {
      id: 1,
      src: shopImage,
      title: "Our Boutique Owner",
      desc: "The heart of Bandani Boutique — a master tailor known for precision and creativity. His years of dedication have built a name trusted by every customer.",
    },
    {
      id: 2,
      src: images,
      title: "Shop Front View",
      desc: "A glimpse of our boutique’s welcoming front — where artistry, passion, and culture meet to create beautifully tailored outfits for every occasion.",
    },
    {
      id: 3,
      src: images2,
      title: "Hand Design Work",
      desc: "Each piece is carefully designed by hand, using traditional embroidery and detailing techniques that make every creation truly one of a kind.",
    },
    {
      id: 4,
      src: image3,
      title: "Stitching in Progress",
      desc: "This is where craftsmanship comes alive — every stitch, fold, and thread woven with patience and perfection by skilled artisans.",
    },
    {
      id: 5,
      src: image4,
      title: "Basic Machine",
      desc: "The foundation of every outfit begins here. Fabrics are measured, marked, and cut with expert precision to achieve perfect tailoring results.",
    },
    {
      id: 6,
      src: image5,
      title: "Interlock Machine",
      desc: "Where every design meets its perfect fit — we ensure your attire not only looks stunning but feels comfortable and tailored just for you.",
    },
    {
      id: 7,
      src: image6,
      title: "Displayed Bridal Dresses",
      desc: "Our exclusive bridal collection features handcrafted elegance — designed to make every bride feel graceful, confident, and beautiful on her big day.",
    },
    {
      id: 8,
      src: image7,
      title: "Boutique Interior",
      desc: "A warm, creative space filled with inspiration and color — where ideas turn into designs, and designs turn into timeless pieces of art.",
    },
  ];

  return (
    <section
      style={{
        background: "#fff",
        minHeight: "100vh",
        paddingTop: "120px",
        paddingBottom: "80px",
      }}
    >
      {/* 🌸 Header */}
      <div className="text-center mb-5" data-aos="fade-down">
        <h2
          className="fw-bold display-5"
          style={{
            color: "#e91e63",
            fontFamily: "Playfair Display, serif",
          }}
        >
          ✨ Our Boutique Gallery ✨
        </h2>
        <p
          className="lead text-muted mx-auto"
          style={{
            maxWidth: "720px",
            fontSize: "1.05rem",
            lineHeight: "1.7",
          }}
        >
          Step into <b style={{ color: "#c2185b" }}>Bandani Boutique</b> — a
          creative world where fabric, design, and craftsmanship come together
          to celebrate elegance and individuality.
        </p>
      </div>

      {/* 🖼️ Gallery Grid */}
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))",
          gap: "2rem",
        }}
      >
        {galleryImages.map((img, i) => (
          <div
            key={img.id}
            data-aos="zoom-in"
            data-aos-delay={i * 80}
            style={{
              overflow: "hidden",
              borderRadius: "18px",
              border: "1px solid rgba(0,0,0,0.08)",
              background: "#fff",
              boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
              transition: "all 0.4s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.15)";
              e.currentTarget.style.border = "1px solid #e91e63";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.08)";
              e.currentTarget.style.border = "1px solid rgba(0,0,0,0.08)";
            }}
          >
            {/* Image */}
            <img
              src={img.src}
              alt={img.title}
              style={{
                width: "100%",
                height: "480px",
                objectFit: "cover",
                borderTopLeftRadius: "18px",
                borderTopRightRadius: "18px",
                transition: "transform 0.6s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.04)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />

            {/* Text Content */}
            <div
              style={{
                padding: "20px",
                textAlign: "center",
                borderTop: "1px solid rgba(0,0,0,0.05)",
              }}
            >
              <h5
                style={{
                  color: "#e91e63",
                  fontWeight: "600",
                  fontFamily: "Poppins, sans-serif",
                  marginBottom: "10px",
                }}
              >
                {img.title}
              </h5>
              <p
                style={{
                  color: "#555",
                  fontSize: "0.95rem",
                  lineHeight: "1.6",
                  margin: 0,
                }}
              >
                {img.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 📞 Contact Button */}
      <div className="text-center mt-5" data-aos="fade-up">
        <a
          href="/contact"
          className="btn btn-lg fw-semibold shadow-sm px-5 py-3"
          style={{
            background: "linear-gradient(90deg, #e91e63, #ff80ab)",
            color: "#fff",
            borderRadius: "50px",
            letterSpacing: "0.8px",
            border: "none",
            fontSize: "1.1rem",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(90deg, #ff80ab, #e91e63)";
            e.currentTarget.style.boxShadow = "0 6px 18px rgba(233,30,99,0.3)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(90deg, #e91e63, #ff80ab)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          📞 Contact For Your Order
        </a>
      </div>
    </section>
  );
}
