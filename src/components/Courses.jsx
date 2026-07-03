import Link from "next/link";

const streams = [
  { name: "+2 Science", icon: "🔬", desc: "Physics, Chemistry, Biology, Mathematics", subjects: ["Physics", "Chemistry", "Biology", "Mathematics"] },
  { name: "+2 Management", icon: "📊", desc: "Accounting, Economics, Business Studies", subjects: ["Accounting", "Economics", "Business Studies", "Finance"] },
  { name: "+2 Education", icon: "📖", desc: "Major Nepali, English, Mathematics", subjects: ["Nepali", "English", "Mathematics", "Pedagogy"] },
  { name: "+2 Humanities", icon: "🌍", desc: "Political Science, Sociology, History", subjects: ["Political Science", "Sociology", "History", "Geography"] },
  { name: "Computer Engineering", icon: "💻", desc: "Programming, Networking, Digital Systems", subjects: ["Programming", "Networking", "Database", "Web Dev"] },
  { name: "Law", icon: "⚖️", desc: "Legal Studies, Constitutional Law", subjects: ["Constitutional", "Criminal", "Civil", "Legal Writing"] },
];

const Courses = () => {
  return (
    <section className="courses">
      <div className="courses-bg courses-bg-1" />
      <div className="courses-bg courses-bg-2" />

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        <div className="section-header">
          <span className="section-label">Academic Programs</span>
          <h2 className="section-title">Courses We Offer</h2>
          <div className="courses-divider" />
          <p className="section-desc">
            Choose from six diverse streams after Grade 10 and carve your career
            path with expert guidance and modern facilities.
          </p>
        </div>

        <div className="grid grid-3">
          {streams.map((stream, index) => (
            <div key={index} className="course-card">
              <div className="course-icon">{stream.icon}</div>
              <h3>{stream.name}</h3>
              <p className="course-desc">{stream.desc}</p>
              <div>
                <p className="course-subjects-label">Core Subjects</p>
                <div className="course-subjects">
                  {stream.subjects.map((subject, i) => (
                    <span key={i} className="course-subject">{subject}</span>
                  ))}
                </div>
              </div>
              <Link href="/academics" className="course-link">
                Learn More
                <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
