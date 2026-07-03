"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import './page.css';

export default function AdmissionPage() {
  const [activeTab, setActiveTab] = useState("school");
  const tabs = [
    { id: "school", label: "Nursery – Grade 10" },
    { id: "science", label: "+2 Science" },
    { id: "management", label: "+2 Management" },
    { id: "education", label: "+2 Education" },
    { id: "humanities", label: "+2 Humanities" },
    { id: "computer", label: "Computer Eng." },
  ];
  const eligibility = {
    school: "Age 3+ for Nursery. Grade promotion certificate required. Written test for Grade 4+.",
    science: "Minimum GPA 3.0 in Science & Mathematics in SEE. Written entrance exam and interview.",
    management: "Minimum GPA 2.0 in SEE. Written entrance exam in Math, English, and Reasoning.",
    education: "Minimum GPA 2.0 in SEE. Entrance exam in major subject + English.",
    humanities: "Minimum GPA 1.8 in SEE. Basic English and Social Studies entrance test.",
    computer: "Minimum GPA 2.5 with Mathematics in SEE. Technical aptitude test required.",
  };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg"><Image src="/images/imgi_132_Dhambojhi-Secondary-School-6.jpg" alt="" fill style={{ objectFit: "cover" }} /></div>
        <div className="page-hero-content container">
          <div className="admission-badge"><span className="dot" /><span>Admissions Open 2083/84</span></div>
          <h1>Admission Information</h1>
          <p>Your future starts here at Dhambojhi Secondary School</p>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <h2 className="section-title text-center" style={{ marginBottom: 56 }}>Admission Process</h2>
          <div className="grid-5-responsive">
            {[
              { step:"01", icon:"📋", title:"Fill Form", desc:"Collect form from office or download online." },
              { step:"02", icon:"📄", title:"Submit Docs", desc:"Submit required documents with completed form." },
              { step:"03", icon:"✍️", title:"Entrance Exam", desc:"Appear for written entrance examination." },
              { step:"04", icon:"📊", title:"Merit List", desc:"Merit list published within 3 days." },
              { step:"05", icon:"✅", title:"Confirmation", desc:"Pay fees and confirm within 7 days." },
            ].map((s, i) => (
              <div key={i} className="process-step">
                <div className="process-icon">{s.icon}</div>
                <span className="process-number">{s.step}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container" style={{ maxWidth: 960 }}>
          <h2 className="section-title text-center" style={{ marginBottom: 40 }}>Eligibility Criteria</h2>
          <div className="tab-buttons">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}>{tab.label}</button>
            ))}
          </div>
          <div className="tab-content">
            <h3>{tabs.find(t => t.id === activeTab)?.label}</h3>
            <p>{eligibility[activeTab]}</p>
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <div className="grid-2-lg">
            <div>
              <h2 className="about-title">Required Documents</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { icon:"📝", title:"Mark Sheet / Report Card", desc:"Original and photocopy of previous academic mark sheet" },
                  { icon:"🆔", title:"Citizenship / Birth Certificate", desc:"Original with one photocopy" },
                  { icon:"📷", title:"Passport Photos", desc:"4 recent passport-size photos (white background)" },
                  { icon:"📜", title:"Character Certificate", desc:"From previous school (for transfers)" },
                  { icon:"📋", title:"Migration Certificate", desc:"Required for students transferring from other schools" },
                ].map((d, i) => (
                  <div key={i} className="doc-card"><div className="doc-icon">{d.icon}</div><div><h4>{d.title}</h4><p>{d.desc}</p></div></div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="about-title">Important Dates</h2>
              <div className="date-box">
                <h3>📅 Academic Year 2083/84</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { event:"Form Distribution", date:"Falgun 15, 2082" },
                    { event:"Last Date for Submission", date:"Chaitra 30, 2082" },
                    { event:"Entrance Examination", date:"Baisakh 5, 2083" },
                    { event:"Merit List Published", date:"Baisakh 8, 2083" },
                    { event:"Admission Deadline", date:"Baisakh 15, 2083" },
                    { event:"New Session Begins", date:"Baisakh 16, 2083" },
                  ].map((d, i) => (
                    <div key={i} className="date-row"><span className="event-name">{d.event}</span><span className="event-date">{d.date}</span></div>
                  ))}
                </div>
              </div>
              <div className="scholarship-box">
                <h3>Scholarship Available</h3>
                <ul>
                  <li>✦ Merit-Based Scholarships</li>
                  <li>✦ Need-Based Financial Aid</li>
                  <li>✦ Government Quota (Dalit/Janajati)</li>
                  <li>✦ Disability Scholarship</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-cta-dark">
        <div className="container max-w-narrow">
          <h3>Ready to Apply?</h3>
          <p>Visit our school office or contact us for admission details.</p>
          <div className="cta-buttons">
            <Link href="/contact" className="btn btn-primary btn-pill btn-lg">Contact Admissions</Link>
          </div>
        </div>
      </section>
    </>
  );
}
