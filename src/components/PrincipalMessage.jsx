import Image from "next/image";

const PrincipalMessage = () => {
  return (
    <section className="principal">
      <div className="container">
        <div className="principal-grid">
          <div>
            <div className="principal-img">
              <Image src="/images/imgi_143_best_teachers_award2075-1-copy_1536197310.jpg" alt="School Staff" width={600} height={400} />
            </div>
          </div>
          <div>
            <span className="principal-label">From the Principal&apos;s Desk</span>
            <h2>Principal&apos;s Message</h2>
            <div className="principal-body">
              <blockquote>
                &quot;Dear students, parents, and visitors — Welcome to
                Dhambojhi Secondary School. For over six decades, our school has
                been a pillar of education in the Banke district, nurturing young
                minds to become responsible citizens and future leaders.&quot;
              </blockquote>
              <p className="principal-text">
                &quot;We are committed to providing holistic education that
                combines academic excellence with character development. Our
                dedicated teachers, modern facilities, and diverse programs
                ensure every student reaches their full potential.&quot;
              </p>
            </div>
            <div className="principal-footer">
              <p className="principal-name">School Principal</p>
              <p className="principal-school">Dhambojhi Secondary School, Nepalgunj</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalMessage;
