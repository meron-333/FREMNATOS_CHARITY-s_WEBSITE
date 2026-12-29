import { Link } from "react-router-dom";

const Fundrising = () => {
  return (
    <section>
    <section className="about-hero">
      <div className="about-hero__inner">
        <div className="about-hero__chip">Get Involved</div>

        <h1>Fundrise for Us</h1>

        <p className="about-hero__lead">
          Launch a campaign and we will support you with visibility, communication tools, and institutional backing.
        </p>

      </div>
      
     
    </section>
     <section className="home-section home-motto">
        <p className="home-motto__eyebrow">Company Motto</p>
        <h2 className="home-motto__quote">
          “ዝወደቐ ሰብ ምልዓል ናይ ሰናይ ሰብ ሰናይ ድሌት እዩ”
        </h2>
        <p className="home-motto__text">
          Lift a fallen person — this is the good will of a good human being. Join us to turn
          this motto into daily impact.
        </p>
        <div className="home-motto__actions">
          <Link className="home-motto__button home-motto__button--primary" to="/donate">
            Donate Now
          </Link>
          <Link className="home-motto__button home-motto__button--secondary" to="/projects">
            See Our Impact
          </Link>
        </div>
      </section>
      </section>
  );
};

export default Fundrising;
