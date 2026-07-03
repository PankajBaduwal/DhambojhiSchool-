const notices = [
  { date: "Mar 20, 2026", title: "Admission Open for Academic Session 2083/84", type: "Admission" },
  { date: "Mar 15, 2026", title: "Annual Examination Schedule Published", type: "Exam" },
  { date: "Mar 10, 2026", title: "Inter-School Science Exhibition — Dhambojhi Wins Gold!", type: "Achievement" },
  { date: "Mar 5, 2026", title: "Parent-Teacher Meeting on 12th Chaitra", type: "Event" },
  { date: "Feb 28, 2026", title: "School Bus Route Updated for Kohalpur Area", type: "General" },
  { date: "Feb 20, 2026", title: "Scholarship Application Deadline Extended", type: "Admission" },
];

const events = [
  { date: "Chaitra 15", title: "Annual Day Celebration", desc: "Student performances, prize distribution, and guest speeches" },
  { date: "Chaitra 20", title: "Science Exhibition", desc: "Showcasing innovative student projects across all grades" },
  { date: "Baisakh 1", title: "New Academic Session", desc: "Welcome of new students and orientation program" },
  { date: "Baisakh 10", title: "Sports Day", desc: "Annual inter-house sports competition" },
];

const NoticeBoard = () => {
  return (
    <section className="noticeboard">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Stay Updated</span>
          <h2 className="section-title">Notice Board &amp; Events</h2>
          <p className="section-desc">Keep track of important announcements and upcoming school events.</p>
        </div>

        <div className="grid grid-2" style={{ gap: "32px" }}>
          <div className="notice-panel">
            <div className="notice-panel-header">
              <div className="notice-panel-icon green">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3>Latest Notices</h3>
            </div>
            <div className="notice-list">
              {notices.map((notice, index) => (
                <div key={index} className="notice-item">
                  <div className="notice-date">
                    <div className="notice-day">{notice.date.split(" ")[1].replace(",", "")}</div>
                    <div className="notice-month">{notice.date.split(" ")[0]}</div>
                  </div>
                  <div className="notice-content">
                    <span className={`notice-type ${notice.type.toLowerCase()}`}>{notice.type}</span>
                    <h4 className="notice-title">{notice.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="notice-panel">
            <div className="notice-panel-header">
              <div className="notice-panel-icon purple">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3>Upcoming Events</h3>
            </div>
            <div className="event-list">
              {events.map((event, index) => (
                <div key={index} className="event-card">
                  <span className="event-date">{event.date}</span>
                  <h4>{event.title}</h4>
                  <p>{event.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticeBoard;
