import { useState } from "react";
import { Link } from "react-router-dom";
import aboutImage from "../assets/images/ealders.webp";
import aboutUsImage from "../assets/images/aboutus.jpg";
import childrenCareImage from "../assets/images/children-care.jpg";
import eldersImage from "../assets/images/Elders.webp";

type StoryCategory = "Program Update" | "Partnership" | "Impact Story" | "Events";
type StoryFilter = "All" | StoryCategory;

type Story = {
  category: StoryCategory;
  date: string;
  dateTime: string;
  readTime: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

const storyFilters: StoryFilter[] = [
  "All",
  "Program Update",
  "Partnership",
  "Impact Story",
  "Events",
];

const latestStories: Story[] = [
  {
    category: "Impact Story",
    date: "Mar 15, 2026",
    dateTime: "2026-03-15",
    readTime: "4 Min Read",
    title: "Community-Based Child Referrals Increased During Q1",
    description:
      "Branch teams recorded increased emergency referrals for children requiring immediate protection, nutrition, and school reintegration support.",
    image: childrenCareImage,
    imageAlt: "A young child carrying a baby sibling",
  },
  {
    category: "Program Update",
    date: "Mar 10, 2026",
    dateTime: "2026-03-10",
    readTime: "3 Min Read",
    title: "Elder Home Adds Daily Health Follow-Up Schedule",
    description:
      "A revised daily monitoring schedule now improves medication adherence and routine check-ins for high-risk elder residents.",
    image: eldersImage,
    imageAlt: "Elder residents receiving support in a care room",
  },
  {
    category: "Program Update",
    date: "Mar 05, 2026",
    dateTime: "2026-03-05",
    readTime: "5 Min Read",
    title: "Women Recovery Branch Expands Skills Training Intake",
    description:
      "The women branch increased intake for employment-focused training tracks linked to internal placement opportunities.",
    image: aboutUsImage,
    imageAlt: "Fremnatos staff supporting a community member",
  },
  {
    category: "Partnership",
    date: "Feb 27, 2026",
    dateTime: "2026-02-27",
    readTime: "4 Min Read",
    title: "Local Partner Supports Nutrition Pipeline for Main Branch",
    description:
      "A new partner commitment helps stabilize monthly food supply planning for child and elder care residents.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Community volunteers gathered during a support activity",
  },
  {
    category: "Events",
    date: "Feb 20, 2026",
    dateTime: "2026-02-20",
    readTime: "3 Min Read",
    title: "Youth Volunteers Join Weekend Learning Activities",
    description:
      "Volunteer mentors now support weekend reading circles, tutoring sessions, and supervised creative activities.",
    image:
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Two children smiling during a youth learning activity",
  },
  {
    category: "Impact Story",
    date: "Feb 14, 2026",
    dateTime: "2026-02-14",
    readTime: "6 Min Read",
    title: "Recovery Graduates Share Work Transition Stories",
    description:
      "Recent graduates documented their transition from treatment and counseling into paid roles across branch operations.",
    image:
      "https://images.unsplash.com/photo-1518398046578-8cca57782e17?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Children standing together outside",
  },
];

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
    <path
      d="M12 7v5l3 2"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);

const NewsandEvents = () => {
  const [activeFilter, setActiveFilter] = useState<StoryFilter>("All");
  const visibleStories =
    activeFilter === "All"
      ? latestStories
      : latestStories.filter((story) => story.category === activeFilter);

  return (
    <>
      <section className="elderlycare" style={{ backgroundImage: `url(${aboutImage})` }}>
        <div className="elderlycare__overlay" />
        <div className="elderlycare__content">
          <p className="elderlycare__chip">News and Events</p>
          <h1>This Organization is creating new Environment for the users and partners </h1>
          <p className="elderlycare__lead">
           Follow what is happening across Fremnatos branches, from emergency response updates to partnership announcements and upcoming community events.
          </p>
        </div>
      </section>

      <section className="news-featured-update" aria-labelledby="priority-story-title">
        <div className="news-featured-update__inner">
          <p className="news-featured-update__eyebrow">Featured Update</p>
          <h2 id="priority-story-title">This Month&apos;s Priority Story</h2>

          <article className="news-featured-update__card">
            <div className="news-featured-update__image">
              <img
                src={childrenCareImage}
                alt="Children smiling together outside a Fremnatos care space"
                loading="lazy"
              />
              <span className="news-featured-update__tag">Program Update</span>
            </div>

            <div className="news-featured-update__content">
              <time dateTime="2026-03-18">Mar 18, 2026</time>
              <p>
                After months of preparation, the New Building project has entered a public
                fundraising phase to expand safe capacity for children, elders, and mental
                health recovery participants currently on waitlists.
              </p>
              <p>
                The next phase includes site preparation, structural planning, and branch-level
                expansion priorities focused on admissions pressure and treatment continuity.
              </p>
              <Link className="news-featured-update__button" to="/new-building">
                Read Full Update <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="news-latest-stories" aria-labelledby="latest-stories-title">
        <div className="news-latest-stories__inner">
          <p className="news-latest-stories__eyebrow">Latest Stories</p>
          <h2 id="latest-stories-title">Newsroom Feed by Category</h2>

          <div className="news-latest-stories__filters" aria-label="Story categories">
            {storyFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                className={`news-latest-stories__filter${
                  activeFilter === filter ? " news-latest-stories__filter--active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="news-story-grid">
            {visibleStories.map((story) => (
              <article className="news-story-card" key={story.title}>
                <div className="news-story-card__image">
                  <img src={story.image} alt={story.imageAlt} loading="lazy" />
                  <span className="news-story-card__tag">{story.category}</span>
                </div>

                <div className="news-story-card__body">
                  <div className="news-story-card__meta">
                    <span>
                      <CalendarIcon />
                      <time dateTime={story.dateTime}>{story.date}</time>
                    </span>
                    <span>
                      <ClockIcon />
                      {story.readTime}
                    </span>
                  </div>

                  <h3>{story.title}</h3>
                  <p>{story.description}</p>

                  <Link className="news-story-card__link" to="/news-events">
                    Read story <span aria-hidden="true">-&gt;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="home-section home-motto">
        <p className="home-motto__eyebrow">Stay Connected</p>
        <h2 className="home-motto__quote">
         Follow Updates and Support Urgent Program Needs
        </h2>
        <p className="home-motto__text">
          News and events are where we share urgency, progress, and concrete ways to take action.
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

      

     
    </>
  );
};

export default NewsandEvents;
