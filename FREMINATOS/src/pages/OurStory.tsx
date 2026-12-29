
const OurStory = () => {
  return (
     <>
    <section className="about-hero">
      <div className="about-hero__inner">
        <div className="about-hero__chip">Our Story</div>

        <h1>A Human-Centered Journey From Crisis Response to Community Recovery</h1>

        <p className="about-hero__lead">
          Fremnatos grew from one response center into a branch network supporting vulnerable children,
          elders, and people facing severe mental health distress.
        </p>

        <div className="about-hero__stats">
          <article>
            <span>Founded</span>
            <strong>1990</strong>
          </article>
          <article>
            <span>Branches</span>
            <strong>4</strong>
          </article>
          <article>
            <span>Capacity Coverage</span>
            <strong className="accent">71%</strong>
          </article>
          <article>
            <span>Waitlist Applicants</span>
            <strong className="accent">65000</strong>
          </article>
        </div>
      </div>
    </section>
     <section className="main_branch">
        <div className="main_branch__intro">
          <p className="main_branch__eyebrow">Our Branchs</p>
          <h2>Branch Network and Service Pressure</h2>
        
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
            <p className="main_branch__card-label">Mekelle Central</p>
            <p className="main_branch__line">
              <span className="main_branch__icon">o</span>
              Mekelle
            </p>
            <p className="main_branch__line">
              <span className="main_branch__icon">o</span>
             lounched 2004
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
      
          <article className="main_branch__card">
            <p className="main_branch__card-label">Mekelle Central</p>
            <p className="main_branch__line">
              <span className="main_branch__icon">o</span>
              Mekelle
            </p>
            <p className="main_branch__line">
              <span className="main_branch__icon">o</span>
             lounched 2004
            </p>
            <p className="main_branch__line">
              <span className="main_branch__icon">o</span>
              Mon - Fri: 8:00 AM - 6:00 PM
            </p>
          </article>

        </div>
      </section>
     </>
  );
};

export default OurStory;
