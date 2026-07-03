import Link from "next/link";

const facilities = [
  { icon: "💻", title: "Smart Classrooms", desc: "Interactive digital learning with projectors and smart boards" },
  { icon: "📚", title: "Library", desc: "Vast collection of books, journals, and digital resources" },
  { icon: "🔬", title: "Science Lab", desc: "Well-equipped labs for Physics, Chemistry, and Biology" },
  { icon: "🖥️", title: "Computer Lab", desc: "Modern computer lab with high-speed internet" },
  { icon: "⚽", title: "Sports Ground", desc: "Spacious ground for football, cricket, and athletics" },
  { icon: "🚌", title: "Transportation", desc: "Safe school bus service covering major routes" },
  { icon: "🎓", title: "Scholarship", desc: "Merit & need-based scholarships for deserving students" },
  { icon: "🏟️", title: "Auditorium", desc: "Multi-purpose hall for events and seminars" },
];

const Facilities = () => {
  return (
    <section className="facilities">
      <div className="container">
        <div className="section-header">
          <span className="section-label">What We Offer</span>
          <h2 className="section-title">Our Facilities</h2>
          <p className="section-desc">
            State-of-the-art facilities to support comprehensive learning and
            holistic development of every student.
          </p>
        </div>

        <div className="grid grid-4">
          {facilities.map((facility, index) => (
            <div key={index} className="facility-card">
              <div className="facility-icon">{facility.icon}</div>
              <h3>{facility.title}</h3>
              <p>{facility.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <Link href="/facilities" className="btn btn-primary">
            Explore All Facilities
            <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Facilities;
