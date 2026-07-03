"use client";
export default function AnnouncementBar() {
  const announcements = [
    "📢 Admission Open for 2083/84 — Nursery to Grade 12 | Apply Now!",
    "🏆 Congratulations to our SEE toppers for outstanding results!",
    "📅 Annual Day Celebration — Coming Soon!",
    "📚 New Computer Engineering Stream Now Available for +2 Students",
    "🎓 NEB Results 2082 — 95% Pass Rate in Science Stream!",
  ];

  return (
    <div className="announcement-bar">
      <div className="announcement-inner">
        <div className="announcement-label">📌 Notice</div>
        <div className="announcement-scroll">
          <div className="animate-marquee announcement-track">
            {[...announcements, ...announcements].map((item, i) => (
              <span key={i} className="announcement-item">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
