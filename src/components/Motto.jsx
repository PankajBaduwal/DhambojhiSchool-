import Image from "next/image";

const Motto = () => {
  return (
    <section className="motto">
      <div className="motto-inner">
        <div className="motto-logo">
          <Image src="/images/imgi_116_1744520574.png" alt="School Logo" width={72} height={72} />
        </div>
        <h2>Our Motto</h2>
        <div className="motto-card">
          <p className="motto-sanskrit">&quot;ज्ञानमेव शक्तिः&quot;</p>
          <p className="motto-english">&quot;Knowledge is Power&quot;</p>
        </div>
        <p className="motto-desc">
          At Dhambojhi Secondary School, we believe that education is the most
          powerful tool to transform lives, uplift communities, and build a
          better future for Nepal. Our commitment to excellence has guided us
          for over six decades.
        </p>
      </div>
    </section>
  );
};

export default Motto;
