import Image from "next/image";
import Link from "next/link";
import './page.css';

export const metadata = {
  title: "Academics | Dhambojhi Secondary School",
  description: "Explore academic programs at Dhambojhi Secondary School – Nursery to Grade 10, +2 Science, Management, Education, Humanities, Computer Engineering, and Law.",
};

const programs = [
  { id:"school", icon:"🏫", color:"bg-blue-cyan", name:"Nursery to Grade 10", tag:"Basic & Secondary Education", desc:"A strong foundational curriculum that builds critical thinking, communication, and core academic skills across all subjects.", subjects:["Nepali","English","Mathematics","Science","Social Studies","Health & Physical Education","Computer Science","Moral Education","Optional Mathematics"], careers:["Foundation for all higher education","SEE preparation","Co-curricular skill development"] },
  { id:"science", icon:"🔬", color:"bg-indigo-blue", name:"+2 Science", tag:"Grade 11 & 12 | NEB", desc:"A rigorous program fostering scientific inquiry and analytical skills, preparing students for medical, engineering, and research careers.", subjects:["Physics","Chemistry","Biology / Mathematics","English","Nepali","Computer Science"], careers:["Medical Doctor / MBBS","Engineering (Civil, IT, Mechanical)","Research & Biotechnology","Pharmacy","Nursing"] },
  { id:"management", icon:"📊", color:"bg-green-teal", name:"+2 Management", tag:"Grade 11 & 12 | NEB", desc:"Develops business acumen, financial literacy, and leadership skills essential for the corporate world and entrepreneurship.", subjects:["Business Studies","Accountancy","Economics","English","Nepali","Finance / Marketing"], careers:["Business Administration (BBA/MBA)","Chartered Accountancy (CA)","Banking & Finance","Entrepreneurship","Hotel Management"] },
  { id:"education", icon:"📖", color:"bg-amber-orange", name:"+2 Education", tag:"Grade 11 & 12 | NEB", desc:"Prepares future educators with pedagogical knowledge, subject expertise, and classroom management skills.", subjects:["Education (Theory & Practice)","Major Nepali / English / Mathematics","Child Psychology","Curriculum & Instruction","English"], careers:["Teaching (BEd / MEd)","Educational Administration","Curriculum Development","Child Counseling","NGO / Education Sector"] },
  { id:"humanities", icon:"🌍", color:"bg-purple-pink", name:"+2 Humanities", tag:"Grade 11 & 12 | NEB", desc:"Explores society, culture, and human behavior through social sciences, preparing students for diverse professions.", subjects:["Political Science","Sociology / Anthropology","History","English","Nepali","Population Studies"], careers:["Civil Service / Government Jobs","Journalism & Media","Social Work","Law (BA LLB)","International Relations / Diplomacy"] },
  { id:"computer", icon:"💻", color:"bg-red-rose", name:"Computer Engineering", tag:"Grade 11 & 12 | NEB / CTEVT", desc:"A technical program combining programming, networking, and digital systems for the modern technology-driven economy.", subjects:["Computer Hardware & Networking","Programming (C, Python, Web)","Database Management","Digital Electronics","English","Mathematics"], careers:["Software Developer","Network Engineer","Web Designer","IT Support","Cybersecurity Analyst"] },
  { id:"law", icon:"⚖️", color:"bg-slate-gray", name:"Law", tag:"Grade 11 & 12 | NEB", desc:"Foundation in legal principles, constitutional law, and justice — the gateway to a distinguished legal career.", subjects:["Constitutional Law","Contract Law","Criminal Law","Legal Methods","English","Nepali","Political Science"], careers:["Advocate / Lawyer","Judge (Judiciary)","Legal Advisor","Government Legal Service","NGO / Human Rights"] },
];

export default function AcademicsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg"><Image src="/images/imgi_130_1748407288.jpg" alt="" fill style={{ objectFit: "cover" }} /></div>
        <div className="page-hero-content container">
          <h1>Academic Programs</h1>
          <p>Comprehensive programs from Nursery to Grade 12 — 6 specialized streams for every aspiration</p>
          <nav className="breadcrumb"><Link href="/">Home</Link><span>/</span><span className="current">Academics</span></nav>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Programs</h2>
            <p className="section-desc">Each program is designed to align academic learning with future career goals, guided by experienced faculty.</p>
          </div>
          <div className="programs-space">
            {programs.map((p, i) => (
              <div key={p.id} className={`program-card ${i % 2 === 1 ? "reverse" : ""}`}>
                <div className={`program-side ${p.color}`}>
                  <div className="bg-blob" />
                  <div className="p-icon">{p.icon}</div>
                  <span className="p-tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
                <div className="program-details">
                  <div className="program-detail-col">
                    <h4><span>📋</span> Subjects</h4>
                    <ul>{p.subjects.map((s, j) => (<li key={j}><span className="dot" />{s}</li>))}</ul>
                  </div>
                  <div className="program-detail-col">
                    <h4><span>🚀</span> Career Paths</h4>
                    <ul>{p.careers.map((c, j) => (<li key={j} className="career-item"><span className="check">✓</span>{c}</li>))}</ul>
                    <Link href="/admission" className="btn btn-primary btn-pill" style={{ marginTop: 24 }}>Apply for this Program →</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="grid-2-lg items-center">
            <div>
              <h2 style={{ color: "#fff", fontSize: 30, marginBottom: 24 }}>Our Teaching Approach</h2>
              <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: 32, lineHeight: 1.7 }}>We combine traditional Nepali educational values with modern pedagogical methods to create a learning environment that is engaging, effective, and inclusive.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { icon:"🎯", title:"Student-Centered Learning", desc:"Every lesson is tailored to meet individual student needs and learning styles." },
                  { icon:"🔄", title:"Practical + Theory Balance", desc:"Hands-on labs, projects, and field visits complement classroom instruction." },
                  { icon:"📱", title:"Tech-Integrated Education", desc:"Smart classrooms and digital tools enhance the learning experience." },
                  { icon:"🏆", title:"Competitive Exam Preparation", desc:"Dedicated coaching for SEE, NEB, IOE, IOM entrance examinations." },
                ].map((a, i) => (
                  <div key={i} className="approach-card"><span className="a-icon">{a.icon}</span><div><h4>{a.title}</h4><p>{a.desc}</p></div></div>
                ))}
              </div>
            </div>
            <div className="about-img-wrapper"><Image src="/images/imgi_130_1748407288.jpg" alt="Classroom" width={600} height={450} style={{ width: "100%", objectFit: "cover", display: "block" }} /></div>
          </div>
        </div>
      </section>

      <section className="section-cta">
        <div className="container max-w-narrow">
          <h3>Ready to Start Your Academic Journey?</h3>
          <p>Admissions are open for 2083/84. Apply today and secure your spot!</p>
          <Link href="/admission" className="btn btn-primary btn-pill btn-lg">Apply for Admission</Link>
        </div>
      </section>
    </>
  );
}
