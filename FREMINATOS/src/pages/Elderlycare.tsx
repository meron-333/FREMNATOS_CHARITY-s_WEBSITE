import aboutImage from "../assets/images/aboutus.jpg";

const Elderlycare = () => {
  return (
    <>
      <section className="elderlycare" style={{ backgroundImage: `url(${aboutImage})` }}>
        <div className="elderlycare__overlay" />
        <div className="elderlycare__content">
          <p className="elderlycare__chip">Elderly Care Program</p>
          <h1>Warm, Safe Care for Elders Who Deserve Dignity and Belonging</h1>
          <p className="elderlycare__lead">
            At Fremnatos main branch, elders live in a compassionate shared home with support for
            health, companionship, and daily dignity while also connecting with children in an
            intergenerational care environment.
          </p>
        </div>
      </section>

      <section className="elderly-problem">
        <div className="elderly-problem__inner">
          <p className="elderly-problem__eyebrow">The Problem</p>
          <h2>Abandoned Elders and Weak Family Support Leave Many Older Adults Unprotected</h2>

          <div className="elderly-problem__cards">
            <article>
              <h3>Abandonment and neglect</h3>
              <p>
                Many older adults are left without consistent caregiving due to displacement,
                poverty, or family separation.
              </p>
            </article>
            <article>
              <h3>No stable family support</h3>
              <p>
                Some elders have no adult children nearby, while others depend on families already
                under severe economic pressure.
              </p>
            </article>
            <article>
              <h3>Health needs without follow-up</h3>
              <p>
                Chronic conditions often go untreated when elders lack transport, medication access,
                and daily monitoring.
              </p>
            </article>
          </div>

          <div className="elderly-problem__stats">
            <article>
              <strong>140+</strong>
              <p>Elders identified through outreach as requiring consistent daily support</p>
            </article>
            <article>
              <strong>68%</strong>
              <p>Admissions reporting no dependable family caregiver at intake</p>
            </article>
            <article>
              <strong>3 in 4</strong>
              <p>Residents requiring regular medication and blood pressure monitoring</p>
            </article>
            <article>
              <strong>24/7</strong>
              <p>Residential supervision available in the main branch home</p>
            </article>
          </div>
        </div>
      </section>

     
      <section className="elderly-approach">
        <div className="elderly-approach__inner">
          <p className="elderly-approach__eyebrow">Our Approach</p>
          <h2>Housing, Medical Care, Companionship, and Dignity in One Integrated Model</h2>
          <p className="elderly-approach__lead">
            The elderly program is designed as a whole-person care journey, not isolated services.
            Each resident receives shelter, health follow-up, social connection, and
            respect-centered support.
          </p>

          <div className="elderly-approach__grid">
            <article>
              <div className="elderly-approach__card-top">
                <span className="elderly-approach__icon">H</span>
                <span className="elderly-approach__number">01</span>
              </div>
              <h3>Housing</h3>
              <p>
                Safe shared rooms, accessible wash spaces, meals, and predictable routines in a
                protected residential setting.
              </p>
            </article>

            <article>
              <div className="elderly-approach__card-top">
                <span className="elderly-approach__icon">M</span>
                <span className="elderly-approach__number">02</span>
              </div>
              <h3>Medical Care</h3>
              <p>
                Routine screenings, medication follow-up, clinic referrals, and on-site daily
                health checks.
              </p>
            </article>

            <article>
              <div className="elderly-approach__card-top">
                <span className="elderly-approach__icon">C</span>
                <span className="elderly-approach__number">03</span>
              </div>
              <h3>Companionship</h3>
              <p>
                Peer circles, social activities, and meaningful interaction with children living in
                the same branch.
              </p>
            </article>

            <article>
              <div className="elderly-approach__card-top">
                <span className="elderly-approach__icon">D</span>
                <span className="elderly-approach__number">04</span>
              </div>
              <h3>Dignity</h3>
              <p>
                Respectful care plans, personal identity support, and participation in decisions
                affecting daily life.
              </p>
            </article>
          </div>
        </div>
      </section>
       <section className="main_branch_cta">
        <p className="main_branch_cta__eyebrow">Take Action</p>
        <h2>Help Us Protect More Elders With Compassionate, Daily Care</h2>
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
    </>
  );
};

export default Elderlycare;
