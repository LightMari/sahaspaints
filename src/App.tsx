import { FormEvent, useEffect, useState } from "react";

type Page = "home" | "projects" | "water" | "artifact" | "about" | "contact";

const PAINTINGS = "/assets/paintings";
const ICONS = "/assets/icons";

const heroImages = [
  {
    image: "Screenshot_20261103-203442_Instagram.png",
    alt: "Emerald Canopy watercolor painting",
  },
  {
    image: "Screenshot_20261103-203239_Instagram.png",
    alt: "Verdant Echoes botanical painting",
  },
  {
    image: "Screenshot_20261103-203320_Instagram.png",
    alt: "Golden Solitude sunset landscape",
  },
  {
    image: "Screenshot_20261103-203416_Instagram.png",
    alt: "Misty Horizon watercolor landscape",
  },
  {
    image: "Screenshot_20261103-203601_Instagram.png",
    alt: "Midnight Reverie deep night study",
  },
];

export interface ArtItem {
  image: string;
  title: string;
  price: string;
  description?: string;
  medium?: string;
  size?: string;
  orientation?: "portrait" | "landscape";
}

const originalArt = [
  "Screenshot_20261103-203442_Instagram.png",
  "Screenshot_20261103-203239_Instagram.png",
  "Screenshot_20261103-203320_Instagram.png",
  "Screenshot_20261103-203416_Instagram.png",
  "Screenshot_20261103-203601_Instagram.png",
  "38b5a.png",
];

const artifactArt = ["acf2b.png", "52cdb.png", "ff8d1.png", "38b5a.png", "190eb.png", "acf2b.png"];

const waterArt: ArtItem[] = [
  {
    image: "Screenshot_20261103-203442_Instagram.png",
    title: "Emerald Canopy",
    price: "6500",
    description: "Original watercolor on archival cold-pressed paper.",
    medium: "Water Color Art",
    size: "24x36 IN | 61 x 91 CM",
    orientation: "landscape",
  },
  {
    image: "Screenshot_20261103-203239_Instagram.png",
    title: "Verdant Echoes",
    price: "5500",
    description: "Layered botanical watercolor capturing vibrant green hues.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
  },
  {
    image: "Screenshot_20261103-203320_Instagram.png",
    title: "Golden Solitude",
    price: "6200",
    description: "Atmospheric landscape rendered with delicate washes.",
    medium: "Water Color Art",
    size: "24x36 IN | 61 x 91 CM",
    orientation: "portrait",
  },
  {
    image: "Screenshot_20261103-203416_Instagram.png",
    title: "Misty Horizon",
    price: "4800",
    description: "Gentle mist over waters, painted in subtle gradients.",
    medium: "Water Color Art",
    size: "21x29.7 CM | A4",
    orientation: "landscape",
  },
  {
    image: "Screenshot_20261103-203601_Instagram.png",
    title: "Midnight Reverie",
    price: "7000",
    description: "Deep nocturnal hues and rich indigo pigments.",
    medium: "Water Color Art",
    size: "24x36 IN | 61 x 91 CM",
    orientation: "portrait",
  },
  {
    image: "38b5a.png",
    title: "Wine & Bottle",
    price: "4500",
    description: "Typically made of clear glass to protect the wine.",
    medium: "Water Color Art",
    size: "24x36 IN | 21 x 29.7 CM",
    orientation: "portrait",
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
    orientation: "landscape",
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
  },
  {
    image: "190eb.png",
    title: "Crescent Form",
    price: "5600",
    description: "Architectural curves and harmonious organic palette.",
    medium: "Artifact Art",
    size: "21x29.7 CM | A4",
    orientation: "portrait",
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
    image: "Screenshot_20261103-203442_Instagram.png",
    target: "water" as Page,
  },
  { name: "Artifact Art", image: "acf2b.png", target: "artifact" as Page },
  { name: "Glass Paint", image: "38b5a.png", target: "water" as Page },
  { name: "Botanical", image: "Screenshot_20261103-203239_Instagram.png", target: "water" as Page },
  { name: "Minimalist", image: "ff8d1.png", target: "artifact" as Page },
  {
    name: "Nature Studies",
    image: "Screenshot_20261103-203320_Instagram.png",
    target: "water" as Page,
  },
  { name: "Ceramics", image: "52cdb.png", target: "artifact" as Page },
  {
    name: "Atmospheric",
    image: "Screenshot_20261103-203416_Instagram.png",
    target: "water" as Page,
  },
  {
    name: "Night Series",
    image: "Screenshot_20261103-203601_Instagram.png",
    target: "water" as Page,
  },
];

function usePage() {
  const getPage = (): Page => {
    const value = window.location.hash.slice(1) as Page;
    return ["home", "projects", "water", "artifact", "about", "contact"].includes(value)
      ? value
      : "home";
  };
  const [page, setPage] = useState<Page>(getPage);

  useEffect(() => {
    const update = () => setPage(getPage());
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  const navigate = (next: Page) => {
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return { page, navigate };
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
            <img src={`${PAINTINGS}/${item.image}`} alt={item.alt} />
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
  const trackItems = [...items, ...items];
  return (
    <div className="art-marquee">
      <div className={`art-marquee-track ${reverse ? "art-marquee-track--reverse" : ""}`}>
        {trackItems.map((image, index) => (
          <div className="mini-frame" key={`t1-${image}-${index}`}>
            <img src={`${PAINTINGS}/${image}`} alt={`${alt} ${(index % items.length) + 1}`} />
          </div>
        ))}
      </div>
      <div
        className={`art-marquee-track ${reverse ? "art-marquee-track--reverse" : ""}`}
        aria-hidden="true"
      >
        {trackItems.map((image, index) => (
          <div className="mini-frame" key={`t2-${image}-${index}`}>
            <img src={`${PAINTINGS}/${image}`} alt="" />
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
          <h2>Original Artworks</h2>
          <p>
            Ideas become stronger when they’re shared. Discover the people and perspectives behind
            our practice.
          </p>
          <ArtworkStrip items={originalArt} alt="Original artwork" />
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
}: {
  items: ArtItem[];
  index: number;
  setIndex: (index: number) => void;
  close: () => void;
}) {
  const item = items[index];
  const isLandscape = item.orientation === "landscape";
  const move = (by: number) => setIndex((index + by + items.length) % items.length);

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
      {/* Mobile top bar matching ExpandCard.png */}
      <div className="lightbox-mobile-bar">
        <div className="wordmark">
          <b>SAHAS</b>
          <i>PAINTS</i>
        </div>
        <button className="lightbox-mobile-close" onClick={close} aria-label="Close dialog">
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="lightbox-backdrop-space" onClick={close} aria-hidden="true" />

      <div className="lightbox-panel">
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
        <div className={`lightbox-art ${isLandscape ? "lightbox-art--wide" : ""}`}>
          <img src={`${PAINTINGS}/${item.image}`} alt={item.title} />
        </div>
        <button className="lightbox-arrow right" onClick={() => move(1)} aria-label="Next artwork">
          <img src={`${ICONS}/7bb43.svg`} alt="Next" style={{ transform: "rotate(180deg)" }} />
        </button>
        <div className="art-details">
          <h2>{item.title}</h2>
          <strong>₹{item.price}</strong>
          <ul>
            <li>{item.description || "Typically made of clear glass to protect the wine."}</li>
            <li>{item.medium || "Water Color Art."}</li>
            <li>
              <b>{item.size || "24x36 IN | 21 x 29.7 CM"}</b>
            </li>
          </ul>
        </div>
      </div>

      <div className="lightbox-backdrop-space" onClick={close} aria-hidden="true" />
    </div>
  );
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

  return (
    <>
      <Header navigate={navigate} />
      <main className="dot-field gallery">
        <h1>{isWater ? "Water Color Paint" : "Artifact Artworks"}</h1>
        <div className={`gallery-grid ${isWater ? "" : "artifact-grid"}`}>
          {items.map((item, index) => {
            const isLandscape = item.orientation === "landscape";
            return (
              <button
                className={`gallery-frame ${isLandscape ? "gallery-frame--wide" : ""}`}
                key={`${item.image}-${index}`}
                onClick={() => setSelected(index)}
              >
                <img src={`${PAINTINGS}/${item.image}`} alt={`${item.title} artwork`} />
              </button>
            );
          })}
        </div>
      </main>
      <Footer navigate={navigate} />
      {selected !== null && (
        <Lightbox
          items={items}
          index={selected}
          setIndex={setSelected}
          close={() => setSelected(null)}
        />
      )}
    </>
  );
}

const bio =
  "Ideas become stronger when they’re shared. Discover the people and perspectives behind our practice. Sahasradhara paints evocative watercolor landscapes, architectural studies, and organic forms capturing light, texture, and silence across nature and imagination.";

function About({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <Header navigate={navigate} />
      <main className="coast-page about-page">
        <section className="about-card">
          <img className="portrait" src="/assets/dcaf7.png" alt="Sahasradhara" />
          <h1>I’m Sahasradhara</h1>
          <p>{bio}</p>
          <h2>My Journey</h2>
          <p>{bio}</p>
        </section>
      </main>
      <Footer navigate={navigate} />
    </>
  );
}

function Contact({ navigate }: { navigate: (page: Page) => void }) {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <>
      <Header navigate={navigate} />
      <main className="coast-page contact-page">
        <h1>Contact Us</h1>
        <p className="contact-intro">
          Want to make your <b>imagination</b> alive ?
        </p>
        <form className="contact-form" onSubmit={submit}>
          {sent ? (
            <div className="sent-state">
              <img src="/assets/dcaf7.png" alt="Sahasradhara" />
              <h2>Message sent</h2>
              <p>Thank you. I’ll be in touch soon.</p>
            </div>
          ) : (
            <>
              <label>
                <span>Name</span>
                <input name="name" required aria-label="Name" />
              </label>
              <label>
                <span>Email</span>
                <input type="email" name="email" required aria-label="Email" />
              </label>
              <label className="message-field">
                <span>Message</span>
                <textarea name="message" required aria-label="Message" />
              </label>
              <div className="form-actions">
                <button className="dark-pill" type="submit">
                  Send Message
                </button>
                <button className="reset-button" type="reset" aria-label="Reset form">
                  <img src={`${ICONS}/47301.svg`} alt="Reset" />
                </button>
              </div>
            </>
          )}
        </form>
      </main>
      <Footer navigate={navigate} />
    </>
  );
}

export default function App() {
  const { page, navigate } = usePage();
  if (page === "projects") return <Projects navigate={navigate} />;
  if (page === "water") return <Gallery navigate={navigate} kind="water" />;
  if (page === "artifact") return <Gallery navigate={navigate} kind="artifact" />;
  if (page === "about") return <About navigate={navigate} />;
  if (page === "contact") return <Contact navigate={navigate} />;
  return <Home navigate={navigate} />;
}
