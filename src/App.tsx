import { FormEvent, useEffect, useId, useRef, useState } from "react";

type Page = "home" | "projects" | "services" | "water" | "artifact" | "about" | "contact";

const PAINTINGS = "/assets/paintings";
const SLIDESHOW = "/assets/Slideshow";
const ICONS = "/assets/icons";

const heroImages = [
  {
    image: "bird_sls.jpg",
    alt: "Avian study watercolor painting",
  },
  {
    image: "jar.png",
    alt: "Verdant Echoes botanical painting",
  },
  {
    image: "bird2_sls.jpg",
    alt: "Songbird perched watercolor painting",
  },
  {
    image: "jar2.png",
    alt: "Golden Solitude sunset landscape",
  },
  {
    image: "bird3_sls.jpg",
    alt: "Wild bird in nature study",
  },
  {
    image: "bird4_sls.jpg",
    alt: "European robin in sunlight study",
  },
];

export interface ArtItem {
  image: string;
  title: string;
  price: string;
  description?: string;
  medium?: string;
  size?: string;
  orientation?: "portrait" | "landscape" | "square";
  rotateDeg?: number;
}

const birdArt = [
  "bird1.jpeg",
  "bird2.jpeg",
  "bird7.jpeg",
  "bird9.jpeg",
  "bird10.jpeg",
  "bird12.png",
  "bird13.png",
];

const artifactArt = ["acf2b.png", "52cdb.png", "ff8d1.png", "38b5a.png", "190eb.png", "acf2b.png"];

const waterArt: ArtItem[] = [
  {
    image: "bird12.png",
    title: "Emerald Canopy",
    price: "6500",
    description: "Original watercolor on archival cold-pressed paper.",
    medium: "Water Color Art",
    size: "24x36 IN | 61 x 91 CM",
    orientation: "portrait",
  },
  {
    image: "bird1.jpeg",
    title: "Songbird at Dawn",
    price: "5200",
    description: "Delicate watercolor study capturing morning light and fine plumage details.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "jar.png",
    title: "Verdant Echoes",
    price: "5500",
    description: "Layered botanical watercolor capturing vibrant green hues.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "bird2.jpeg",
    title: "Azure Plumage",
    price: "5400",
    description: "Soft layered wash of cool cerulean and slate tones.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "jar2.png",
    title: "Golden Solitude",
    price: "6200",
    description: "Atmospheric landscape rendered with delicate washes.",
    medium: "Water Color Art",
    size: "24x36 IN | 61 x 91 CM",
    orientation: "portrait",
  },
  {
    image: "bird3.jpeg",
    title: "Perched Finch",
    price: "4800",
    description: "Expressive brushstrokes illustrating quiet woodland stillness.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "bird13.png",
    title: "Misty Horizon",
    price: "4800",
    description: "Gentle mist over waters, painted in subtle gradients.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "bird15.png",
    title: "Flight Over Waters",
    price: "6800",
    description: "Panoramic watercolor capturing graceful wings across open water.",
    medium: "Water Color Art",
    size: "24x36 IN | 61 x 91 CM",
    orientation: "landscape",
  },
  {
    image: "bird4.jpeg",
    title: "Golden Warbler",
    price: "5600",
    description: "Warm ochre pigments with crisp branch textures.",
    medium: "Water Color Art",
    size: "24x24 IN | 60 x 60 CM",
    orientation: "square",
  },
  {
    image: "fish.png",
    title: "Midnight Reverie",
    price: "7000",
    description: "Deep nocturnal hues and rich indigo pigments.",
    medium: "Water Color Art",
    size: "24x36 IN | 61 x 91 CM",
    orientation: "portrait",
  },
  {
    image: "bird5.jpeg",
    title: "Canopy Melody",
    price: "6000",
    description: "Rich botanical depth framing an inquisitive avian subject.",
    medium: "Water Color Art",
    size: "24x24 IN | 60 x 60 CM",
    orientation: "square",
  },
  {
    image: "bird6.jpeg",
    title: "Solitary Kingfisher",
    price: "5800",
    description: "Intense cobalt accents against understated earthy washes.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "bird7.jpeg",
    title: "Morning Meadowlark",
    price: "5500",
    description: "Golden hues and lively posture on organic paper grain.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "bird8.jpeg",
    title: "Crimson Finch",
    price: "5200",
    description: "Warm seasonal tones with fluid, confident strokes.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "bird9.jpeg",
    title: "Twilight Robin",
    price: "4900",
    description: "Subtle dusky shadows blending into quiet silence.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "bird10.jpeg",
    title: "Forest Wren",
    price: "5100",
    description: "Fine linework detailing plumage among fresh foliage.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "bird11.jpeg",
    title: "River Sparrow",
    price: "4700",
    description: "Translucent wet-on-wet technique capturing natural softness.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "38b5a.png",
    title: "Wine & Bottle",
    price: "4500",
    description: "Typically made of clear glass to protect the wine.",
    medium: "Water Color Art",
    size: "24x36 IN | 21 x 29.7 CM",
    orientation: "landscape",
    rotateDeg: -90,
  },
];

const artifactArtList: ArtItem[] = [
  {
    image: "acf2b.png",
    title: "Ceramic Study I",
    price: "5200",
    description: "Artifact study exploring balance and minimal geometry.",
    medium: "Artifact Art",
    size: "18x24 IN | 45 x 60 CM",
    orientation: "portrait",
  },
  {
    image: "52cdb.png",
    title: "Paired Bamboo",
    price: "4500",
    description: "Natural ink and watercolor exploration of form.",
    medium: "Artifact Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "ff8d1.png",
    title: "Black Pendant",
    price: "4800",
    description: "Minimalist composition highlighting contrast and negative space.",
    medium: "Artifact Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "38b5a.png",
    title: "Glass Vessel",
    price: "4500",
    description: "Transparent tones with clean structural lines.",
    medium: "Artifact Art",
    size: "24x36 IN | 61 x 91 CM",
    orientation: "landscape",
    rotateDeg: -90,
  },
  {
    image: "190eb.png",
    title: "Crescent Form",
    price: "5600",
    description: "Architectural curves and harmonious organic palette.",
    medium: "Artifact Art",
    size: "21x29.7 CM | A4",
    orientation: "landscape",
    rotateDeg: -90,
  },
  {
    image: "acf2b.png",
    title: "Ceramic Study II",
    price: "5200",
    description: "Complementary exploration of stoneware silhouette.",
    medium: "Artifact Art",
    size: "18x24 IN | 45 x 60 CM",
    orientation: "portrait",
  },
];

const collections = [
  {
    name: "Water Color",
    image: "bird12.png",
    target: "water" as Page,
  },
  { name: "Artifact Art", image: "acf2b.png", target: "artifact" as Page },
  { name: "Glass Paint", image: "38b5a.png", target: "water" as Page },
  { name: "Botanical", image: "jar.png", target: "water" as Page },
  { name: "Minimalist", image: "ff8d1.png", target: "artifact" as Page },
  {
    name: "Nature Studies",
    image: "jar2.png",
    target: "water" as Page,
  },
  { name: "Ceramics", image: "52cdb.png", target: "artifact" as Page },
  {
    name: "Avian Studies",
    image: "bird1.jpeg",
    target: "water" as Page,
  },
  {
    name: "Night Series",
    image: "fish.png",
    target: "water" as Page,
  },
];

function usePage() {
  const getPage = (): Page => {
    const value = window.location.hash.slice(1) as Page;
    return ["home", "projects", "services", "water", "artifact", "about", "contact"].includes(value)
      ? value
      : "home";
  };
  const [page, setPage] = useState<Page>(getPage);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const isNavigatingRef = useRef(false);

  // Initial load transition matching CodePen startTransition()
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHidden(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  // Handle browser back/forward buttons
  useEffect(() => {
    const onHashChange = () => {
      const newPage = getPage();
      if (!isNavigatingRef.current && newPage !== page) {
        navigate(newPage);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [page]);

  const navigate = (next: Page) => {
    if (isNavigatingRef.current) return;
    if (next === page && window.location.hash.slice(1) === next) return;

    isNavigatingRef.current = true;
    setIsTransitioning(true);
    setIsHidden(false); // curtain slides in (100% -> 0%)

    setTimeout(() => {
      setPage(next);
      window.location.hash = next;
      window.scrollTo(0, 0);

      setTimeout(() => {
        setIsHidden(true); // curtain slides out (0% -> 100%)

        setTimeout(() => {
          setIsTransitioning(false);
          isNavigatingRef.current = false;
        }, 750);
      }, 50);
    }, 750);
  };

  return { page, navigate, isTransitioning, isHidden };
}

function Header({
  navigate,
  overlay = false,
}: {
  navigate: (page: Page) => void;
  overlay?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (target: Page) => {
    navigate(target);
    setMenuOpen(false);
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-header ${overlay ? "site-header--overlay" : ""} ${
          menuOpen ? "site-header--menu-open" : ""
        }`}
      >
        <button
          className="wordmark"
          onClick={() => handleNav("home")}
          aria-label="Sahaspaints home"
        >
          <b>SAHAS</b>
          <i>PAINTS</i>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => handleNav("home")}>Home</button>
          <button onClick={() => handleNav("about")}>About</button>
          <button onClick={() => handleNav("projects")}>Projects</button>
          <button onClick={() => handleNav("services")}>Services</button>
        </nav>
        <button className="contact-pill desktop-contact" onClick={() => handleNav("contact")}>
          Contact
        </button>

        {/* Mobile Hamburger / Close Button */}
        <button
          className={`hamburger-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Mobile Dropdown Menu matching hamburger_options.png */}
        {menuOpen && (
          <div className="mobile-menu-dropdown" role="dialog" aria-label="Navigation menu">
            <button onClick={() => handleNav("home")}>Home</button>
            <button onClick={() => handleNav("about")}>About</button>
            <button onClick={() => handleNav("projects")}>Projects</button>
            <button onClick={() => handleNav("services")}>Services</button>
            <button className="mobile-contact-pill" onClick={() => handleNav("contact")}>
              Contact
            </button>
          </div>
        )}
      </header>

      {/* Dimmed backdrop overlay covering rest of screen */}
      {menuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

function Footer({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <footer>
      <div className="footer-links">
        <button onClick={() => navigate("about")}>About me</button>
        <button onClick={() => navigate("services")}>Services</button>
        <button onClick={() => navigate("contact")}>Commission Work</button>
        <button onClick={() => navigate("projects")}>Collections</button>
        <button onClick={() => navigate("contact")}>Contact</button>
        <div className="socials">
          <a href="mailto:hello@sahaspaints.com" aria-label="Email">
            <img src={`${ICONS}/ad031.svg`} alt="Email" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <img src={`${ICONS}/85a2e.svg`} alt="Instagram" />
          </a>
        </div>
      </div>
      <div className="footer-mark">
        <b>SAHAS</b>
        <i>PAINTS</i>
      </div>
    </footer>
  );
}

function HeroSlider({ images }: { images: { image: string; alt: string }[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="hero-slider" role="region" aria-label="Hero artworks slideshow">
      <div className="hero-slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {images.map((item, index) => (
          <div
            className={`hero-slide ${index === current ? "active" : ""}`}
            key={item.image}
            aria-hidden={index !== current}
          >
            <img src={`${SLIDESHOW}/${item.image}`} alt={item.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ArtworkStrip({
  items,
  alt,
  reverse = false,
}: {
  items: string[];
  alt: string;
  reverse?: boolean;
}) {
  // Stride per item in the track: 240px frame + 40px gap = 280px.
  // Linear speed is normalized to match artifact carousel (~105 px/s).
  const duration = (items.length * 32) / 6;
  const trackItems = [...items, ...items];
  return (
    <div className="art-marquee">
      <div
        className={`art-marquee-track ${reverse ? "art-marquee-track--reverse" : ""}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {trackItems.map((image, index) => (
          <div className="mini-frame" key={`t1-${image}-${index}`}>
            <div className="mini-frame__art">
              <img src={`${PAINTINGS}/${image}`} alt={`${alt} ${(index % items.length) + 1}`} />
            </div>
            <picture className="mini-frame__overlay" aria-hidden="true">
              <source
                media="(max-width: 600px)"
                srcSet="/assets/frames/black_frame_mobile_190x260.png"
              />
              <img src="/assets/frames/black_frame_desktop_240x320.png" alt="" />
            </picture>
          </div>
        ))}
      </div>
      <div
        className={`art-marquee-track ${reverse ? "art-marquee-track--reverse" : ""}`}
        aria-hidden="true"
        style={{ animationDuration: `${duration}s` }}
      >
        {trackItems.map((image, index) => (
          <div className="mini-frame" key={`t2-${image}-${index}`}>
            <div className="mini-frame__art">
              <img src={`${PAINTINGS}/${image}`} alt="" />
            </div>
            <picture className="mini-frame__overlay" aria-hidden="true">
              <source
                media="(max-width: 600px)"
                srcSet="/assets/frames/black_frame_mobile_190x260.png"
              />
              <img src="/assets/frames/black_frame_desktop_240x320.png" alt="" />
            </picture>
          </div>
        ))}
      </div>
    </div>
  );
}

function Home({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <section className="home-hero">
        <HeroSlider images={heroImages} />
        <div className="hero-shade" />
        <Header navigate={navigate} overlay />
        <div className="hero-copy">
          <h1 className="hero-heading">
            <span className="hero-word">SAHAS</span>
            <span className="hero-word">PAINTS</span>
          </h1>
          <p className="hero-desc">
            Ideas become stronger when they’re shared. Discover the people and perspectives behind
            our practice.
          </p>
        </div>
        <button
          className="hero-scroll-indicator"
          onClick={() => {
            const main = document.querySelector("main");
            main?.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Scroll down to content"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2V21M5 14L12 21L19 14"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </section>
      <main>
        <section className="showcase">
          <h2>Bird Artworks</h2>
          <p>
            Ideas become stronger when they’re shared. Discover the people and perspectives behind
            our practice.
          </p>
          <ArtworkStrip items={birdArt} alt="Bird artwork" />
          <button className="dark-pill" onClick={() => navigate("water")}>
            More Artworks
          </button>
        </section>
        <section className="showcase showcase--artifact">
          <h2>Artifact Artworks</h2>
          <p>
            Ideas become stronger when they’re shared. Discover the people and perspectives behind
            our practice.
          </p>
          <ArtworkStrip items={artifactArt} alt="Artifact artwork" reverse />
          <button className="dark-pill" onClick={() => navigate("artifact")}>
            More Artworks
          </button>
        </section>
      </main>
      <Footer navigate={navigate} />
    </>
  );
}

function Projects({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <Header navigate={navigate} />
      <main className="dot-field collections">
        <h1>Collections</h1>
        <div className="collection-grid">
          {collections.map((item, index) => (
            <button className="collection-card" key={index} onClick={() => navigate(item.target)}>
              <img src={`${PAINTINGS}/${item.image}`} alt={item.name} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </main>
      <Footer navigate={navigate} />
    </>
  );
}

function Lightbox({
  items,
  index,
  setIndex,
  close,
  navigate,
}: {
  items: ArtItem[];
  index: number;
  setIndex: (index: number) => void;
  close: () => void;
  navigate: (page: Page) => void;
}) {
  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const wallPatternId = useId();
  const item = items[index];
  const isLandscape = item.orientation === "landscape";
  const isSquare = item.orientation === "square";
  const move = (by: number) => setIndex((index + by + items.length) % items.length);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setIndex((index - 1 + items.length) % items.length);
      if (event.key === "ArrowRight") setIndex((index + 1) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, items.length, setIndex]);

  const handleNav = (target: Page) => {
    setNavMenuOpen(false);
    close();
    navigate(target);
  };

  const frameSizeClass = isLandscape
    ? "lightbox-art--wide"
    : isSquare
      ? "lightbox-art--square"
      : "";

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {/* Functional Mobile Top Navigation Bar */}
      <div className={`lightbox-mobile-bar ${navMenuOpen ? "lightbox-mobile-bar--open" : ""}`}>
        <button
          className="wordmark"
          onClick={() => handleNav("home")}
          aria-label="Sahaspaints home"
        >
          <b>SAHAS</b>
          <i>PAINTS</i>
        </button>
        <button
          className={`hamburger-btn ${navMenuOpen ? "open" : ""}`}
          onClick={() => setNavMenuOpen((prev) => !prev)}
          aria-label={navMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={navMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>
        {navMenuOpen && (
          <div className="mobile-menu-dropdown" role="dialog" aria-label="Navigation menu">
            <button onClick={() => handleNav("home")}>Home</button>
            <button onClick={() => handleNav("about")}>About</button>
            <button onClick={() => handleNav("projects")}>Projects</button>
            <button onClick={() => handleNav("services")}>Services</button>
            <button className="mobile-contact-pill" onClick={() => handleNav("contact")}>
              Contact
            </button>
          </div>
        )}
      </div>

      {navMenuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={() => setNavMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="lightbox-panel">
        <div className="lightbox-stage">
          <svg className="lightbox-wall-bg" aria-hidden="true">
            <defs>
              <pattern id={wallPatternId} width="1120" height="1668" patternUnits="userSpaceOnUse">
                <image
                  href="/assets/background/wall_texture.jpg"
                  x="0"
                  y="0"
                  width="560"
                  height="834"
                  preserveAspectRatio="none"
                />
                <image
                  href="/assets/background/wall_texture.jpg"
                  x="0"
                  y="0"
                  width="560"
                  height="834"
                  preserveAspectRatio="none"
                  transform="translate(1120, 0) scale(-1, 1)"
                />
                <image
                  href="/assets/background/wall_texture.jpg"
                  x="0"
                  y="0"
                  width="560"
                  height="834"
                  preserveAspectRatio="none"
                  transform="translate(0, 1668) scale(1, -1)"
                />
                <image
                  href="/assets/background/wall_texture.jpg"
                  x="0"
                  y="0"
                  width="560"
                  height="834"
                  preserveAspectRatio="none"
                  transform="translate(1120, 1668) scale(-1, -1)"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${wallPatternId})`} />
          </svg>

          <button className="lightbox-close" onClick={close} aria-label="Close artwork details">
            <img src={`${ICONS}/8e561.svg`} alt="Close" />
          </button>

          <button
            className="lightbox-arrow left"
            onClick={() => move(-1)}
            aria-label="Previous artwork"
          >
            <img src={`${ICONS}/7bb43.svg`} alt="Previous" />
          </button>

          <div className={`lightbox-art ${frameSizeClass}`}>
            <div
              className={`lightbox-art__art ${item.rotateDeg ? "lightbox-art__art--rotated" : ""}`}
            >
              <img src={`${PAINTINGS}/${item.image}`} alt={item.title} />
            </div>
          </div>

          <button
            className="lightbox-arrow right"
            onClick={() => move(1)}
            aria-label="Next artwork"
          >
            <img src={`${ICONS}/7bb43.svg`} alt="Next" style={{ transform: "rotate(180deg)" }} />
          </button>
        </div>

        <div className="art-details">
          <div className="art-details-header">
            <h2>{item.title}</h2>
            <strong>₹{item.price}</strong>
          </div>
          <ul>
            <li>{item.description || "Typically made of clear glass to protect the wine."}</li>
            <li>{item.medium || "Water Color Art"}</li>
            <li>
              <b>{item.size || "24x36 IN | 21 x 29.7 CM"}</b>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function useShelfColumns() {
  const getColumns = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  };
  const [columns, setColumns] = useState(getColumns);

  useEffect(() => {
    const onResize = () => setColumns(getColumns());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return columns;
}

function getShelfFrameVariant(item: ArtItem, rowIndex: number, colIndex: number, perShelf: number) {
  if (item.orientation === "landscape") return "wide";
  if (item.orientation === "square") return "square";
  if (perShelf === 1) return "tall";
  if (perShelf === 2) return colIndex === 0 ? "tall" : "medium";
  if (colIndex === 0) return "tall";
  if (colIndex === 1) return rowIndex % 3 === 2 ? "tall" : "medium";
  return "compact";
}

function Gallery({
  navigate,
  kind,
}: {
  navigate: (page: Page) => void;
  kind: "water" | "artifact";
}) {
  const isWater = kind === "water";
  const items = isWater ? waterArt : artifactArtList;
  const [selected, setSelected] = useState<number | null>(null);
  const perShelf = useShelfColumns();
  const wallPatternId = useId();

  useEffect(() => {
    if (selected === null) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setSelected(null);
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selected]);

  const shelves: { item: ArtItem; index: number }[][] = [];
  for (let i = 0; i < items.length; i += perShelf) {
    shelves.push(items.slice(i, i + perShelf).map((item, offset) => ({ item, index: i + offset })));
  }

  return (
    <>
      <Header navigate={navigate} />
      <main className="gallery-wall">
        <svg className="gallery-wall__bg" aria-hidden="true">
          <defs>
            <pattern id={wallPatternId} width="1120" height="1668" patternUnits="userSpaceOnUse">
              <image
                href="/assets/background/wall_texture.jpg"
                x="0"
                y="0"
                width="560"
                height="834"
                preserveAspectRatio="none"
              />
              <image
                href="/assets/background/wall_texture.jpg"
                x="0"
                y="0"
                width="560"
                height="834"
                preserveAspectRatio="none"
                transform="translate(1120, 0) scale(-1, 1)"
              />
              <image
                href="/assets/background/wall_texture.jpg"
                x="0"
                y="0"
                width="560"
                height="834"
                preserveAspectRatio="none"
                transform="translate(0, 1668) scale(1, -1)"
              />
              <image
                href="/assets/background/wall_texture.jpg"
                x="0"
                y="0"
                width="560"
                height="834"
                preserveAspectRatio="none"
                transform="translate(1120, 1668) scale(-1, -1)"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${wallPatternId})`} />
        </svg>
        <h1 className="sr-only">{isWater ? "Water Color Paint" : "Artifact Artworks"}</h1>
        <div className="gallery-shelves">
          {shelves.map((shelfItems, rowIndex) => (
            <section className="shelf-row" key={`shelf-${perShelf}-${rowIndex}`}>
              <div
                className="shelf-frames"
                style={{ gridTemplateColumns: `repeat(${perShelf}, minmax(0, 1fr))` }}
              >
                {shelfItems.map(({ item, index }, colIndex) => {
                  const variant = getShelfFrameVariant(item, rowIndex, colIndex, perShelf);
                  return (
                    <button
                      type="button"
                      className={`shelf-frame shelf-frame--${variant}`}
                      key={`${item.image}-${index}`}
                      onClick={() => setSelected(index)}
                      aria-label={`View ${item.title}`}
                    >
                      <span
                        className={`shelf-frame__art ${
                          item.rotateDeg ? "shelf-frame__art--rotated" : ""
                        }`}
                      >
                        <img src={`${PAINTINGS}/${item.image}`} alt={`${item.title} artwork`} />
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="shelf-plank-wrap" aria-hidden="true">
                <img src="/assets/frames/wooden_shelf.png" alt="" className="shelf-plank" />
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer navigate={navigate} />
      {selected !== null && (
        <Lightbox
          items={items}
          index={selected}
          setIndex={setSelected}
          close={() => setSelected(null)}
          navigate={navigate}
        />
      )}
    </>
  );
}

const aboutBioParagraphs = [
  "A watercolor artist based in Chennai. SahasPaints is where I share my original paintings and take commissions. I started painting as a child, copying birds from books. Watercolor became my main medium because it's unpredictable and I like how the color settles on the paper. Most of my work is birds, animals and objects: teapots, bottles, tools, old manuscripts. I like paintings that show the texture and age of things, so I spend a lot of time on light, shadow and detail.",
  "Each painting is made by hand on real watercolor paper. You can buy an original piece, or ask me to paint something personal for you.",
];

function About({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <div className="about-page-wrapper">
      <Header navigate={navigate} />
      <main className="about-desk">
        <img
          src="/assets/background/white_sheet.png"
          alt=""
          aria-hidden="true"
          className="about-white-sheet"
        />
        <section className="about-sheet" aria-labelledby="about-heading">
          <img
            src="/assets/background/brownSheet.png"
            alt=""
            aria-hidden="true"
            className="about-brown-sheet"
          />
          <div className="about-sheet-content">
            <h1 id="about-heading" className="about-heading">
              ABOUT THE ARTIST
            </h1>
            <div className="about-image-wrapper">
              <img src="/assets/artist_pic.png" alt="Sahasradhara" className="about-artist-img" />
            </div>
            <h2 className="about-artist-name">I’M SAHASRADHARA</h2>
            <div className="about-bio">
              {aboutBioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
        <img
          src="/assets/background/origami_turtle.png"
          alt=""
          aria-hidden="true"
          className="about-turtle"
        />
        <img src="/assets/background/clock.png" alt="" aria-hidden="true" className="about-clock" />
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

function Contact({ navigate }: { navigate: (page: Page) => void }) {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <div className="contact-page-wrapper">
      <Header navigate={navigate} />
      <main className="contact-desk">
        <img
          src="/assets/background/white_sheet.png"
          alt=""
          aria-hidden="true"
          className="contact-white-sheet"
        />
        <section className="contact-sheet">
          <img
            src="/assets/background/brownSheet.png"
            alt=""
            aria-hidden="true"
            className="contact-brown-sheet"
          />
          <div className="contact-sheet-content">
            <h1 className="contact-heading">CONTACT US</h1>
            <div className="contact-content-grid">
              <div className="contact-left-col">
                <h2 className="contact-tagline">
                  <span className="contact-tagline-line">LET’S BE IN</span>
                  <span className="contact-tagline-line">TOUCH</span>
                </h2>
              </div>
              <div className="contact-right-col">
                {sent ? (
                  <div className="contact-sent-state">
                    <h2>MESSAGE SENT</h2>
                    <p>Thank you. I’ll be in touch soon.</p>
                    <button
                      type="button"
                      className="contact-submit-btn contact-sent-back-btn"
                      onClick={() => setSent(false)}
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={submit}>
                    <div className="contact-field-group">
                      <label htmlFor="contact-name" className="contact-label">
                        NAME
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        aria-label="Name"
                        className="contact-input"
                      />
                    </div>
                    <div className="contact-field-group">
                      <label htmlFor="contact-email" className="contact-label">
                        EMAIL
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        aria-label="Email"
                        className="contact-input"
                      />
                    </div>
                    <div className="contact-field-group message-group">
                      <label htmlFor="contact-message" className="contact-label">
                        MESSAGE
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        aria-label="Message"
                        className="contact-textarea"
                      />
                    </div>
                    <button className="contact-submit-btn" type="submit">
                      SEND MESSAGE
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
        <img
          src="/assets/background/minecraft_table_mat.png"
          alt=""
          aria-hidden="true"
          className="contact-mat"
        />
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

const serviceItems = [
  {
    icon: "Birds.png",
    title: "BIRDS",
    subtitle: "•WALL ART, BIRD LOVERS, GIFTS.",
    description:
      "REALISTIC WATERCOLOR PAINTINGS OF BIRDS, FROM COMMON GARDEN BIRDS TO RARE SPECIES. I WORK FROM REFERENCE PHOTOS AND CLOSE OBSERVATION TO GET THE FEATHERS, COLORS AND POSTURE RIGHT",
  },
  {
    icon: "Animal_icon.png",
    title: "ANIMALS",
    subtitle: "•PET PORTRAITS , MEMORIAL PIECES, GIFTS",
    description:
      "PORTRAITS OF PETS AND ANIMALS, PAINTED TO CAPTURE THEIR EXPRESSION AND PERSONALITY. SEND ME A CLEAR, WELL-LIT PHOTO AND I'LL PAINT FROM IT.",
  },
  {
    icon: "objects.png",
    title: "OBJECTS",
    subtitle: "•HOME DECOR ,COLLECTORS, HEIRLOOM OBJECTS",
    description:
      "STILL LIFE AND ARTIFACT STUDIES: TEAPOTS, BOTTLES, FRUIT, TOOLS, MANUSCRIPTS AND WORN OBJECTS. I PAY ATTENTION TO TEXTURE, LIGHT AND SHADOW SO EACH PIECE LOOKS REAL.",
  },
  {
    icon: "custom_icon.png",
    title: "CUSTOM",
    subtitle: "•PERSONAL GIFTS ,SPECIAL OCCASIONS",
    description:
      "HAVE SOMETHING ELSE IN MIND? A PLACE, A FAMILY KEEPSAKE OR A SCENE FROM A PHOTO CAN ALL BECOME A PAINTING. TELL ME YOUR IDEA AND I'LL LET YOU KNOW IF IT'S A GOOD FIT.",
  },
];

const processSteps = [
  {
    number: "1",
    title: "ENQUIRE",
    description:
      "TELL ME WHAT YOU'D LIKE PAINTED. SEND A REFERENCE PHOTO, THE SIZE YOU WANT AND YOUR DEADLINE. I'LL REPLY WITH WHETHER I CAN TAKE IT, THE PRICE AND THE TIME IT WILL NEED.",
  },
  {
    number: "2",
    title: "SKETCH",
    description:
      "BEFORE I USE ANY PAINT, I SEND YOU A PENCIL SKETCH. YOU CAN CHECK THE COMPOSITION AND ASK FOR SMALL CHANGES AT THIS STAGE.",
  },
  {
    number: "3",
    title: "PAINTING",
    description:
      "ONCE YOU APPROVE THE SKETCH AND PAY THE ADVANCE, I START PAINTING IN WATERCOLOR. I SHARE PROGRESS PHOTOS ALONG THE WAY, SO YOU CAN SEE IT COME TOGETHER.",
  },
  {
    number: "4",
    title: "DELIVERY",
    description:
      "WHEN THE PAINTING IS DRY AND FINISHED, I PACK IT CAREFULLY AND SHIP IT TO YOU. I'LL SEND YOU THE TRACKING DETAILS.",
  },
];

function Services({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <div className="services-page-wrapper">
      <Header navigate={navigate} />
      <main className="services-desk">
        <div className="services-sheet-group">
          <img
            src="/assets/background/white_sheet.png"
            alt=""
            aria-hidden="true"
            className="services-white-sheet"
          />
          <section className="services-sheet" aria-labelledby="services-heading">
            <img
              src="/assets/background/brownSheet.png"
              alt=""
              aria-hidden="true"
              className="services-brown-sheet"
            />
            <div className="services-sheet-content">
              <h1 id="services-heading" className="services-heading">
                SERVICES
              </h1>
              <p className="services-intro">
                EVERY PAINTING IS MADE BY HAND IN WATERCOLOR. CHOOSE A KIND OF PAINTING BELOW, OR
                TELL ME YOUR OWN IDEA.
              </p>
              <div className="services-grid">
                {serviceItems.map((service) => (
                  <article className="service-card" key={service.title}>
                    <div className="service-card-head">
                      <img
                        src={`${ICONS}/${service.icon}`}
                        alt=""
                        aria-hidden="true"
                        className="service-card-icon"
                      />
                      <h2 className="service-card-title">{service.title}</h2>
                    </div>
                    <p className="service-card-subtitle">{service.subtitle}</p>
                    <p className="service-card-desc">{service.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="services-sheet-group services-sheet-group--process">
          <img
            src="/assets/background/white_sheet.png"
            alt=""
            aria-hidden="true"
            className="services-white-sheet"
          />
          <section className="services-sheet" aria-labelledby="process-heading">
            <img
              src="/assets/background/brownSheet.png"
              alt=""
              aria-hidden="true"
              className="services-brown-sheet"
            />
            <div className="services-sheet-content services-sheet-content--process">
              <h2 id="process-heading" className="services-heading">
                PROCESS
              </h2>
              <ol className="process-list">
                {processSteps.map((step) => (
                  <li className="process-step" key={step.number}>
                    <div className="process-badge" aria-hidden="true">
                      <img src={`${ICONS}/process_icon.png`} alt="" />
                      <span>{step.number}</span>
                    </div>
                    <div className="process-step-body">
                      <h3 className="process-step-title">{step.title}</h3>
                      <p className="process-step-desc">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <button
            type="button"
            className="services-sticky-note"
            onClick={() => navigate("contact")}
            aria-label="Have an idea? Send it over and we'll start with a sketch — Go to Contact"
          >
            <img
              src="/assets/background/compounents/blue_stickly_note.png"
              alt=""
              aria-hidden="true"
              className="services-sticky-img"
            />
            <span className="services-sticky-text">
              Have an idea? Send it over and we’ll start with a sketch
            </span>
          </button>
        </div>
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

export default function App() {
  const { page, navigate, isTransitioning, isHidden } = usePage();

  const renderPage = () => {
    switch (page) {
      case "projects":
        return <Projects navigate={navigate} />;
      case "services":
        return <Services navigate={navigate} />;
      case "water":
        return <Gallery navigate={navigate} kind="water" />;
      case "artifact":
        return <Gallery navigate={navigate} kind="artifact" />;
      case "about":
        return <About navigate={navigate} />;
      case "contact":
        return <Contact navigate={navigate} />;
      default:
        return <Home navigate={navigate} />;
    }
  };

  return (
    <div id="page" className={isTransitioning ? "disable-hover" : ""}>
      <div className={`loader ${isHidden ? "is-hidden" : ""}`} aria-hidden="true" />
      {renderPage()}
    </div>
  );
}
