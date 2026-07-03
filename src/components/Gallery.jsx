import Image from "next/image";
import Link from "next/link";

const images = [
  { src: "/images/imgi_105_Dhambojhi-Secondary-School.jpg", label: "School Building", featured: true },
  { src: "/images/imgi_113_Dhambojhi-Secondary-School-4.jpg", label: "Golden Jubilee" },
  { src: "/images/imgi_120_Dhambojhi-Secondary-School-9.jpg", label: "Cultural Program" },
  { src: "/images/imgi_124_Dhambojhi-Secondary-School-5.jpg", label: "Traditional Dance" },
  { src: "/images/imgi_121_maxresdefault.jpg", label: "Farewell Program" },
  { src: "/images/imgi_132_Dhambojhi-Secondary-School-6.jpg", label: "Campus View" },
];

const Gallery = () => {
  return (
    <section className="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Campus Life</span>
          <h2 className="section-title">Photo Gallery</h2>
          <p className="section-desc">
            Explore the vibrant life and beautiful moments at Dhambojhi Secondary
            School through our curated collection of memories.
          </p>
        </div>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <div key={index} className={`gallery-item ${image.featured && index === 0 ? "featured" : ""}`}>
              <Image src={image.src} alt={image.label} fill style={{ objectFit: "cover" }} />
              <div className="gallery-overlay">
                <div className="gallery-label">
                  <span>{image.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link href="/gallery" className="btn btn-dark">
            View Full Gallery
            <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
