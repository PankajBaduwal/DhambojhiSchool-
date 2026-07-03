import Image from "next/image";
import Link from "next/link";
import './page.css';

export const metadata = {
  title: "Facilities | Dhambojhi Secondary School",
  description: "Explore world-class facilities at Dhambojhi Secondary School.",
};

const facilities = [
  { icon:"💻", title:"Smart Classrooms", img:"/images/imgi_130_1748407288.jpg", desc:"Our smart classrooms are equipped with digital projectors, interactive whiteboards, and high-speed internet connectivity.", features:["Interactive Smart Boards","Digital Projectors","High-Speed Wi-Fi","Online Learning Resources","Audio-Visual Systems","AC Environment"] },
  { icon:"📚", title:"Library", img:"/images/imgi_105_Dhambojhi-Secondary-School.jpg", desc:"Our well-stocked library houses thousands of books, journals, and reference materials across all subjects.", features:["5000+ Books Collection","Digital Catalog System","Newspapers & Journals","Reference Section","Quiet Reading Area","E-Library Access"] },
  { icon:"🔬", title:"Science Laboratories", img:"/images/imgi_106_Dhambojhi-Secondary-School-Building-1.jpg", desc:"Three fully equipped science labs for Physics, Chemistry, and Biology allow students to conduct hands-on experiments.", features:["Physics Lab with Advanced Equipment","Chemistry Lab with Safety Measures","Biology Lab with Microscopes","Proper Ventilation & Safety Gear","Regular Lab Practicals","Qualified Lab Assistants"] },
  { icon:"🖥️", title:"Computer Lab", img:"/images/imgi_107_Dhambojhi-Secondary-School-Nepalgunj.jpg", desc:"A modern computer lab with 50+ workstations running the latest software.", features:["50+ Computer Workstations","High-Speed Internet","Latest Software & OS","Programming Tools","Networking Equipment","UPS Power Backup"] },
  { icon:"⚽", title:"Sports Ground", img:"/images/imgi_108_1740031291_67b6c53b024d9.jpg", desc:"A spacious sports ground where students engage in football, cricket, volleyball, badminton, and athletics.", features:["Football Ground","Cricket Pitch","Volleyball Court","Badminton Court","Athletics Track","Annual Sports Day"] },
  { icon:"🍽️", title:"Cafeteria", img:"/images/imgi_132_Dhambojhi-Secondary-School-6.jpg", desc:"A hygienic school cafeteria providing healthy and affordable meals for students and staff.", features:["Hygienic Food Preparation","Affordable Meal Plans","Balanced Nutrition Menu","Student Canteen","Safe Drinking Water","Seating for 200+ Students"] },
  { icon:"🚌", title:"Transportation", img:"/images/imgi_120_Dhambojhi-Secondary-School-9.jpg", desc:"Safe school bus services covering major routes in Nepalgunj and neighboring areas.", features:["Multiple Route Coverage","GPS Tracking System","Experienced Drivers","Lady Staff on Board","Timely Pickup & Drop","Affordable Fee"] },
  { icon:"🎓", title:"Scholarship Program", img:"/images/imgi_115_1740031291_67b6c53b0361e.jpg", desc:"Dhambojhi Secondary School offers merit-based and need-based scholarships to deserving students.", features:["Merit-Based Scholarships","Need-Based Financial Aid","Government Scholarship Support","Free Education for Dalits/Janajati","Disability Quota","Scholarship Renewal"] },
  { icon:"🏟️", title:"Auditorium", img:"/images/imgi_121_maxresdefault.jpg", desc:"A modern, fully equipped auditorium seating 500+ guests.", features:["500+ Seating Capacity","Professional Sound System","Stage Lighting","Projector & Screen","Annual Events Venue","Guest Speaker Programs"] },
  { icon:"🌐", title:"Multimedia Learning", img:"/images/imgi_124_Dhambojhi-Secondary-School-5.jpg", desc:"Digital learning tools beyond the classroom — educational videos, online quizzes, virtual labs.", features:["Video-Based Learning","Virtual Labs","Online Assessments","Educational Animations","Digital Textbooks","LMS Integration"] },
  { icon:"🧠", title:"Counseling Center", img:"/images/imgi_113_Dhambojhi-Secondary-School-4.jpg", desc:"Professional counseling services supporting student mental health, career guidance, and conflict resolution.", features:["Academic Counseling","Career Guidance","Mental Health Support","Conflict Mediation","Parent Counseling","Group Sessions"] },
  { icon:"✈️", title:"Educational Tours", img:"/images/imgi_141_1740031291_67b6c53b04552.jpg", desc:"Annual educational tours to historical, scientific, and cultural sites across Nepal.", features:["Annual Historical Tours","Science Excursions","Cultural Site Visits","Trekking Programs","Inter-School Exchange","Study Tours"] },
];

export default function FacilitiesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg"><Image src="/images/imgi_106_Dhambojhi-Secondary-School-Building-1.jpg" alt="" fill style={{ objectFit: "cover" }} /></div>
        <div className="page-hero-content container">
          <h1>Our Facilities</h1>
          <p>World-class infrastructure designed to support every dimension of student growth</p>
          <nav className="breadcrumb"><Link href="/">Home</Link><span>/</span><span className="current">Facilities</span></nav>
        </div>
      </section>

      <section className="facility-overview">
        <div className="container">
          <div className="grid-6-responsive">
            {facilities.slice(0, 6).map((f, i) => (
              <div key={i} className="facility-overview-item"><div className="fo-icon">{f.icon}</div><p>{f.title}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="grid-3-xl">
            {facilities.map((f, i) => (
              <div key={i} className="facility-detail-card">
                <div className="facility-detail-img">
                  <Image src={f.img} alt={f.title} fill style={{ objectFit: "cover" }} />
                  <div className="gradient" />
                  <div className="f-icon-badge">{f.icon}</div>
                </div>
                <div className="facility-detail-body">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <div className="feature-grid">
                    {f.features.map((feat, j) => (<div key={j} className="feature-item"><span className="check">✓</span>{feat}</div>))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-cta-dark">
        <div className="container max-w-narrow">
          <h3>Experience Our Campus</h3>
          <p>Visit us for a campus tour and see our world-class facilities in person!</p>
          <div className="cta-buttons">
            <Link href="/contact" className="btn btn-primary btn-pill btn-lg">Schedule a Visit</Link>
            <Link href="/admission" className="btn btn-outline btn-pill">Apply Now</Link>
          </div>
        </div>
      </section>
    </>
  );
}
