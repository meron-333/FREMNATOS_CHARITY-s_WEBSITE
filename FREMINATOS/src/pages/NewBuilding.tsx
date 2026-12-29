import aboutImage from "../assets/images/Elders.webp";

const NewBuilding = () => {
  return (
    <section className="elderlycare" style={{ backgroundImage: `url(${aboutImage})` }}>
        <div className="elderlycare__overlay" />
        <div className="elderlycare__content">
          <p className="elderlycare__chip">New building</p>
          <h1>This Organization is creating new Environment for the users and partners </h1>
          <p className="elderlycare__lead">
            we are building something new.
          </p>
        </div>
      </section>
  );
};

export default NewBuilding;
