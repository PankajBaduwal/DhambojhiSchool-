"use client";
import { useState } from "react";
import Image from "next/image";
import './page.css';

export default function ContactPage() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", subject:"", message:"" });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 4000); setForm({ name:"", email:"", phone:"", subject:"", message:"" }); };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg"><Image src="/images/imgi_107_Dhambojhi-Secondary-School-Nepalgunj.jpg" alt="" fill style={{ objectFit: "cover" }} /></div>
        <div className="page-hero-content container">
          <h1>Contact Us</h1>
          <p>We would love to hear from you. Reach out for admissions, inquiries, or a campus visit.</p>
        </div>
      </section>

      <section style={{ padding: "48px 0", background: "var(--clr-white)", position: "relative", zIndex: 10, marginTop: "-48px" }}>
        <div className="container">
          <div className="contact-cards">
            {[
              { icon:"📍", title:"Address", text:"Dhambojhi, Nepalgunj-01, Banke, Nepal" },
              { icon:"📞", title:"Phone", text:"+977-81-520123" },
              { icon:"✉️", title:"Email", text:"info@dhambojhi.edu.np" },
              { icon:"🕐", title:"Office Hours", text:"Sun–Fri: 10:00 AM – 4:00 PM" },
            ].map((c, i) => (
              <div key={i} className="contact-card"><div className="c-icon">{c.icon}</div><h3>{c.title}</h3><p>{c.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="grid-2-lg">
            <div className="form-card">
              <h2>Send Us a Message</h2>
              {submitted && <div className="form-success">✅ Thank you! Your message has been sent successfully. We will contact you soon.</div>}
              <form onSubmit={handleSubmit} className="form-group">
                <div className="form-row">
                  <div className="form-field"><label>Full Name *</label><input type="text" required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Your full name" /></div>
                  <div className="form-field"><label>Email *</label><input type="email" required value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="your@email.com" /></div>
                </div>
                <div className="form-row">
                  <div className="form-field"><label>Phone</label><input type="tel" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="+977-XXXXXXXXXX" /></div>
                  <div className="form-field"><label>Subject *</label>
                    <select required value={form.subject} onChange={e => setForm({...form, subject:e.target.value})}>
                      <option value="">Select subject</option>
                      <option>Admission Inquiry</option><option>General Inquiry</option><option>Campus Visit</option>
                      <option>Scholarship Info</option><option>Complaint / Feedback</option><option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-field"><label>Message *</label><textarea required rows={5} value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Write your message here..." /></div>
                <button type="submit" className="form-submit">Send Message</button>
              </form>
            </div>
            <div>
              <div className="map-wrapper">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.0!2d81.6167!3d28.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDAzJzAwLjAiTiA4McKwMzcnMDAuMCJF!5e0!3m2!1sen!2snp!4v1234567890" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Dhambojhi Secondary School Location" />
              </div>
              <div className="visit-box">
                <h3>Visit Our Campus</h3>
                <p>We welcome campus visits! Schedule a visit during office hours to tour our facilities and meet our faculty.</p>
                <div className="visit-info">
                  <div className="visit-info-item"><span>📍</span><span>Dhambojhi, Nepalgunj-01, Banke, Nepal</span></div>
                  <div className="visit-info-item"><span>📞</span><span>+977-81-520123</span></div>
                  <div className="visit-info-item"><span>✉️</span><span>info@dhambojhi.edu.np</span></div>
                  <div className="visit-info-item"><span>🌐</span><span>www.dhambojhi.edu.np</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
