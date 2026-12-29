import { Link } from "react-router-dom";
import childrenCareImage from "../assets/images/children-care.jpg";

const Membership = () => {
  return (
    <section className="childrenscare">
      <div
        className="childrenscare__hero"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0.72)), radial-gradient(circle at 20% 20%, rgba(0, 0, 0, 0.35), transparent 55%), url(${childrenCareImage})`,
        }}
      >
        <p className="childrenscare__badge">Get Involved</p>
        <h2>
         Become a Partner: Transform Lives with Your Skills
        </h2>
        <p>
         Partnership is not only about giving money.Partners help transform the organization with practical skills, strategic support, and leadership.
        </p>
      </div>

      

  
      <section className="childrenscare-problem">
        <div className="childrenscare-problem__left">
          <p className="childrenscare-problem__eyebrow">The Problem</p>
          <h2>
            Abandoned Children in Tigray Need Immediate, Coordinated Protection
          </h2>
          <p className="childrenscare-problem__intro">
            Many children entering our program have experienced prolonged
            instability, interrupted education, food insecurity, and emotional
            trauma. These statistics summarize the urgency observed across our
            active referral network.
          </p>
          <p className="childrenscare-problem__source">
            Baseline estimates from branch and partner records
          </p>
        </div>

        <div className="childrenscare-problem__stats">
          <article>
            <h3>12,000+</h3>
            <p>Estimated children in Tigray facing severe care vulnerability</p>
          </article>
          <article>
            <h3>1 in 5</h3>
            <p>At-risk children identified without stable adult support</p>
          </article>
          <article>
            <h3>57</h3>
            <p>Children currently on the main branch waitlist for safe residential support</p>
          </article>
          <article>
            <h3>5-7 yrs</h3>
            <p>Many long-stay children are now school age and beginning structured learning</p>
          </article>
        </div>
      </section>
      <section className="war_impact">
        <div className="war_impact__left">
          <p className="war_impact__eyebrow">Tigray War Impact</p>
          <h2>Conflict and Economic Crisis Deepened Child Vulnerability</h2>
          <p className="war_impact__intro">
            The war did not only increase orphaning and family separation. It
            also weakened household income, safety, and access to care, leaving
            more children exposed to street life, exploitation, and long-term
            instability.
          </p>
          <p className="war_impact__chip">
            Main branch waitlist currently includes 57 children
          </p>
        </div>

        <div className="war_impact__right">
          <article className="war_impact__item">
            <span className="war_impact__number">01</span>
            <h3>More children are being orphaned or separated from care</h3>
            <p>
              The Tigray War sharply increased loss, displacement, and family
              disruption, pushing more children into emergency protection
              pathways.
            </p>
          </article>

          <article className="war_impact__item">
            <span className="war_impact__number">02</span>
            <h3>Street vulnerability has widened</h3>
            <p>
              Post-war economic crisis has left more children living on the
              streets or surviving in unstable, unsafe conditions.
            </p>
          </article>

          <article className="war_impact__item">
            <span className="war_impact__number">03</span>
            <h3>Recovery now takes longer</h3>
            <p>
              Families facing financial collapse struggle to stabilize quickly,
              so children need longer periods of structured support before
              reunification is possible.
            </p>
          </article>
        </div>
      </section>
      <section className="main_branch">
        <div className="main_branch__intro">
          <p className="main_branch__eyebrow">Main Branch</p>
          <h2>Where the Children live and learn</h2>
          <p>
            The main branch operates as a home-like care space with residential
            support, meals, routines, school preparation, and an on-site clinic.
          </p>
        </div>

        <article className="main_branch__map">
          <iframe
            src="https://www.google.com/maps?q=Mekelle+General+Hospital,+Mekelle,+Ethiopia&output=embed"
            title="Fremnatos Main Branch Location Map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </article>

        <div className="main_branch__cards">
          <article className="main_branch__card">
            <p className="main_branch__card-label">Contact</p>
            <p className="main_branch__line">
              <span className="main_branch__icon">o</span>
              Kebele 14, Near Ayder Road, Mekelle, Ethiopia
            </p>
            <p className="main_branch__line">
              <span className="main_branch__icon">o</span>
              +251 962 555 999
            </p>
            <p className="main_branch__line">
              <span className="main_branch__icon">o</span>
              Mon - Fri: 8:00 AM - 6:00 PM
            </p>
          </article>

          <article className="main_branch__card main_branch__card--focus">
            <p className="main_branch__card-label">Branch Focus</p>
            <p>
              This is the core residential branch for abandoned and orphaned
              children who need stable daily care, nutrition, health support,
              and school readiness.
            </p>
          </article>

          <article className="main_branch__card">
            <p className="main_branch__card-label">Who Runs It</p>
            <div className="main_branch__manager">
              <div className="main_branch__avatar">SG</div>
              <div>
                <h3>Selamawit Gebreselassie</h3>
                <p className="main_branch__role">Branch Manager</p>
                <p className="main_branch__contact">
                  selamawit.g@fremnatos.org
                  <br />
                  +251 962 773 201
                </p>
              </div>
            </div>
          </article>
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

export default Membership;
