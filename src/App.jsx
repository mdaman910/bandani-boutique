import React from "react";
import { Routes, Route } from "react-router-dom";
import SiteNavbar from "./SiteNavbar";
import Home from "./Home";
import About from "./About";
import Services from "./Service";
import Gallery from "./Gallery";
import Contact from "./Contact";

function App() {
  return (
    <>
      <SiteNavbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
