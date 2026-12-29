import { useMemo, useState } from "react";

const CATEGORIES = [
  "All",
  "Children",
  "Mentally Disabled",
  "Elders",
  "New Building",
  "Events",
  "Workshops",
] as const;

type Category = (typeof CATEGORIES)[number];

type GalleryItem = {
  src: string;
  alt: string;
  category: Category;
  title?: string;
};

const galleryItems: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80",
    alt: "Children smiling together outdoors",
    category: "Children",
    title: "Sunlit stories",
  },
  {
    src: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1400&q=80",
    alt: "Kids running on a playground",
    category: "Children",
    title: "Playground laughter",
  },
  {
    src: "https://images.unsplash.com/photo-1472653816316-3ad6f10a6592?auto=format&fit=crop&w=1400&q=80",
    alt: "Child drawing with crayons",
    category: "Children",
    title: "Creativity corner",
  },
  {
    src: "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1400&q=80",
    alt: "Kids painting during an art workshop",
    category: "Workshops",
    title: "Weekend art therapy",
  },
  {
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
    alt: "Hands crafting pottery on a wheel",
    category: "Workshops",
    title: "Clay & calm session",
  },
  {
    src: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
    alt: "Group working on STEM project",
    category: "Workshops",
    title: "STEM tinker lab",
  },
   {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80",
    alt: "Children smiling together outdoors",
    category: "Mentally Disabled",
    title: "Sunlit stories",
  },
  {
    src: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1400&q=80",
    alt: "Kids running on a playground",
    category: "Mentally Disabled",
    title: "Playground laughter",
  },
  {
    src: "https://images.unsplash.com/photo-1472653816316-3ad6f10a6592?auto=format&fit=crop&w=1400&q=80",
    alt: "Child drawing with crayons",
    category: "Mentally Disabled",
    title: "Creativity corner",
  },
  {
    src: "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1400&q=80",
    alt: "Kids painting during an art workshop",
    category: "Workshops",
    title: "Weekend art therapy",
  },
  {
    src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80",
    alt: "Elderly couple smiling together",
    category: "Elders",
    title: "Shared stories, shared smiles",
  },
  {
    src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80",
    alt: "Senior lady enjoying sunlight",
    category: "Elders",
    title: "Sunlit serenity",
  },
 
  {
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80",
    alt: "Construction team reviewing site plans",
    category: "New Building",
    title: "Planning our future space",
  },
  {
    src: "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?auto=format&fit=crop&w=1400&q=80",
    alt: "Fresh paint on interior wall",
    category: "New Building",
    title: "A fresh coat of hope",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    alt: "Children cheering at an outdoor sports day",
    category: "Events",
    title: "Sports day energy",
  },
  {
    src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
    alt: "Community members gathered around a table",
    category: "Events",
    title: "Community lunch",
  },
 
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    alt: "Teacher guiding a child with crafts",
    category: "Children",
    title: "Learning through play",
  },
  {
    src: "https://images.unsplash.com/photo-1476231790875-016a80c274f5?auto=format&fit=crop&w=1400&q=80",
    alt: "Children reading books together",
    category: "Children",
    title: "Reading circle",
  },
  {
    src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1400&q=80",
    alt: "Child smiling while painting in class",
    category: "Children",
    title: "Colorful learning",
  },
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=80",
    alt: "Elderly residents smiling during a celebration",
    category: "Children",
    title: "Family day celebration",
  },
  {
    src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1400&q=80",
    alt: "Child smiling while painting in class",
    category: "Elders",
    title: "Colorful learning",
  },
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=80",
    alt: "Elderly residents smiling during a celebration",
    category: "Events",
    title: "Family day celebration",
  },
  {
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=80",
    alt: "Counselor talking with young adult",
    category: "Mentally Disabled",
    title: "One-on-one support",
  },
  {
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=80",
    alt: "Group doing mindfulness exercises outdoors",
    category: "Mentally Disabled",
    title: "Mindfulness morning",
  },
  {
    src: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&w=1400&q=80",
    alt: "Support worker helping a young adult at a desk",
    category: "Mentally Disabled",
    title: "Daily guided support",
  },
  {
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1400&q=80",
    alt: "Small group sharing in a counseling session",
    category: "Mentally Disabled",
    title: "Care and connection",
  },
  {
    src: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=1400&q=80",
    alt: "Elder man enjoying tea and conversation",
    category: "Elders",
    title: "Tea-time stories",
  },
  {
    src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1400&q=80",
    alt: "Elderly women laughing together indoors",
    category: "Elders",
    title: "Friendship and laughter",
  },
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    alt: "Workers building the frame of a structure",
    category: "New Building",
    title: "Foundation in progress",
  },
  {
    src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80",
    alt: "Engineers checking plans on a construction site",
    category: "New Building",
    title: "Site review day",
  },
  {
    src: "https://images.unsplash.com/photo-1469571486292-fdcf8a4d2116?auto=format&fit=crop&w=1400&q=80",
    alt: "People enjoying a community outdoor event",
    category: "Events",
    title: "Community gathering",
  },
  {
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
    alt: "Crowd cheering at a charity event",
    category: "Events",
    title: "Charity celebration",
  },
  {
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
    alt: "Participants brainstorming in a workshop",
    category: "Workshops",
    title: "Idea workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80",
    alt: "Hands-on training session in a classroom",
    category: "Workshops",
    title: "Skill-building class",
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const visibleItems = useMemo(() => {
    if (activeCategory === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="gallery-section">
      <header className="gallery-header">
        <p className="home-eyebrow">Moments of care</p>
        <h1>Our Gallery</h1>
        <p>
          A glimpse into the daily smiles, growth, and togetherness that happen
          across our children, elders, and community events.
        </p>
      </header>

      <div className="gallery-filter" role="tablist" aria-label="Gallery filters">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`gallery-filter__chip ${
              activeCategory === category ? "is-active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
            role="tab"
            aria-selected={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {visibleItems.map((item) => (
          <figure className="gallery-card" key={item.src}>
            <img src={item.src} alt={item.alt} loading="lazy" />
            <figcaption>
          
              <strong>{item.title}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
