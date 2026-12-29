import aboutImage from "../assets/images/aboutus.jpg";

const Mentalhealth = () => {
  return (
    <>
      <section className="elderlycare" style={{ backgroundImage: `url(${aboutImage})` }}>
        <div className="elderlycare__overlay" />
        <div className="elderlycare__content">
          <p className="elderlycare__chip">Mentally Health Program</p>
          <h1>Recovery Pathways That Turn Crisis Into Work, Stability, and Dignity</h1>
          <p className="elderlycare__lead">
            We run two dedicated branches, one for men and one for women, to support people
            affected by severe mental illness and drug addiction through treatment, recovery,
            training, and employment.
          </p>
        </div>
      </section>

      <section className="mental-problem">
        <div className="mental-problem__inner">
          <p className="mental-problem__eyebrow">The Problem</p>
          <h2>Mental Illness and Drug Addiction Are Deepening a Human Dignity Crisis in the Region</h2>
          <p className="mental-problem__lead">
            People with mental illness and addiction are among the most marginalized groups in
            Tigray, and many are exposed to mistreatment, stigma, and exclusion instead of receiving
            proper care.
          </p>

          <div className="mental-problem__cards">
            <article>
              <h3>Untreated mental illness</h3>
              <p>
                People with severe mental health conditions are often left without sustained
                treatment and are exposed to unsafe living conditions.
              </p>
            </article>

            <article>
              <h3>Drug-addiction pressure</h3>
              <p>
                Substance dependency is rising in vulnerable communities, with many people needing
                structured detox and long-term recovery support.
              </p>
            </article>

            <article>
              <h3>Stigma and mistreatment</h3>
              <p>
                Mental illness remains highly stigmatized in the region, and many individuals are
                marginalized, isolated, or mistreated instead of receiving care.
              </p>
            </article>
          </div>

          <div className="mental-problem__tracks">
            <article>
              <p className="mental-problem__track-label">Two Sub-Tracks</p>
              <h3>Mental Illness Support</h3>
              <p className="discription">
                Clinical assessments, medication stabilization, individual counseling, and
                family-based reintegration planning.
              </p>
            </article>

            <article>
              <p className="mental-problem__track-label">Two Sub-Tracks</p>
              <h3>Addiction Recovery</h3>
              <p  className="discription">
                Supervised withdrawal support, relapse prevention counseling, peer support groups,
                and recovery coaching.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mental-approach">
        <div className="mental-approach__inner">
          <p className="mental-approach__eyebrow">Our Approach</p>
          <h2>Clinical Treatment, Therapy, Counseling, and Medication Management Delivered as One Plan</h2>

          <div className="mental-approach__grid">
            <article>
              <div className="mental-approach__card-top">
                <span className="mental-approach__icon">C</span>
                <span className="mental-approach__number">01</span>
              </div>
              <h3>Clinical Treatment</h3>
              <p>
                Psychiatric and medical evaluations with personalized treatment plans and ongoing
                health monitoring.
              </p>
            </article>

            <article>
              <div className="mental-approach__card-top">
                <span className="mental-approach__icon">T</span>
                <span className="mental-approach__number">02</span>
              </div>
              <h3>Therapy</h3>
              <p>
                Individual and group therapy sessions focused on trauma recovery, emotional
                regulation, and social functioning.
              </p>
            </article>

            <article>
              <div className="mental-approach__card-top">
                <span className="mental-approach__icon">Co</span>
                <span className="mental-approach__number">03</span>
              </div>
              <h3>Counseling</h3>
              <p>
                Family counseling and case work to strengthen support systems for sustained
                reintegration.
              </p>
            </article>

            <article>
              <div className="mental-approach__card-top">
                <span className="mental-approach__icon">M</span>
                <span className="mental-approach__number">04</span>
              </div>
              <h3>Medication Management</h3>
              <p>
                Safe prescriptions, adherence follow-up, side-effect monitoring, and continuity
                plans after discharge.
              </p>
            </article>
          </div>
        </div>
      </section>
       <section className="main_branch_cta">
        <p className="main_branch_cta__eyebrow">Take Action</p>
        <h2>Help Us Protect More Mentally Disables With Compassionate, Daily Care</h2>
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

export default Mentalhealth;
