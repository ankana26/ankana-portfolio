import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Download,
  Linkedin, Github, Mail, MapPin, Sparkles, Code2, Database,
  BrainCircuit, Send, CheckCircle2, Award
} from "lucide-react";
import { profile, skills, experience, projects, certifications } from "./data";
import "./styles.css";

// const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];
  return <header className="site-header">
    <a className="brand" href="#home" aria-label="Ankana Chowdhury home">AC<span>.</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "nav-links open" : "nav-links"}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      {/*<a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's connect <ArrowUpRight size={15}/></a>*/}
    </nav>
  </header>;
}

function SectionHeading({eyebrow, title, text}) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function Hero() {
  const artRef = useRef(null);

  const handleArtMove = (e) => {
    if (e.pointerType === "touch" || !artRef.current) return;
    const rect = artRef.current.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
    artRef.current.style.setProperty("--mx", x.toFixed(3));
    artRef.current.style.setProperty("--my", y.toFixed(3));
    artRef.current.dataset.active = "true";
  };

  const handleArtLeave = () => {
    if (!artRef.current) return;
    artRef.current.style.setProperty("--mx", "0");
    artRef.current.style.setProperty("--my", "0");
    delete artRef.current.dataset.active;
  };

  return <section className="hero section-wrap" id="home">
    <div className="hero-copy">
      <div className="availability"><span className="availability-dot"/> PORTFOLIO · INDIA</div>
      <p className="hero-kicker">Hello, I'm</p>
      <h1>Ankana<br/><em>Chowdhury.</em></h1>
      <p className="hero-role"><span>✳</span> AI Engineer <span>✳</span> Data Engineer<span>✳</span>Software Engineer</p>
      <p className="hero-intro">{profile.intro}</p>
      <div className="hero-actions">
        <a className="button button-dark" href="#experience">Explore my work <ArrowUpRight size={17}/></a>
        <a className="button button-light" href="/Ankana_Chowdhury_Resume.pdf" download><Download size={16}/> Download CV</a>
      </div>
      <div className="hero-socials">
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
        <a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a>
      </div>
    </div>
    <div
      ref={artRef}
      className="hero-art"
      aria-label="Decorative abstract graphic"
      onPointerMove={handleArtMove}
      onPointerLeave={handleArtLeave}
    >
      <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
      <div className="art-core-float">
        <div className="art-core"><span>AI</span><i>+</i><span>DATA</span></div>
      </div>
      <div className="art-label label-top">CURIOUS BY NATURE</div>
      <div className="art-label label-bottom">BUILT WITH INTENTION</div>
      <div className="art-stamp"><Sparkles size={18}/><span>Ideas into<br/>impact</span></div>
    </div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
  </section>;
}

function About() {
  return <section className="section-wrap section-block" id="about">
    <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity meets<br/><em>craft.</em></>} />
    <div className="about-grid">
      <div className="about-lead"><span className="large-quote">“</span><p>Technology is most exciting when it makes something complicated feel simple.</p></div>
      <div className="about-body">
        {profile.about.map((p, i) => <p key={i}>{p}</p>)}
        <div className="education-card"><div className="education-icon"><Award size={21}/></div><div><span className="eyebrow">EDUCATION</span><h3>Indian Institute of Technology Jodhpur</h3><p>B.Tech · Computer Science and Engineering · 2021–2025</p></div></div>
      </div>
    </div>
  </section>;
}

function Skills() {
  const icons = [<BrainCircuit/>, <Database/>, <Code2/>];
  return <section className="section-wrap section-block skills-section" id="skills">
    <SectionHeading eyebrow="WHAT I WORK WITH (SKILLS)" title={<>A versatile<br/><em>toolkit.</em></>} text="A growing set of tools and ideas across intelligent applications, data and software."/>
    <div className="skills-grid">{skills.map((group, i) => <article className="skill-card" key={group.title}>
      <div className="skill-card-top"><span className="skill-icon">{icons[i]}</span><span className="skill-index">0{i+1}</span></div>
      <h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
    </article>)}</div>
  </section>;
}

function Experience() {
  return <section className="section-wrap section-block" id="experience">
    <SectionHeading eyebrow="Work Experience" title={<>Experience with<br/><em>purpose.</em></>} />
    <div className="timeline">{experience.map((job, i) => <article className="timeline-item" key={job.company}>
      <div className="timeline-marker">{String(i+1).padStart(2,"0")}</div>
      <div className="timeline-content">
        <div className="timeline-meta"><span>{job.period}</span><span><MapPin size={13}/>{job.location}</span></div>
        <h3>{job.role}</h3><h4>{job.company}</h4>
        <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
        <p className="editor-note">{job.note}</p>
      </div>
    </article>)}</div>
  </section>;
}

function Projects() {
  return <section className="section-wrap section-block projects-section" id="projects">
    <SectionHeading eyebrow="SELECTED WORK" title={<>Ideas, built into<br/><em>solutions.</em></>} text="A snapshot of the areas I've worked in. Some details are intentionally high-level where work may be confidential."/>
    <div className="projects-grid">{projects.map(project => <article className="project-card" key={project.number}>
      <div className="project-top"><span>{project.type}</span><span>{project.number}</span></div>
      <div className="project-symbol"><Sparkles size={22}/></div>
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="project-detail">{project.detail}</div>
    </article>)}</div>
  </section>;
}

function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert]);

  return <section className="section-wrap section-block cert-section">
    <SectionHeading eyebrow="CONTINUOUS LEARNING (CERTIFICATIONS)" title={<>Learning is part<br/><em>of the work.</em></>} />
    <div className="cert-list">{certifications.map(cert => <button type="button" className="cert-row" key={cert.name} onClick={() => setActiveCert(cert)} aria-label={`View ${cert.name} certificate`}><div className="cert-icon"><Award size={20}/></div><div className="cert-info"><h3>{cert.name}</h3><p>{cert.issuer} · {cert.year}</p></div><ArrowUpRight className="cert-arrow"/></button>)}</div>
    {activeCert && <div className="cert-modal-backdrop" role="dialog" aria-modal="true" aria-label={activeCert.name} onClick={() => setActiveCert(null)}>
      <div className="cert-modal" onClick={e => e.stopPropagation()}>
        <div className="cert-modal-header">
          <div>
            <span className="eyebrow">{activeCert.issuer} · {activeCert.year}</span>
            <h3>{activeCert.name}</h3>
          </div>
          <div className="cert-modal-actions">
            <a className="cert-modal-link" href={activeCert.image} target="_blank" rel="noreferrer">Open full size <ArrowUpRight size={14}/></a>
            <button type="button" className="cert-modal-close" onClick={() => setActiveCert(null)} aria-label="Close certificate preview"><X size={18}/></button>
          </div>
        </div>
        <div className="cert-modal-body">
          <img src={activeCert.image} alt={activeCert.name}/>
        </div>
      </div>
    </div>}
  </section>;
}

function Contact(){ 
  /* Backend contact form state & submit handler commented out for frontend-only mode
  const [form, setForm] = useState({name:"", email:"", message:""});
  const [status, setStatus] = useState({type:"", message:""});
  const [busy, setBusy] = useState(false);
  const update = e => setForm({...form, [e.target.name]: e.target.value});
  async function submit(e) {
    e.preventDefault(); setBusy(true); setStatus({type:"", message:""});
    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message right now.");
      setStatus({type:"success", message:"Thanks for reaching out. Your message has been sent."});
      setForm({name:"", email:"", message:""});
    } catch (err) {
      setStatus({type:"error", message:err.message || "Something went wrong. Please email me directly."});
    } finally { setBusy(false); }
  }
  */
  return <section className="contact-section" id="contact"><div className="section-wrap contact-grid">
    <div className="contact-copy"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's make<br/><em>something matter.</em></h2><p>Have an opportunity, an idea, or simply want to connect? I'd love to hear from you.</p>
      <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={17}/></a>
      <div className="contact-location"><MapPin size={15}/> Based in {profile.location}</div>
    </div>
    {/* Backend contact form commented out for frontend-only mode
    <form className="contact-form" onSubmit={submit}>
      <label>Your name<input name="name" value={form.name} onChange={update} placeholder="What should I call you?" required maxLength="100"/></label>
      <label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required maxLength="254"/></label>
      <label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me a little about it..." rows="4" required maxLength="5000"/></label>
      <button className="button button-dark submit-button" disabled={busy}>{busy ? "Sending..." : "Send message"} <Send size={16}/></button>
      {status.message && <p className={`form-status ${status.type}`} role="status">{status.type === "success" && <CheckCircle2 size={16}/>} {status.message}</p>}
      <p className="form-small">The form requires the Flask API and email settings to be configured.</p>
    </form>
    */}
  </div></section>;
}

function Footer() {
  return <footer className="site-footer section-wrap"><a className="brand" href="#home">AC<span>.</span></a><p>Designed with care. Built to keep growing.</p><div><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a></div><span className="copyright">© {new Date().getFullYear()} Ankana Chowdhury</span></footer>;
}

function App() {
  return <><Header/><main><Hero/><About/><Skills/><Experience/><Projects/><Certifications/><Contact/></main><Footer/></>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
