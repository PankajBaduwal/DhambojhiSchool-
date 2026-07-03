"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  const slides = [
    { img: "/images/imgi_105_Dhambojhi-Secondary-School.jpg", title: "Welcome to Dhambojhi Secondary School", sub: "Shaping Futures Since 1957 — Nepalgunj, Banke, Nepal" },
    { img: "/images/imgi_108_1740031291_67b6c53b024d9.jpg", title: "Excellence in Education", sub: "From Nursery to Grade 12 — Science, Management, Education & More" },
    { img: "/images/imgi_132_Dhambojhi-Secondary-School-6.jpg", title: "Where Dreams Take Flight", sub: "2800+ Students | 6 Streams | Modern Facilities" },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const stats = [
    { num: "1957", label: "Established" },
    { num: "2800+", label: "Students" },
    { num: "6", label: "Streams" },
    { num: "65+", label: "Years Legacy" },
  ];

  return (
    <section className="hero">
      <div style={{ position: "absolute", inset: 0 }}>
        {slides.map((slide, index) => (
          <div key={index} className={`hero-slide ${index === currentSlide ? "active" : ""}`}>
            <Image src={slide.img} alt={slide.title} fill style={{ objectFit: "cover" }} priority={index === 0} />
          </div>
        ))}
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <div className="container" style={{ width: "100%" }}>
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">Admission Open 2083/84</span>
            </div>
            <h1>{slides[currentSlide].title}</h1>
            <p className="hero-sub">{slides[currentSlide].sub}</p>
            <div className="hero-ctas">
              <Link href="/admission" className="btn btn-primary">Apply for Admission</Link>
              <Link href="/about" className="btn btn-outline">Explore School</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-indicators">
        {slides.map((_, index) => (
          <button key={index} onClick={() => setCurrentSlide(index)} className={`hero-dot ${index === currentSlide ? "active" : ""}`} aria-label={`Go to slide ${index + 1}`} />
        ))}
      </div>

      <div className="hero-stats">
        <div className="container">
          <div className="hero-stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="hero-stat">
                <div className="hero-stat-num">{stat.num}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
