import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const projects = [
  {
    title: "FoodDel",
    desc: "A full-featured food ordering web app with cart management, menu browsing, and a smooth checkout flow. Built with React for a fast, responsive UI.",
    tech: ["React", "JavaScript", "REST API"," Node.js", "Express.js", "MongoDB", "Stripe", "JWT", "Tailwind CSS"],
    live: "https://food-delivery-7phs.vercel.app/",
    code: "https://github.com/parthjagad09/Food-Delivery",
    // emoji: "🍔",
  },
  {
    title: "Expense Tracker",
    desc: "A personal finance app to log income & expenses, with authentication, dashboards, and clean data visualization to track spending habits.",
    tech: ["React", "Auth", "Tailwind CSS", "Charts", "JavaScript"],
    live: "https://expense-tracker-k3a8.vercel.app/login",
    code: "https://github.com/parthjagad09/expense-tracker",
    // emoji: "💰",
  },
  {
    title: "AI-powered Finance Manager (Spendyx)",
    desc: "An intelligent personal finance dashboard that leverages AI to automatically categorize transactions, analyze spending patterns, and provide smart budgeting recommendations.",
    tech: ["AI Integration", "Next.js", "Prisma", "Clerk Auth", "Generative AI", "Recharts"],
    live: "https://spendyx.vercel.app/",
    code: "https://github.com/parthjagad09/AI-powered-Finance-Manager",
    // emoji: "🤖",
  },
  {
    title: "TinyThinkers",
    desc: "An interactive learning platform designed for young learners with engaging, kid-friendly UI components and educational content.",
    tech: ["HTML", "CSS", "PHP", "MYSQL", "JavaScript", "Web", "UI/UX"],
    live: "",
    code: "https://github.com/parthjagad09/TinyThinkers",
    // emoji: "🧠",
  },
  {
    title: "EPL Dashboard (Power BI)",
    desc: "A comprehensive, interactive data analytics dashboard analyzing English Premier League data (2008–2024). Features intuitive visualizations, dynamic slicers, and performance trends highlighting team strengths, home/away advantages, and match outcomes.",
    tech: ["Power BI", "Data Analytics", "Data Visualization", "DAX"],
    live: "https://app.powerbi.com/links/bYYEtkJhCq?ctid=2145b90d-af2a-43cb-b93b-fa836c9b4b84&pbi_source=linkShare",
    emoji: "",
  },
];
const experiences = [
  {
    role: "Frontend Developer",
    company: "PromoDome Digital, Mumbai, India",
    duration: "Dec 2024 — Feb 2025",
    points: [
      "Developed modern, interactive user interfaces using JavaScript and Vue.js (Composition API, Options API).",
      "Built responsive components using Tailwind CSS and Bootstrap to guarantee a flawless mobile experience.",
      "Managed version control, feature branching, and pull request collaborations seamlessly using Git.",
      "Designed and executed SQL queries alongside managing MongoDB collections to fully support backend data processing in MERN applications.",
      "Applied React and Next.js environments to enhance overall SEO performance and configure server-side rendering."
    ],
    badge: "Internship",
    icon: ""
  }
];
const skills = [
  "React",
  "Vue.js (2 & 3)",
  "Tailwind CSS",
  "JavaScript (ES6+)",
  "Java",
  "MongoDB",
  "SQL",
  "Node.js",
  "Express.js",
  "Stripe API",       // 🚀 Added from resume
  "JWT Auth",
  "HTML5",
  "CSS3",
  "REST APIs",
  "Git & GitHub",
  "Responsive Design",
  "Vite",
  "Power BI",
];
const certifications = [
  {
    title: "Internship Experience Parth Jagad",
    issuer: "",
    link: "/src/Internship Experience Letter Parth Jagad.png",
    img: "/src/Internship Experience Letter Parth Jagad.png", // Replace with your image file name
  },
  {
    title: "Java Web Development",
    issuer: "Udemy",
    link: "https://ude.my/UC-1af306d0-4449-4f8d-b61e-6abd453f1cd1",
    img: "/src/Parth Jagad Udemy Java.png", // Replace with your image file name
  },
  {
    title: "Python Web Development",
    issuer: "Udemy",
    link: "https://ude.my/UC-14863e19-11d8-4272-aa8b-f93476ff3510",
    img: "/src/Parth Jagad Udemy Python.png", // Replace with your image file name
  },
  {
    title: "Parth Jagad Deloitte Certificate",
    issuer: "Deloitte",
    link: "/src/Parth Jagad Deloitte Cert.png",
    img: "/src/Parth Jagad Deloitte Cert.png", // Replace with your image file name
  },
  {
    title: "Parth Jagad Java Script",
    issuer: "Hacker Rank",
    link: "/src/Parth Jagad Java Script.png",
    img: "/src/Parth Jagad Java Script.png", // Replace with your image file name
  },
  {
    title: "AICTE Project Presentation",
    issuer: "AICTE",
    link: "/src/AICTE Parth Jagad.jpg",
    img: "/src/AICTE Parth Jagad.jpg", // Replace with your image file name
  },
];
const education = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Engineering",
    institution: "Shah And Anchor Kutchhi Engineering College",
    duration: "2022 — 2026",
    details: "I am currently pursuing a Bachelor's degree in Computer Engineering at Shah and Anchor Kutchhi Engineering College, Mumbai. I have completed 7 semesters and have a CGPA of 8.72.",
    badge: "Grade: 8.7 CGPA",
    logo: "/src/sakec logo.jpg" // 🚀 Changed from 'img' to 'logo' to match JSX!
  },
  {
    degree: "Higher Secondary Education (HSC)",
    institution: "KJ Somaiya Vidyavihar University",
    duration: "2020 — 2022",
    details: "Completed higher secondary curriculum with a strong focus on technical preparation, physics, and mathematical logic structures.",
    badge: "HSC",
    logo: "/src/kj logo.jpeg" // 🚀 Cleaned up filename space to avoid broken paths
  }
];
// Scroll Animation Hook
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll animations for different sections
  const [heroRef, heroVisible] = useScrollAnimation();
  const [aboutRef, aboutVisible] = useScrollAnimation();
  const [projectsRef, projectsVisible] = useScrollAnimation();
  const [skillsRef, skillsVisible] = useScrollAnimation();
  const [contactRef, contactVisible] = useScrollAnimation();
  const [educationRef, educationVisible] = useScrollAnimation();
  const [expRef, expVisible] = useScrollAnimation();
  const [certRef, certVisible] = useScrollAnimation();
  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="nav">
        <a href="#home" className="logo">
          Parth<span>.</span>Jagad
        </a>
        <nav className={menuOpen ? "links open" : "links"}>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>
            Experience
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Skills
          </a>
          <a href="#certifications" onClick={() => setMenuOpen(false)}>
            Certifications
          </a>
          <a href="#education" onClick={() => setMenuOpen(false)}>
            Education
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </header>

      {/* HERO */}
      <section
        id="home"
        className={`hero ${heroVisible ? "fade-in" : ""}`}
        ref={heroRef}
      >
        <div className="hero-content">
          {/* Profile Photo */}
          <div className="profile-photo-container">
            <div className="profile-photo">
              <img
                src="src\Profile.jpg"
                alt="Parth Jagad"
              />
            </div>
          </div>

          <p className="hello"> Hi, I'm</p>
          <h1>Parth Jagad</h1>
          <h2>Software Engineer | React.js | Node.js | MongoDB | JavaScript | SQL | Java | Rest API | Vue.js | Git | GitHub</h2>
          <p className="tagline">
            I build clean, responsive, and user-friendly web applications.
            Passionate about turning ideas into polished digital experiences.
            <br />
            From seamless client-side interfaces to secure authentication layers and production-ready APIs, I focus on turning complex, end-to-end concepts into polished digital products.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn primary">
              View My Work
            </a>
            <a href="#contact" className="btn ghost">
              Get In Touch
            </a>
            {/* Resume Download */}
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                window.open(
                  "https://drive.google.com/file/d/1EoAjaYjbw_nWpICNMJiRRIII5s4pC-lh/view",
                  "_blank"
                );
              }}
              className="btn secondary"
              title="Download my resume"
            >
              Resume
            </a>
          </div>
          <div className="socials">
            <a
              href="https://github.com/parthjagad09"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/parth-jagad-97664725b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
      {/* EXPERIENCE */}
<section
  id="experience"
  className={`section reveal ${expVisible ? "fade-in" : ""}`}
  ref={expRef}
>
  <h3 className="section-title">Experience</h3>
  <div className="education-timeline">
    {experiences.map((exp, index) => (
      <div className="education-item" key={index}>
        
        {/* Perfectly Aligned Timeline Dot */}
        <div className="education-icon-wrapper">
          <span className="edu-icon">{exp.icon}</span>
        </div>

        {/* Card Content Box */}
        <div className="education-content-box">
          
          {/* Top Row: Optional Company Logo Frame + Header Meta */}
          <div className="edu-header-row">
            {/* If you have a company logo, uncomment this frame. Otherwise, keep it clean! */}
            {/* <div className="edu-logo-container">
              <img src="/src/promodome-logo.png" alt="Company Logo" className="edu-logo-img" />
            </div> 
            */}
            
            <div className="edu-title-details" style={{ width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                <h4>{exp.role}</h4>
                {/* Badge shifted neatly to the far right */}
                <span className="edu-badge" style={{ margin: 0 }}>{exp.badge}</span>
              </div>
              <h5>{exp.company}</h5>
              <span className="edu-timeline-date">{exp.duration}</span>
            </div>
          </div>

          {/* Cleaned & Indented Custom Bullet Points */}
          <ul className="exp-points-list">
            {exp.points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
          
        </div>
      </div>
    ))}
  </div>
</section>
      {/* ABOUT */}
      <section
        id="about"
        className={`section ${aboutVisible ? "fade-in" : ""}`}
        ref={aboutRef}
      >
        <h3 className="section-title">About Me</h3>
        <div className="about">
          <p>
            I'm a passionate frontend developer who loves crafting interactive
            web applications using <strong>React</strong> and{" "}
            <strong>Vue.js</strong>. I focus on writing clean, maintainable code
            and delivering seamless user experiences across all devices.
          </p>
          <p>
            From food-delivery platforms to finance trackers and learning apps,
            I enjoy building products that solve real problems. I'm always
            exploring new tools and best practices to grow as a developer.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className={`section ${projectsVisible ? "fade-in" : ""}`}
        ref={projectsRef}
      >
        <h3 className="section-title">Projects</h3>
        <div className="grid">
          {projects.map((p, index) => (
            <div
              className="card"
              key={p.title}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-emoji">{p.emoji}</div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
              <div className="tags">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="card-links">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn primary sm"
                  >
                    Live Demo
                  </a>
                )}
                {p.code && (<a
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  className="btn ghost sm"
                >
                  Source Code
                </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className={`section ${skillsVisible ? "fade-in" : ""}`}
        ref={skillsRef}
      >
        <h3 className="section-title">Skills &amp; Tech</h3>
        <div className="skills">
          {skills.map((s, index) => (
            <span className="skill" key={s} style={{ animationDelay: `${index * 0.05}s` }}>
              {s}
            </span>
          ))}
        </div>
      </section>
      {/* CERTIFICATIONS */}
      <section id="certifications" className={`section ${certVisible ? "fade-in" : ""}`}
        ref={certRef}>
        <h3 className="section-title">Certifications</h3>
        <div className="grid">
          {certifications.map((cert) => (
            <div className="cert-card" key={cert.title}>
              <div className="cert-img-container">
                <img src={cert.img} alt={cert.title} className="cert-img" />

                {/* Hidden Overlay Frame - Triggered by Cursor Hover */}
                <div className="cert-overlay">
                  <h4>{cert.title}</h4>
                  <p>{cert.issuer}</p>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn primary sm"
                  >
                    View Certificate
                  </a>
                </div>
              </div>
              <div className="cert-info-fallback">
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* EDUCATION */}
      <section
        id="education"
        className={`section reveal ${educationVisible ? "fade-in" : ""}`}
        ref={educationRef}
      >
        <h3 className="section-title">Education</h3>
        <div className="education-timeline">
          {education.map((edu, index) => (
            <div className="education-item" key={index}>
              {/* The Outer Vertical Timeline Node Dot */}
              <div className="education-icon-wrapper">
                <span className="edu-icon">{edu.icon}</span>
              </div>

              {/* Main Card Content Box */}
              <div className="education-content-box">

                {/* Top Row: Logo + Institution Details */}
                <div className="edu-header-row">
                  <div className="edu-logo-container">
                    <img src={edu.logo} alt={`${edu.institution} Logo`} className="edu-logo-img" />
                  </div>
                  <div className="edu-title-details">
                    <h4>{edu.institution}</h4>
                    <h5>{edu.degree}</h5>
                    <span className="edu-timeline-date">{edu.duration}</span>
                  </div>
                </div>

                {/* Middle Row: The Grade/Score Chips */}
                <div className="edu-meta-row">
                  <span className="edu-badge">{edu.badge}</span>
                </div>

                {/* Bottom Row: Core Description Paragraph */}
                <p className="edu-description-text">{edu.details}</p>

              </div>
            </div>
          ))}
        </div>
      </section>
      {/* CONTACT */}
      <section
        id="contact"
        className={`section contact ${contactVisible ? "fade-in" : ""}`}
        ref={contactRef}
      >
        <h3 className="section-title">Let's Connect</h3>
        <p>Open to opportunities and collaborations. Reach me here:</p>
        <div className="contact-links">
          <a
            href="https://github.com/parthjagad09"
            target="_blank"
            rel="noreferrer"
            className="btn primary"
          >
            GitHub
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=jagadparth09@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            Gmail
          </a>

          <a
            href="https://www.linkedin.com/in/parth-jagad-97664725b/"
            target="_blank"
            rel="noreferrer"
            className="btn ghost"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Parth Jagad · Built with React
      </footer>
    </div>
  );
}