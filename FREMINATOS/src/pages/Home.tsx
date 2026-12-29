import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import aboutUsImage from "../assets/images/aboutus.jpg";
import childrenCareImage from "../assets/images/children-care.jpg";

const featuredProjects = [
  {
    title: "Orphans and Abandoned Children",
    description:
      "We provide safe shelter, education support, mentorship, and everyday essentials so children grow with stability and hope.",
    accent: "home-project-card--gold",
    image:
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Mentally Distressed or Disabled Persons",
    description:
      "We focus on dignity, therapy support, adaptive resources, and inclusive community care for people living with distress or disability.",
    accent: "home-project-card--coral",
    image:
      "/images/mentalhealth.webp",
  },
  {
    title: "Elders and Senior Care",
    description:
      "We deliver healthcare access, companionship, nutrition support, and daily living assistance for elders in need.",
    accent: "home-project-card--blue",
    image:
      "/images/elderly-care.jpg",
  },
];

const impactStats = [
  { value: "30+", label: "Years of Service" },
  { value: "200+", label: "Childrens" },
  { value: "150+", label: "Elderly" },
   { value: "200+", label: "Mentally Disabled" },
  { value: "550+", label: "Total Lives Impacted" },
];

const testimonials = [
  {
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=500&q=80",
    quote:
      "Freminatos treats every child with dignity and care. Volunteering here has been the most meaningful work of my life.",
    name: "Tsega Kidane",
    role: "Volunteer",
  },
  {
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    quote:
      "As a partner, I have seen real, measurable impact in the communities they serve. Their team is dedicated and transparent.",
    name: "Dr. Assefa",
    role: "Partner",
  },
  {
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    quote:
      "Supporting this organization feels personal. You can see the difference your contribution makes in people’s daily lives.",
    name: "Meron Embaye",
    role: "Supporter",
  },
];

const newFacilityHighlights = [

  "Current facilities are beyond capacity for the growing number of vulnerable people we support.",
  "A dedicated center improves service quality for children, elderly people, and mentally distressed individuals.",
  "The new site enables sustainable expansion with integrated healthcare, shelter, and rehabilitation spaces.",
];

const facilityStats = [
  { label: "Total project land", value: "43,000 sqm" },
  { label: "Planned buildings", value: "8 blocks" },
  { label: "Residential blocks", value: "3 blocks" },
  { label: "Healthcare & rehab", value: "1 center" },
  { label: "Training & admin", value: "2 blocks" },
  { label: "Dining & multipurpose", value: "2 halls" },
];

const capacityStats = [
  { label: "Children expected", value: "300" },
  { label: "Elders expected", value: "180" },
  { label: "Mentally disabled expected", value: "220" },
  { label: "Total residential capacity", value: "700" },
  { label: "Daily outpatient support", value: "1,000+" },
  { label: "Vocational trainees", value: "250" },
];

const donateHighlights = [
  {
    title: "Give Right Place",
    description:
      "Your support reaches people who need urgent care, shelter, and dignity-restoring services.",
    icon: "heart",
  },
  {
    title: "Make Lasting Impact",
    description:
      "Your donation helps us provide long-term support and sustainable solutions for vulnerable individuals.",
    icon: "target",
  },
  {
    title: "Our Impact",
    description:
      "Since 1990, we have transformed countless lives through our compassionate care and community programs.",
    icon: "gift",
  },
];

const involvementOptions = [
  {
    title: "Volunteering",
    description:
      "Act of an individual or group freely giving time and labor, often for community service.",
    cta: "Join Us",
    link: "/register",
    icon: "hand",
  },
  {
    title: "Visit Us",
    description:
      "Come and see our work in action, meet the people we help, and learn how you can make a difference.",
    cta: "Read More",
    link: "/about",
    icon: "eye",
  },
  {
    title: "Fundraising",
    description:
      "Organizing events, campaigns, or online initiatives to raise money and awareness for our cause.",
    cta: "Fundraise",
    link: "/projects",
    icon: "dollar",
  },
  {
    title: "Donations",
    description:
      "Including money, alms, services, or goods such as clothing, toys, food, or vehicles.",
    cta: "Donate",
    link: "/projects",
    icon: "gift",
  },
];

const partnerLogos = [
  { name: "Unity Health", icon: "stethoscope" },
  { name: "Kind Hands", icon: "heart-hand" },
  { name: "Bright Future", icon: "cap" },
  { name: "Safe Haven", icon: "shield" },
  { name: "Hope Bridge", icon: "handshake" },
  { name: "Green Impact", icon: "leaf" },
  { name: "City Foundation", icon: "city" },
  { name: "Mercy House", icon: "temple" },
  { name: "Wellness Aid", icon: "heart-rate" },
  { name: "Community Care", icon: "cross" },
  { name: "Giving Circle", icon: "gift" },
  { name: "Global Care", icon: "globe" },
];

const newsUpdates = [
  {
    tag: "Program Update",
    date: "Mar 01, 2026",
    title: "New community outreach program launched in Mekelle",
    description:
      "Our new outreach initiative expands essential services to underserved neighborhoods and vulnerable families.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "Partnership",
    date: "Feb 25, 2026",
    title: "Fremnatos receives additional support for elderly care",
    description:
      "New donor commitments will help improve daily care, nutrition, and social support for elderly residents.",
    image:
      "https://images.unsplash.com/photo-1446511437394-36cdff3ae1b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "Impact Story",
    date: "Feb 18, 2026",
    title: "Mental health rehabilitation sessions scale up",
    description:
      "Expanded therapy and reintegration services are now reaching more individuals across multiple communities.",
    image:
      "https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?auto=format&fit=crop&w=900&q=80",
  },
];

const heroSlides = [
  "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1800&q=80",
];

function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const currentTestimonial = testimonials[activeTestimonial];
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero__slides" aria-hidden="true">
          <div
            className="home-hero__track"
            style={{ transform: `translateX(-${activeHeroSlide * 100}%)` }}
          >
            {heroSlides.map((slide) => (
              <span
                key={slide}
                className="home-hero__slide"
                style={{ backgroundImage: `url(${slide})` }}
              />
            ))}
          </div>
        </div>
        <div className="home-hero__content">
         
          <h1>Lifting up a fallen person is the good will of a good person.</h1>
          <p className="home-hero__subtitle">
            Restoring Dignity and Hope in Tigray - One Life at a time
          </p>

          <div className="home-hero__actions">
            <Link className="home-button home-button--primary" to="/donate">
              Donate Now
            </Link>
            <Link className="home-button home-button--secondary" to="/projects">
              See Our Impact
            </Link>
          </div>

          <div className="home-hero__dots" aria-hidden="true">
            {heroSlides.map((_, index) => (
              <span
                key={`dot-${index}`}
                className={`home-hero__dot${
                  index === activeHeroSlide ? " home-hero__dot--active" : ""
                }`}
              />
            ))}
          </div>
        </div>
      </section>


      <section className="home-section">
        <div className="home-about">
          <div className="home-about__image">
            <div className="home-about__badge" aria-label="Since 1990">
              <svg viewBox="0 0 200 200" className="home-about__badge-ring" aria-hidden="true">
                <defs>
                  <path
                    id="about-badge-circle"
                    d="M100,10 a90,90 0 1,1 0,180 a90,90 0 1,1 0,-180"
                  />
                </defs>
                <circle cx="100" cy="100" r="80" fill="white"  />
                <text>
                  <textPath href="#about-badge-circle">
                    • CHILDREN • ELDERLY • MENTALLY DISABLED 
                  </textPath>
                </text>
              </svg>
              <div className="home-about__badge-center">
                <strong>Since</strong>
                <strong>1990</strong>
              </div>
            </div>
            <img
              src={aboutUsImage}
              alt="Fremnatos team supporting a community member"
              loading="lazy"
            />
          </div>

          <div className="home-about__content">
            <div className="home-section__header">
              <p className="home-about__eyebrow">About Us</p>
              <h2 className="home-about__title">
                We restore dignity, hope, and opportunity for people who need it most.
              </h2>
              <p className="home-about__text">
                We are a non-profit organization committed to saving lives and rebuilding
                communities through compassion, dedication, and practical action.
              </p>
            </div>

            <div className="home-about__features">
              <article>
                <span className="home-about__icon" aria-hidden="true" />
                <p>We provide basic services like food, shelter, and medical care.</p>
              </article>
              <article>
                <span className="home-about__icon" aria-hidden="true" />
                <p>We provide psychological support and counseling services.</p>
              </article>
              <article>
                <span className="home-about__icon" aria-hidden="true" />
                <p>We provide educational opportunities and learning resources.</p>
              </article>
              <article>
                <span className="home-about__icon" aria-hidden="true" />
                <p>We are committed to long-term self-sufficiency.</p>
              </article>
            </div>

            <Link className="home-about__button" to="/our-story">
              Learn More <span aria-hidden="true">»</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section__header">
          <p className="home-eyebrow">Who We Serve</p>
          <h2>Three core groups at the heart of our mission.</h2>
        </div>

        <div className="home-project-grid">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className={`home-project-card ${project.accent}`}
            >
              <img src={project.image} alt={project.title} loading="lazy" />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <Link className="home-text-link" to="/projects">
                Learn how we help
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-project-feature home-section--dark home-section--flush">
        <div className="home-section__header">
      
          <p>
            <span className="home-project-feature__badge">New Building Project</span>
          </p>
          <h3 className="home-project-feature__subtitle">
            A Major New Facility for Long-Term Community Impact
          </h3>
          <p>
              We are launching a strategic development project on 43,000 sqm of
              land granted by Mekelle Municipality to build a modern, purpose-built
              care campus.
            </p>
        </div>

        <div className="home-project-feature__grid">
          <div className="home-project-feature__media">
            <img
              src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80"
              alt="Architectural concept for a modern community care campus"
              loading="lazy"
            />

            <div className="home-project-feature__block home-project-feature__block--below">
              <h3>Why New Facility</h3>
              <h4>The new facility design unifies shelter, healthcare, and rehabilitation in a scalable campus built for long-term service delivery.</h4>
              <ul>
                {newFacilityHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="home-project-feature__content">
          

            <div className="home-project-feature__tables">
              <div className="home-project-feature__block">
                <h3>New Facility Stats</h3>
                <table className="home-project-feature__table">
                  <tbody>
                    {facilityStats.map((stat) => (
                      <tr key={stat.label}>
                        <th scope="row">{stat.label}</th>
                        <td>
                          <span className="home-project-feature__number">{stat.value}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="home-project-feature__block">
                <h3>Expected Housing Capacity</h3>
                <table className="home-project-feature__table">
                  <tbody>
                    {capacityStats.map((stat) => (
                      <tr key={stat.label}>
                        <th scope="row">{stat.label}</th>
                        <td>
                          <span className="home-project-feature__number">{stat.value}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          
          </div>
        </div>

        <div className="home-project-feature__block home-project-feature__block--full">
          <h3>Fundraising Progress</h3>
          <div className="home-project-feature__progress-row">
            <div className="home-project-feature__progress">
              <div className="home-project-feature__progress-bar">
                <span style={{ width: "38.6%" }} aria-hidden="true" />
              </div>
              <div className="home-project-feature__progress-meta">
                <span>
                  Raised:{" "}
                  <span className="home-project-feature__number">ETB 96,500,000</span>
                </span>
                <strong>
                  <span className="home-project-feature__number">38.6%</span>
                </strong>
                <span>
                  Goal:{" "}
                  <span className="home-project-feature__number">ETB 250,000,000</span>
                </span>
              </div>
            </div>
            <Link className="home-button home-button--primary" to="/donate">
              Support This Project
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-section--light home-section--flush home-section--top-space">
        <div className="home-about home-about--donate">
          <div className="home-about__image">
            <img
              src={childrenCareImage}
              alt="Volunteers supporting community members"
              loading="lazy"
            />
          </div>

          <div className="home-about__content">
            <div className="home-section__header">
              <p className="home-about__eyebrow">Why Donate Us</p>
              <h2 className="home-about__title">
                We’re So Much Trusted Charity Foundations
              </h2>
            </div>

            <div className="home-donate__list">
              {donateHighlights.map((item) => (
                <article key={item.title} className="home-donate__item">
                  <span className="home-donate__icon" aria-hidden="true">
                    {item.icon === "heart" && (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M4.5 13.5l3.7-3.7c.8-.8 2.1-.8 2.9 0l.9.9 4.1-4.1c.8-.8 2.1-.8 2.9 0l.6.6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7.2 16.8l4.2 4.2c.4.4.9.4 1.3 0l6.8-6.8a4.1 4.1 0 0 0 0-5.8 4.1 4.1 0 0 0-5.8 0l-1.6 1.6-1.6-1.6a4.1 4.1 0 0 0-5.8 5.8l1.5 1.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    {item.icon === "target" && (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle
                          cx="12"
                          cy="12"
                          r="8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M12 6V3m0 18v-3m6-6h3M3 12h3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                    {item.icon === "gift" && (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M3 10h18v10H3z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M12 10v10M3 10h18M7.5 6.5c0-1.4 1.1-2.5 2.5-2.5 1.2 0 2.5 1.1 2.5 3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M16.5 6.5c0-1.4-1.1-2.5-2.5-2.5-1.2 0-2.5 1.1-2.5 3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <div>
                    <h3 className="home-donate__title">{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-involvement">
        <div className="home-involvement__grid">
          {involvementOptions.map((item) => (
            <article key={item.title} className="home-involvement__card">
              <span className="home-involvement__icon" aria-hidden="true">
                {item.icon === "hand" && (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M3 14.5l5-5a2.5 2.5 0 0 1 3.5 0l.8.8 3.9-3.9a2.5 2.5 0 0 1 3.5 0l.8.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.5 17.5l4.2 4.2a1.4 1.4 0 0 0 2 0l7.1-7.1a4 4 0 0 0 0-5.7 4 4 0 0 0-5.7 0l-2 2-2-2a4 4 0 0 0-5.7 5.7l1.1 1.1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                {item.icon === "eye" && (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                )}
                {item.icon === "dollar" && (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3S7.5 5.8 7.5 7.5 9.5 10.5 12 10.5s4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                {item.icon === "gift" && (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M3 10h18v10H3z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 10v10M3 10h18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M7.5 6.5c0-1.4 1.1-2.5 2.5-2.5 1.2 0 2.5 1.1 2.5 3M16.5 6.5c0-1.4-1.1-2.5-2.5-2.5-1.2 0-2.5 1.1-2.5 3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link className="home-involvement__button" to={item.link}>
                {item.cta} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-partners">
        <div className="home-section__header">
          <p className="home-eyebrow">Donors and Partners</p>
          <h2>
            Trusted by our valued <span className="home-partners__accent">partners</span>
            <br />
            and generous <span className="home-partners__accent">donors</span>
          </h2>
        </div>

        <div className="home-partners__marquee">
          <div className="home-partners__track">
            {[...partnerLogos, ...partnerLogos].map((item, index) => (
              <div key={`${item.name}-${index}`} className="home-partners__item">
                <span className="home-partners__icon" aria-hidden="true">
                  {item.icon === "stethoscope" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M6 3v4a4 4 0 0 0 8 0V3M12 11v4a4 4 0 1 0 8 0v-2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="20"
                        cy="13"
                        r="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  )}
                  {item.icon === "heart-hand" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M4 14l4-4a2.5 2.5 0 0 1 3.5 0l.8.8 3.7-3.7a2.5 2.5 0 0 1 3.5 0l.6.6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6.5 17.5l4.2 4.2a1.4 1.4 0 0 0 2 0l7.1-7.1a4 4 0 0 0 0-5.7 4 4 0 0 0-5.7 0l-2 2-2-2a4 4 0 0 0-5.7 5.7l1.1 1.1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {item.icon === "cap" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M2 9l10-5 10 5-10 5-10-5Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6 12v4c0 1.5 2.7 2.7 6 2.7s6-1.2 6-2.7v-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {item.icon === "shield" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M12 3l7 3v6c0 4.4-3 7.9-7 9-4-1.1-7-4.6-7-9V6l7-3Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9 12l2 2 4-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {item.icon === "handshake" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M7 12l3-3a3 3 0 0 1 4.2 0l4.8 4.8M4 10l3-3 4 4M13 7l3-3 4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6 14l2 2M9 16l2 2M12 18l1 1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                  {item.icon === "leaf" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M5 20c7 0 14-7 14-14 0-1-1-2-2-2-7 0-14 7-14 14 0 1 1 2 2 2Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7 18c2-4 6-7 10-9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                  {item.icon === "city" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M4 20V8l6-3 6 3v12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8 20V12h4v8M14 20h6V6l-4-2-2 1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {item.icon === "temple" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M3 9h18L12 4 3 9Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 9v9M9 9v9M15 9v9M19 9v9M3 18h18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                  {item.icon === "heart-rate" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7 12h2l1-2 2 4 1.2-2H17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {item.icon === "cross" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {item.icon === "gift" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M3 10h18v10H3z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 10v10M3 10h18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M7.5 6.5c0-1.4 1.1-2.5 2.5-2.5 1.2 0 2.5 1.1 2.5 3M16.5 6.5c0-1.4-1.1-2.5-2.5-2.5-1.2 0-2.5 1.1-2.5 3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {item.icon === "globe" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M3 12h18M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>
                <span className="home-partners__name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-impact">
        <div className="home-section__header home-section__header--light">
          <p className="home-eyebrow">Our Impact</p>
         
        </div>

        <div className="home-impact__stats">
          {impactStats.map((stat) => (
            <article key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="home-section__header">
          <p className="home-eyebrow">Testimonials</p>
          <h2>What partners, volunteers, and supporters say.</h2>
        </div>

        <div className="home-testimonials">
          <article className="home-testimonial-card">
            <div className="home-testimonial-card__top">
              <img
                src={currentTestimonial.image}
                alt={currentTestimonial.name}
                loading="lazy"
              />
              <div>
                <strong>{currentTestimonial.name}</strong>
                <span>{currentTestimonial.role}</span>
              </div>
            </div>
            <p className="home-testimonial-card__quote">“{currentTestimonial.quote}”</p>
          </article>

          <div className="home-testimonial-controls">
            <button
              type="button"
              className="home-button home-button--secondary"
              onClick={handlePrevTestimonial}
            >
              Prev
            </button>
            <span className="home-testimonial-count">
              {activeTestimonial + 1} / {testimonials.length}
            </span>
            <button
              type="button"
              className="home-button home-button--primary"
              onClick={handleNextTestimonial}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <section className="home-section home-news">
        <div className="home-news__header">
          <div>
            <p className="home-eyebrow">News and Events</p>
            <h2>Stay Updated With Our Latest Stories and Activities</h2>
          </div>
          <Link className="home-news__button" to="/news">
            View All Updates
          </Link>
        </div>

        <div className="home-news__grid">
          {newsUpdates.map((item) => (
            <article key={item.title} className="home-news__card">
              <div className="home-news__image">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="home-news__meta">
                <span className="home-news__tag">{item.tag}</span>
                <span className="home-news__date">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item.date}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link className="home-news__link" to="/news">
                Read full story <span aria-hidden="true">&gt;</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-motto">
        <p className="home-motto__eyebrow">Company Motto</p>
        <h2 className="home-motto__quote">
          “ ዝወደቐ ሰብ ምልዓል ናይ ሰናይ ሰብ ሰናይ ድሌት እዩ ”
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

      

     

     
    </main>
  );
}

export default Home;
