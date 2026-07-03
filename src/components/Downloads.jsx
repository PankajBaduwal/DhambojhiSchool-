const files = [
  { name: "Admission Form 2083/84", type: "PDF", size: "250 KB", icon: "📝" },
  { name: "Academic Calendar", type: "PDF", size: "180 KB", icon: "📅" },
  { name: "Fee Structure", type: "PDF", size: "120 KB", icon: "💰" },
  { name: "School Prospectus", type: "PDF", size: "2.5 MB", icon: "📖" },
];

const Downloads = () => {
  return (
    <section className="downloads">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Resources</span>
          <h2 className="section-title">Downloads</h2>
          <p className="section-desc">
            Access important school documents, forms, and information materials.
          </p>
        </div>

        <div className="grid grid-4">
          {files.map((file, index) => (
            <div key={index} className="download-card">
              <div className="download-head">
                <div className="download-icon">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                </div>
                <div>
                  <h4>{file.name}</h4>
                  <p className="download-meta">{file.type} • {file.size}</p>
                </div>
              </div>
              <div className="download-footer">
                <span>Download</span>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Downloads;
