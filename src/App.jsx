import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Menu, X, Users, Play, Clapperboard, Megaphone, Camera,
  CalendarDays, MapPin, Mail, Phone, Sparkles, ArrowDownRight,
  Building2, Mic2, BriefcaseBusiness, ExternalLink
} from "lucide-react";

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } }
};

const socials = [
  { name: "Instagram", value: "65K+", Icon: Camera, href: "https://instagram.com/akash_divanaji" },
  { name: "Facebook", value: "31K+", Icon: Users, href: "#" },
  { name: "YouTube", value: "20K+", Icon: Play, href: "#" },
  { name: "X / Twitter", value: "10K+", Icon: ExternalLink, href: "#" }
];

const services = [
  { no: "01", Icon: Clapperboard, title: "Reels & video production", copy: "Short-form stories that make people stop, watch and remember." },
  { no: "02", Icon: Sparkles, title: "Personal branding", copy: "A distinctive voice and visual presence that help people and brands stand out." },
  { no: "03", Icon: Camera, title: "Social media management", copy: "A consistent digital presence across content, community and campaigns." },
  { no: "04", Icon: Megaphone, title: "Digital advertising", copy: "Focused Instagram and Facebook campaigns for awareness and enquiries." }
];

function PhotoPlaceholder({ label, className = "", ratio = "portrait" }) {
  return <div className={`photo-placeholder ${ratio} ${className}`} aria-label={label}>
    <div className="photo-placeholder-inner">
      <Camera size={23} strokeWidth={1.5} />
      <span>{label}</span>
      <small>Original photograph goes here</small>
    </div>
  </div>;
}

function SectionHeading({ eyebrow, title, note, light = false }) {
  return <div className={`section-heading ${light ? "light" : ""}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroImage, setHeroImage] = useState("");
  const [talentLogo, setTalentLogo] = useState("");
  useEffect(() => {
    Promise.all([
      fetch("/images/akash-hero.b64").then(r => { if (!r.ok) throw new Error("Portrait asset unavailable"); return r.text(); }),
      fetch("/images/uk-talent-logo.b64").then(r => { if (!r.ok) throw new Error("Logo asset unavailable"); return r.text(); })
    ]).then(([portrait, logo]) => {
      setHeroImage(`data:image/webp;base64,${portrait.trim()}`);
      setTalentLogo(`data:image/webp;base64,${logo.trim()}`);
    }).catch(error => console.error("Portfolio media could not be loaded:", error));
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const readImage = (file, setter) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setter(reader.result);
    reader.readAsDataURL(file);
  };
  const nav = [["About", "#about"], ["Expertise", "#expertise"], ["Work", "#work"], ["UK Talent Show", "#talent"], ["Contact", "#contact"]];

  return <div className="site-shell">
    <div className="announcement"><span className="announcement-dot" /> Independent creator. Digital partner. <a href="#contact">Let's work together <ArrowUpRight size={13} /></a></div>
    <header className="header">
      <a className="wordmark" href="#top" aria-label="Akash Divanaji home">
        <span className="mark">A<span>.</span></span><span>AKASH <b>DIVANAJI</b><small>CREATOR · COMMUNICATOR · PARTNER</small></span>
      </a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Start a conversation <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main id="top">
      <section className="hero container">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={rise}>
            <div className="eyebrow hero-eyebrow"><span /> DIGITAL CREATOR & PARTNER</div>
            <h1>Good stories<br />make a <em>real</em><br /><span>difference.</span></h1>
            <p className="hero-lede">I partner with people, creators and brands to shape ideas into meaningful digital stories, memorable experiences and stronger connections.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Let's collaborate <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#expertise">Explore what I do <ArrowRight size={16} /></a>
            </div>
            <div className="hero-meta"><span><MapPin size={14} /> Karnataka, India</span><span className="meta-divider" /><span>Available for select projects</span></div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .12 }}>
          <div className="hero-photo-wrap">
            <div className="hero-photo-frame">
              {heroImage ? <img className="hero-photo-image" src={heroImage} alt="Akash Divanaji" /> : <PhotoPlaceholder label="Akash's original portrait" className="hero-photo" />}
              <label className="photo-upload-control"><Camera size={14} /> {heroImage ? "Change photograph" : "Add photograph"}<input type="file" accept="image/*" onChange={e => readImage(e.target.files?.[0], setHeroImage)} /></label>
              <label className="hero-talent-logo" title="Upload the official UK Talent Show logo">{talentLogo ? <img src={talentLogo} alt="UK Talent Show logo" /> : <span><Mic2 size={17}/><b>UK TALENT SHOW</b><small>ADD OFFICIAL LOGO</small></span>}<input type="file" accept="image/*" onChange={e => readImage(e.target.files?.[0], setTalentLogo)} /></label>
            </div>
            <div className="photo-index">01 <span> / THE CREATOR</span></div>
          </div>
          <div className="floating-note"><span className="note-icon"><Mic2 size={18} /></span><span><b>On stage & on screen</b><small>Creator · Host · Organiser</small></span></div>
          <div className="hero-side-caption">AKASH DIVANAJI <span>— PERSONAL PORTFOLIO</span></div>
        </motion.div>
        <div className="hero-bottomline"><span>CREATIVE THINKING</span><span>HUMAN CONNECTION</span><span>MEANINGFUL IMPACT</span><ArrowDownRight size={17} /></div>
      </section>

      <section className="social-strip">
        <div className="container social-inner">
          <div className="social-intro"><span className="eyebrow">A COMMUNITY IN MOTION</span><b>Digital reach,<br />real conversations.</b></div>
          {socials.map(({ name, value, Icon, href }) => <a className="social-stat" href={href} key={name} target="_blank" rel="noreferrer"><Icon size={20} /><strong>{value}</strong><span>{name}</span><ArrowUpRight className="stat-arrow" size={14} /></a>)}
        </div>
      </section>

      <section className="section container" id="about">
        <div className="about-grid">
          <div className="about-aside"><span className="eyebrow">A LITTLE ABOUT ME</span><span className="giant-number">01</span><PhotoPlaceholder label="Add original candid / portrait photo" className="about-photo" /></div>
          <div className="about-content">
            <SectionHeading eyebrow="THE PERSON BEHIND THE WORK" title={<>A creative mind.<br /><em>A digital partner.</em></>} />
            <p className="large-copy">I'm Akash Divanaji — a digital media creator, host and creative partner who enjoys bringing people, ideas and brands together.</p>
            <p className="body-copy">I bring ideas to life through thoughtful content, social media, event experiences and collaborations. My focus is simple: understand the story, connect with the right audience and create work that feels genuine.</p>
            <div className="credential-row"><div><Camera /><b>Digital creator</b><span>Content & storytelling</span></div><div><Sparkles /><b>5–6 years</b><span>Social media experience</span></div><div><Mic2 /><b>Founder & organiser</b><span>UK Talent Show</span></div></div>
            <a className="text-link" href="#contact">A little more about working together <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="expertise-section" id="expertise">
        <div className="container section">
          <SectionHeading eyebrow="HOW I CAN HELP" title={<>Creative work with<br /><em>a clear purpose.</em></>} note="From the first idea to the final post, every detail should help your audience understand, connect and act." />
          <div className="service-grid">
            {services.map(({ no, Icon, title, copy }) => <motion.article className="service-card" key={no} whileHover={{ y: -6 }} transition={{ duration: .2 }}>
              <div className="service-top"><span>{no} / 04</span><Icon size={23} /></div><h3>{title}</h3><p>{copy}</p><a href="#contact" aria-label={`Enquire about ${title}`}><ArrowUpRight size={19} /></a>
            </motion.article>)}
          </div>
        </div>
      </section>

      <section className="section container" id="work">
        <div className="work-heading"><SectionHeading eyebrow="SELECTED WORK & MOMENTS" title={<>The work is the<br /><em>best introduction.</em></>} note="A curated look at digital content, creative partnerships and live experiences. Original project media will be added here." /><div className="work-side-note">A visual journal<br />of people, places<br />and projects.</div></div>
        <div className="portfolio-grid">
          <div className="portfolio-large"><PhotoPlaceholder label="Upload original brand / campaign work" ratio="landscape" /><div className="portfolio-caption"><span>01 — CREATIVE PARTNERSHIPS</span><b>Stories that connect</b></div></div>
          <div className="portfolio-stack"><div><PhotoPlaceholder label="Upload original video / creator still" ratio="landscape" /><div className="portfolio-caption"><span>02 — DIGITAL CONTENT</span><b>Made to connect</b></div></div><div><PhotoPlaceholder label="Upload original event photograph" ratio="landscape" /><div className="portfolio-caption"><span>03 — LIVE EVENTS</span><b>Moments worth sharing</b></div></div></div>
        </div>
      </section>

      <section className="talent-section" id="talent">
        <div className="container talent-grid">
          <div className="talent-copy"><span className="eyebrow">A PLATFORM FOR VOICES</span><div className="talent-title"><span className="talent-monogram">U<span>2</span></span><h2>UK Talent<br /><em>Show.</em></h2></div>
<p>A platform for voices, ideas and confident communication across Karnataka. Built around the belief that talent deserves a stage and every voice deserves to be heard.</p><div className="talent-facts"><span><Mic2 /> Founder & organiser</span><span><MapPin /> Karnataka</span></div><a href="#contact" className="button button-light">Explore the story <ArrowUpRight size={16} /></a></div>
          <div className="talent-gallery"><PhotoPlaceholder label="Add original UK Talent Show stage photo" className="talent-photo-main" /><PhotoPlaceholder label="Add original event group photo" className="talent-photo-small" /><div className="gallery-caption">THE PEOPLE. THE ENERGY. THE STAGE.</div></div>
        </div>
      </section>

      <section className="section container collaboration" id="collaborations">
        <div className="collab-top"><SectionHeading eyebrow="GOOD WORK IS BUILT TOGETHER" title={<>People, brands &<br /><em>shared ambitions.</em></>} note="A space to highlight the brands, organisations, creators and teams I've collaborated with — including their logos, the work we created and the story behind each partnership." /><span className="collab-count">COLLABORATIONS<br /><b>— A GROWING LIST</b></span></div>
        <div className="collab-empty">
          <div className="collab-empty-mark"><BriefcaseBusiness size={25} /></div>
          <div><b>Partner stories coming here.</b><p>Original partner logos, project names and a short description of the work will appear in this space.</p></div>
          <span className="upload-label">LOGO / PROJECT PLACEHOLDER</span>
        </div>
        <div className="collab-empty secondary-empty">
          <div className="collab-empty-mark"><Building2 size={24} /></div>
          <div><b>Open to meaningful collaborations.</b><p>Brands · Creators · Events · Organisations</p></div>
          <a href="#contact" className="text-link">Let's talk <ArrowUpRight size={15} /></a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-grid">
          <div><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let's make<br /><em>it meaningful.</em></h2><p>Whether you're building a brand, planning an event, creating content or exploring a digital partnership, I'd love to hear what you're working on.</p></div>
          <div className="contact-card"><span className="eyebrow">GET IN TOUCH</span><a href="mailto:akashdivanji@gmail.com"><Mail /> akashdivanji@gmail.com <ArrowUpRight /></a><a href="tel:+917676252039"><Phone /> +91 76762 52039 <ArrowUpRight /></a><a href="https://instagram.com/akash_divanaji" target="_blank" rel="noreferrer"><Camera /> @akash_divanaji <ArrowUpRight /></a><div className="contact-note">For partnerships, campaigns, events and creative enquiries.</div></div>
        </div>
      </section>
    </main>

    <footer className="footer container"><a className="wordmark footer-wordmark" href="#top"><span className="mark">A<span>.</span></span><span>AKASH <b>DIVANAJI</b><small>CREATOR · COMMUNICATOR · PARTNER</small></span></a><span>© {new Date().getFullYear()} Akash Divanaji. All rights reserved.</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
  </div>;
}