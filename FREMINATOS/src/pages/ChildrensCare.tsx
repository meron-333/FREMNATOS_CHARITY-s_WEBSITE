import childrenCareImage from "../assets/images/children-care.jpg";

const ChildrensCare = () => {
  return (
    <section className="childrenscare">
      <div
        className="childrenscare__hero"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0.72)), radial-gradient(circle at 20% 20%, rgba(0, 0, 0, 0.35), transparent 55%), url(${childrenCareImage})`,
        }}
      >
        <p className="childrenscare__badge">Childrens Care Program</p>
        <h2>
          A Home Where Children Live, Learn, Eat, Thrive, and Get Parental
          Support
        </h2>
        <p>
          The main Fremnatos branch raises abandoned and orphaned children in a
          stable home environment, helping them grow from crisis and uncertainty
          into school routines, health, belonging, and long-term care.
        </p>
      </div>

      

      <section className="mainbranch">
        <div className="mainbranch__left">
          <p className="mainbranch__eyebrow">Main Branch Story</p>
          <h2>From Police Referral to School Readiness and Daily Stability</h2>
          <p className="mainbranch__intro">
            At the main branch, children move from emergency admission to
            stable routines, clinic follow-up, and the confidence to begin
            learning and social development.
          </p>

          <div className="mainbranch__timeline">
            <article className="mainbranch__stage">
              <p className="mainbranch__stage-label">Then</p>
              <h3>Police handover and emergency admission</h3>
              <p>
                Some children first arrive through police referral after being
                found abandoned, unsafe, or without reliable adult care. Early
                admission focuses on immediate protection, rest, and safety.
                Children are assessed for urgent health needs and begin to
                adjust to the new environment.
              </p>
            </article>
            <article className="mainbranch__stage">
              <p className="mainbranch__stage-label">Now</p>
              <h3>Home routines, clinic care, and school entry</h3>
              <p>
                At the main branch, children move into a daily rhythm of meals,
                supervised play, clinic follow-up, and early learning, with many
                now reaching school age and beginning formal education.
              </p>
            </article>
          </div>
        </div>

        <div className="mainbranch__right">
          

          <div className="mainbranch__video">
            <iframe
              src="https://www.youtube.com/embed/aqz-KE-bpKQ"
              title="Main Branch Story Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <article className="mainbranch__featured">
            <p className="mainbranch__featured-label">Featured Child Story</p>
            <h3>Fremnatos</h3>
            <p>
              Named after the organization, Fremnatos was admitted by police
              when he was very young and needed immediate protection. Today, he
              is around five years old, thriving in the main branch and
              beginning school with the other children.
            </p>
            <div className="mainbranch__tags">
              <span>Police admitted</span>
              <span>About 5 years old</span>
              <span>Starting school</span>
            </div>
          </article>
        </div>
      </section>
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

      <section className="main_branch_cta">
        <p className="main_branch_cta__eyebrow">Take Action</p>
        <h2>Help Us Protect More Cildrens With Compassionate, Daily Care</h2>
        <p className="main_branch_cta__intro">
          Your contribution supports food, medical follow-up, shelter, and
          companionship for elders who have no reliable support system.
        </p>

        <div className="main_branch_cta__actions">
          <a href="/donate" className="main_branch_cta__button main_branch_cta__button--donate">
            Donate Now
          </a>
          <a href="/projects" className="main_branch_cta__button main_branch_cta__button--impact">
            See Our Impact
          </a>
        </div>

        <p className="main_branch_cta__note">
          <span className="main_branch_cta__note-icon" aria-hidden="true" />
          Donations and volunteer support are tracked through program reports
          and branch-level monthly updates.
        </p>
      </section>
    </section>
  );
};

export default ChildrensCare;
