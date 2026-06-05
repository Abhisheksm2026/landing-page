import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";

import HeroSpline from "./components/HeroSpline/HeroSpline";
import Hero from "./sections/Hero/Hero";
import KeyFeatures from "./sections/KeyFeatures/KeyFeatures";
import Benefits from "./sections/Benefits/Benefits";
import HowItWorks from "./sections/HowItWorks/HowItWorks";
import Testimonials from "./sections/Testimonials/Testimonials";

import CibilScore from "./components/CibilScore/CibilScore";
import AboutUs from "./components/AboutUs/AboutUs";
import Contact from "./components/Contact/Contact";

function HomePage() {
  return (
    <>
      <HeroSpline />
      <main>
        <Hero />
        <KeyFeatures />
        <Benefits />
        <HowItWorks />
        <Testimonials />
      </main>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app">
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{
            style: {
              fontSize: "0.9rem",
              padding: "0.8rem 1rem",
            },
          }}
        />

        <Header />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cibil-score" element={<CibilScore />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}