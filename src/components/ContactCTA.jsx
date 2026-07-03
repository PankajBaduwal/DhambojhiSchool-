import Image from "next/image";
import Link from "next/link";

const ContactCTA = () => {
  return (
    <section className="contact-cta">
      <div className="contact-cta-bg">
        <Image src="/images/imgi_105_Dhambojhi-Secondary-School.jpg" alt="" fill style={{ objectFit: "cover", opacity: 0.1 }} />
        <div className="contact-cta-bg-overlay" />
      </div>

      <div className="contact-cta-inner">
        <div className="contact-badge">
          <span className="contact-badge-dot" />
          <span>Join Our Community</span>
        </div>

        <h2>Ready to Join the Dhambojhi Family?</h2>

        <p>
          Begin your journey of excellence. Contact us for admission inquiries,
          campus visits, or any information about our programs.
        </p>

        <div className="contact-cta-buttons">
          <Link href="/contact" className="btn btn-primary">
            <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Contact Us
          </Link>
          <Link href="/admission" className="btn btn-outline">
            <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Admission Process
          </Link>
        </div>

        <div className="contact-info-grid">
          {[
            {
              icon: (<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>),
              title: "Visit Us", info: "Nepalgunj, Banke, Nepal",
            },
            {
              icon: (<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>),
              title: "Call Us", info: "+977-81-520123",
            },
            {
              icon: (<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>),
              title: "Office Hours", info: "Sun-Fri: 7:00 AM - 4:00 PM",
            },
          ].map((item, i) => (
            <div key={i} className="contact-info-item">
              <div className="contact-info-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.info}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
