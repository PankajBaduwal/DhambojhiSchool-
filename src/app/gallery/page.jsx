"use client";
import { useState } from "react";
import Image from "next/image";
import './page.css';

const categories = [
  { id:"all", label:"All" }, { id:"campus", label:"Campus" }, { id:"events", label:"Events" },
  { id:"cultural", label:"Cultural" }, { id:"sports", label:"Sports" }, { id:"classroom", label:"Classroom" },
];

const photos = [
  { src:"/images/imgi_105_Dhambojhi-Secondary-School.jpg", cat:"campus", label:"School Main Building" },
  { src:"/images/imgi_106_Dhambojhi-Secondary-School-Building-1.jpg", cat:"campus", label:"School from distance" },
  { src:"/images/imgi_107_Dhambojhi-Secondary-School-Nepalgunj.jpg", cat:"campus", label:"Campus Front View" },
  { src:"/images/imgi_110_Dhambojhi-Secondary-School-Old-Buidling.jpg", cat:"campus", label:"Historic Old Building" },
  { src:"/images/imgi_108_1740031291_67b6c53b024d9.jpg", cat:"campus", label:"Aerial Campus View" },
  { src:"/images/imgi_132_Dhambojhi-Secondary-School-6.jpg", cat:"campus", label:"School Campus" },
  { src:"/images/imgi_113_Dhambojhi-Secondary-School-4.jpg", cat:"events", label:"Golden Jubilee Celebration" },
  { src:"/images/imgi_141_1740031291_67b6c53b04552.jpg", cat:"events", label:"School Event" },
  { src:"/images/imgi_115_1740031291_67b6c53b0361e.jpg", cat:"events", label:"Award Ceremony" },
  { src:"/images/imgi_121_maxresdefault.jpg", cat:"events", label:"Farewell Program" },
  { src:"/images/imgi_143_best_teachers_award2075-1-copy_1536197310.jpg", cat:"events", label:"Teacher Award" },
  { src:"/images/imgi_120_Dhambojhi-Secondary-School-9.jpg", cat:"cultural", label:"Saraswati Puja" },
  { src:"/images/imgi_124_Dhambojhi-Secondary-School-5.jpg", cat:"cultural", label:"Traditional Dance" },
  { src:"/images/imgi_114_Dhambojhi-Secondary-School-10.jpg", cat:"cultural", label:"Music Performance" },
  { src:"/images/imgi_112_Dhambojhi-Secondary-School-8.jpg", cat:"sports", label:"Students Activities" },
  { src:"/images/imgi_130_1748407288.jpg", cat:"classroom", label:"Classroom Session" },
  { src:"/images/imgi_160_431eb4fd-8365-46c9-8934-0986be61F75e.jpg", cat:"events", label:"Annual Day" },
  { src:"/images/imgi_154_sun-beam-secondary-school-nepalgunj-students.jpg", cat:"sports", label:"Student Assembly" },
];

export default function GalleryPage() {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState(null);
  const filtered = active === "all" ? photos : photos.filter(p => p.cat === active);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg"><Image src="/images/imgi_113_Dhambojhi-Secondary-School-4.jpg" alt="" fill style={{ objectFit: "cover" }} /></div>
        <div className="page-hero-content container">
          <h1>Photo Gallery</h1>
          <p>Capturing moments and memories from Dhambojhi Secondary School</p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="gallery-filters">
            {categories.map(c => (
              <button key={c.id} onClick={() => setActive(c.id)} className={`filter-btn ${active === c.id ? "active" : ""}`}>{c.label}</button>
            ))}
          </div>
          <div className="gallery-page-grid">
            {filtered.map((photo, i) => (
              <div key={i} onClick={() => setLightbox(photo)} className="gallery-page-item">
                <Image src={photo.src} alt={photo.label} fill style={{ objectFit: "cover" }} />
                <div className="gallery-page-overlay">
                  <div><span className="cat-tag">{photo.cat}</span><p className="photo-label">{photo.label}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>×</button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <Image src={lightbox.src} alt={lightbox.label} width={1200} height={800} style={{ width: "100%", height: "auto", maxHeight: "80vh", objectFit: "contain", borderRadius: 8 }} />
            <p>{lightbox.label}</p>
          </div>
        </div>
      )}

      <section className="section-cta">
        <div className="container max-w-narrow">
          <h3>Want to See More?</h3>
          <p>Follow us on social media for the latest photos and updates.</p>
          <div className="cta-buttons">
            <a href="#" className="social-btn facebook">Facebook</a>
            <a href="#" className="social-btn youtube">YouTube</a>
          </div>
        </div>
      </section>
    </>
  );
}
