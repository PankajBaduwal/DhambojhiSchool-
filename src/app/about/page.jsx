import Image from "next/image";
import Link from "next/link";
import './page.css';

export const metadata = {
  title: "About Us | Dhambojhi Secondary School",
  description: "Learn about Dhambojhi Secondary School's 65+ year history, mission, vision, values, and achievements in Nepalgunj, Banke, Nepal.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg"><Image src="/images/imgi_110_Dhambojhi-Secondary-School-Old-Buidling.jpg" alt="" fill style={{ objectFit: "cover" }} /></div>
        <div className="page-hero-content container">
          <h1>About Our School</h1>
          <p>Over six decades of shaping futures in the heart of Nepalgunj, Banke</p>
          <nav className="breadcrumb"><Link href="/">Home</Link><span>/</span><span className="current">About Us</span></nav>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <div className="grid-2-lg items-center">
            <div>
              <span className="about-label">Our Story</span>
              <h2 className="about-title">School History</h2>
              <div className="about-text">
                <p>Dhambojhi Secondary School was established in <strong>1957 AD (2013 BS)</strong> with a vision to provide quality education to children of Banke district of Western Nepal. What started as a small community school has grown into one of the most respected educational institutions in the region.</p>
                <p>Over the decades, the school has expanded its academic programs, modernized its infrastructure, and continually improved its teaching methodologies. The school shifted from its historic old building to the present modern campus while retaining its core values of academic excellence and community service.</p>
                <p>Today, with over <strong>2800+ students</strong> and a dedicated faculty, Dhambojhi Secondary School stands as a beacon of quality education — offering programs from Nursery through Grade 12 across six specialized streams affiliated with the <strong>National Examination Board (NEB)</strong>.</p>
              </div>
            </div>
            <div className="img-space">
              <div className="about-img-wrapper">
                <Image src="/images/imgi_110_Dhambojhi-Secondary-School-Old-Buidling.jpg" alt="Historic Building" width={600} height={350} />
                <div className="about-img-badge">Historic Campus — est. 1957</div>
              </div>
              <div className="about-img-wrapper">
                <Image src="/images/imgi_105_Dhambojhi-Secondary-School.jpg" alt="Modern Building" width={600} height={280} />
                <div className="about-img-badge">Modern Campus — Today</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container" style={{ maxWidth: 800 }}>
          <h2 className="section-title text-center" style={{ marginBottom: 56 }}>Milestones</h2>
          <div className="timeline-wrapper">
            <div className="timeline-line" />
            {[
              { year: "1957", event: "School founded as a community primary school in Dhambojhi, Banke" },
              { year: "1975", event: "Upgraded to Lower Secondary School with new building construction" },
              { year: "1990", event: "Attained Secondary School status and affiliated with HMG Nepal" },
              { year: "2000", event: "Launched +2 programs: Science and Management streams" },
              { year: "2007", event: "Golden Jubilee celebration — 50 years of educational excellence" },
              { year: "2015", event: "Added Education and Humanities streams; rebuilt campus post-earthquake" },
              { year: "2020", event: "Introduced Computer Engineering and Law streams" },
              { year: "2024", event: "Surpassed 2800+ enrolled students; revamped smart classrooms" },
            ].map((m, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 1 ? "reverse" : ""}`}>
                <div className={`timeline-content ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                  <div className="timeline-card"><span className="timeline-year">{m.year}</span><p className="timeline-event">{m.event}</p></div>
                </div>
                <div className="timeline-dot" />
                <div className="timeline-spacer" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <h2 className="section-title text-center" style={{ marginBottom: 56 }}>Our Foundation</h2>
          <div className="grid-3-md">
            {[
              { icon: "🎯", cls: "blue-green", title: "Our Mission", text: "To provide holistic, quality education that empowers students with knowledge, skills, and values to become responsible citizens and contribute positively to society and nation." },
              { icon: "🔭", cls: "green-teal", title: "Our Vision", text: "To be the leading educational institution in Western Nepal, recognized for academic excellence, innovation, and nurturing future leaders who make a difference globally." },
              { icon: "💎", cls: "teal-cyan", title: "Our Values", text: "Integrity, Excellence, Inclusivity, Innovation, and Respect. We foster a culture where every student feels valued, challenged, and inspired to reach their highest potential." },
            ].map((item, i) => (
              <div key={i} className="mvv-card">
                <div className={`mvv-card-inner ${item.cls}`}>
                  <div className="mvv-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="grid-2-lg items-center">
            <div className="about-img-wrapper" style={{ position: "relative" }}>
              <Image src="/images/imgi_143_best_teachers_award2075-1-copy_1536197310.jpg" alt="Principal" width={600} height={420} style={{ width: "100%", objectFit: "cover", display: "block" }} />
              <div className="img-overlay-bottom"><p>School Principal & Faculty</p><p>Best Teacher Award 2075</p></div>
            </div>
            <div>
              <span className="about-label">Leadership</span>
              <h2 className="about-title">Principal&#39;s Message</h2>
              <div className="quote-box">
                <svg className="quote-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                <p>Welcome to Dhambojhi Secondary School — an institution where every child&#39;s potential is nurtured, every dream is encouraged, and every challenge becomes an opportunity to grow.</p>
                <p>For over 65 years, we have been building not just academic skills but character, resilience, and a love for lifelong learning.</p>
                <p>I invite all students, parents, and community to be active partners in our educational journey — together, we build a brighter Nepal.</p>
                <div className="quote-footer"><p className="name">School Principal</p><p className="sub">Dhambojhi Secondary School, Nepalgunj-1, Banke</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <h2 className="section-title text-center" style={{ color: "#fff", marginBottom: 56 }}>School Achievements</h2>
          <div className="grid-4-md" style={{ marginBottom: 64 }}>
            {[
              { num: "65+", label: "Years of Excellence", icon: "🏛️" },
              { num: "2800+", label: "Active Students", icon: "👨‍🎓" },
              { num: "95%", label: "NEB Pass Rate", icon: "📊" },
              { num: "50+", label: "Awards Won", icon: "🏆" },
            ].map((s, i) => (
              <div key={i} className="stat-card-dark"><div className="stat-icon">{s.icon}</div><div className="stat-num">{s.num}</div><div className="stat-label">{s.label}</div></div>
            ))}
          </div>
          <div className="grid-2-lg">
            {[
              { title: "Academic Excellence", desc: "Consistently among top schools in Banke district for SEE and NEB results with 95%+ pass rates." },
              { title: "Cultural Achievements", desc: "Multiple inter-school cultural competition winners at district, zonal, and national levels." },
              { title: "Sports Recognition", desc: "Champions in regional football, cricket, and athletics competitions over multiple years." },
              { title: "Community Impact", desc: "Over 20,000+ alumni serving as professionals, government officials, and leaders across Nepal and the world." },
            ].map((a, i) => (
              <div key={i} className="achievement-card-dark"><span className="ach-icon">✦</span><div><h4>{a.title}</h4><p>{a.desc}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-cta">
        <div className="container max-w-narrow">
          <h3>Be Part of Our Legacy</h3>
          <p>Join thousands of alumni who have shaped Nepal from the classrooms of Dhambojhi.</p>
          <div className="cta-buttons">
            <Link href="/admission" className="btn btn-primary btn-pill">Apply for Admission</Link>
            <Link href="/contact" className="btn btn-ghost btn-pill">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
