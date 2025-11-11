import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import heroVideo from "./assets/hero-video.mp4"; // 🎥 place your HD video here

export default function HeroSection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="hero-section position-relative"
      style={{
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          objectFit: "cover",
          zIndex: 1,
          filter: "none", // ✅ no brightness or blur
        }}
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
}
