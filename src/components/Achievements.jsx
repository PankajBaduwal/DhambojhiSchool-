import Image from "next/image";

const achievements = [
  { img: "/images/imgi_115_1740031291_67b6c53b0361e.jpg", title: "Academic Excellence", desc: "Our students consistently achieve outstanding results in NEB examinations with multiple board toppers and district rankings.", stats: "95% Pass Rate" },
  { img: "/images/imgi_141_1740031291_67b6c53b04552.jpg", title: "Cultural Champions", desc: "Winners of multiple inter-school cultural programs, representing the rich heritage of Western Nepal at national level.", stats: "15+ Cultural Awards" },
  { img: "/images/imgi_114_Dhambojhi-Secondary-School-10.jpg", title: "Sports Excellence", desc: "Our athletes bring glory to the school with remarkable performances in regional and national sports competitions.", stats: "20+ Sports Medals" },
];

const Achievements = () => {
  return (
    <section className="achievements">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Pride of Dhambojhi</span>
          <h2 className="section-title">Student Achievements</h2>
          <p className="section-desc">
            Celebrating the remarkable accomplishments of our students across
            academics, sports, and cultural activities.
          </p>
        </div>

        <div className="grid grid-3">
          {achievements.map((item, index) => (
            <div key={index} className="achievement-card">
              <div className="achievement-img">
                <Image src={item.img} alt={item.title} fill style={{ objectFit: "cover" }} />
                <div className="achievement-gradient" />
                <span className="achievement-badge">{item.stats}</span>
              </div>
              <div className="achievement-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="achievement-stats">
          {[
            { num: "500+", label: "Alumni Success Stories" },
            { num: "50+", label: "Awards Won" },
            { num: "10+", label: "District Rankings" },
          ].map((stat, i) => (
            <div key={i} className="achievement-stat">
              <div className="achievement-stat-num">{stat.num}</div>
              <div className="achievement-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
