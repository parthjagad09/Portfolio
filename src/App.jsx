import React, { useState, useEffect, useRef } from "react";
import "./App.css";
import profileImg from './Profile.jpg';
import sakecLogo from './sakec-logo.jpg';
import kjLogo from './kj-logo.jpeg';
import internshipCert from './Internship Experience Letter Parth Jagad.png';
import javaCert from './Parth Jagad Udemy Java.png';
import pythonCert from './Parth Jagad Udemy Python.png';
import deloitteCert from './Parth Jagad Deloitte Cert.png';
import jsCert from './Parth Jagad Java Script.png';
import aicteCert from './AICTE Parth Jagad.jpg';
const projects = [
  {
    title: "FoodDel",
    desc: "A full-featured food ordering web app with cart management, menu browsing, and a smooth checkout flow. Built with React for a fast, responsive UI.",
    tech: ["React", "JavaScript", "REST API"," Node.js", "Express.js", "MongoDB", "Stripe", "JWT", "Tailwind CSS","Github"],
    live: "https://food-delivery-7phs.vercel.app/",
    code: "https://github.com/parthjagad09/Food-Delivery",
  },
  {
    title: "MedScan AI",
    desc: "An AI-powered medical image diagnosis platform for Chest X-rays, Brain MRI, and Bone X-rays. Features deep learning-based predictions, Grad-CAM visual explainability, secure patient authentication, scan history, dashboard analytics, and downloadable PDF diagnostic reports.",
    tech: ["React", "TypeScript", "JavaScript", "Python", "FastAPI", "REST API", "TensorFlow", "Keras", "PyTorch", "Scikit-learn", "NumPy", "Pillow", "Supabase", "PostgreSQL", "Tailwind CSS", "Vite", "GitHub"],
    live: "",
    code: "https://github.com/parthjagad09/MedScan",
},
  {
    title: "Expense Tracker",
    desc: "A personal finance app to log income & expenses, with authentication, dashboards, and clean data visualization to track spending habits.",
    tech: ["React", "Auth", "Tailwind CSS","Express.js","MongoDB", "Charts", "JavaScript","Node.js","REST API"],
    live: "https://expense-tracker-k3a8.vercel.app/login",
    code: "https://github.com/parthjagad09/expense-tracker",
  },
  {
  title: "Footy Vision",
  desc: "A full-stack football platform where users can explore player stats, European league data, and transfer news, create their own starting XI lineup, and get football predictions and insights through an interactive chatbot.",
  tech: [
  "React",
  "Tailwind CSS",
  "Express.js",
  "Node.js",
  "Git",
  "Vue.js",
  "REST API",
  "JavaScript",
  "MongoDB"
],
  live: "https://footy-vision.vercel.app/",
  code: "https://github.com/parthjagad09/Footy-Vision",
},
  {
    title: "AI-powered Finance Manager (Spendyx)",
    desc: "An intelligent personal finance dashboard that leverages AI to automatically categorize transactions, analyze spending patterns, and provide smart budgeting recommendations.",
    tech: ["AI Integration", "Next.js", "Prisma", "Clerk Auth", "Generative AI", "Recharts"],
    live: "https://spendyx.vercel.app/",
    code: "https://github.com/parthjagad09/AI-powered-Finance-Manager",
  },
  {
    title: "TinyThinkers",
    desc: "An interactive learning platform designed for young learners with engaging, kid-friendly UI components and educational content.",
    tech: ["HTML", "CSS", "PHP", "MYSQL", "JavaScript", "Web", "UI/UX"],
    live: "",
    code: "https://github.com/parthjagad09/TinyThinkers",
  },
  {
    title: "EPL Dashboard (Power BI)",
    desc: "A comprehensive, interactive data analytics dashboard analyzing English Premier League data (2008–2024). Features intuitive visualizations, dynamic slicers, and performance trends highlighting team strengths, home/away advantages, and match outcomes.",
    tech: ["Power BI", "Data Analytics", "Data Visualization", "DAX"],
    live: "https://app.powerbi.com/links/bYYEtkJhCq?ctid=2145b90d-af2a-43cb-b93b-fa836c9b4b84&pbi_source=linkShare",
  },
];
const experiences = [
  {
    role: "Frontend Developer Intern",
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
    // Programming Languages
    "Python",
    "Java",
    "JavaScript (ES6+)",
    "TypeScript",
    "SQL",
    "HTML5",
    "CSS3",

    // Frontend Development
    "React.js",
    "Next.js",
    "Vue.js (2 & 3)",
    "Tailwind CSS",
    "Bootstrap",
    "Responsive Design",
    "Vite",

    // Backend Development
    "Node.js",
    "Express.js",
    "Flask",
    "FastAPI",
    "REST APIs",
    "JWT Authentication",
    "Stripe API",

    // Databases
    "MongoDB",
    "MySQL",
    "Supabase",
    "PostgreSQL",

    // AI & Machine Learning
    "Machine Learning",
    "Deep Learning",
    "TensorFlow",
    "Keras",
    "PyTorch",
    "Scikit-learn",
    "LangChain",
    "LangGraph",
    "Anomaly Detection",
    "Model Training",
    "Model Evaluation",
    "Grad-CAM",

    // Data Science & Analytics
    "Pandas",
    "NumPy",
    "Data Preprocessing",
    "Data Cleaning",
    "EDA",
    "Data Modeling",
    "Data Visualization",
    "Power BI",
    "Matplotlib",
    "Seaborn",
    "Microsoft Excel",

    // Tools & Others
    "Git",
    "GitHub",
    "SQLAlchemy",
    "API Integration"
];
const certifications = [
  {
    title: "Internship Experience Parth Jagad",
    issuer: "",
    link: internshipCert,
    img: internshipCert,
  },
  {
    title: "Java Web Development",
    issuer: "Udemy",
    link: javaCert,
    img: javaCert,
  },
  {
    title: "Python Web Development",
    issuer: "Udemy",
    link: pythonCert,
    img: pythonCert,
  },
  {
    title: "Parth Jagad Deloitte Certificate",
    issuer: "Deloitte",
    link: deloitteCert,
    img: deloitteCert,
  },
  {
    title: "Parth Jagad Java Script",
    issuer: "Hacker Rank",
    link: jsCert,
    img: jsCert,
  },
  {
    title: "AICTE Project Presentation",
    issuer: "AICTE",
    link: aicteCert,
    img: aicteCert, 
  },
];
const education = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Engineering",
    institution: "Shah And Anchor Kutchhi Engineering College",
    duration: "2022 — 2026",
    details: "I am currently pursuing a Bachelor's degree in Computer Engineering at Shah and Anchor Kutchhi Engineering College, Mumbai. I have completed 7 semesters and have a CGPA of 8.72.",
    badge: "Grade: 8.7 CGPA",
    logo: sakecLogo 
  },
  {
    degree: "Higher Secondary Education (HSC)",
    institution: "KJ Somaiya Vidyavihar University",
    duration: "2020 — 2022",
    details: "Completed higher secondary curriculum with a strong focus on technical preparation, physics, and mathematical logic structures.",
    badge: "HSC",
    logo: kjLogo 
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
          <div className="profile-photo-container">
            <div className="profile-photo">
              <img src={profileImg} alt="Profile" />
            </div>
          </div>

          <p className="hello"> Hi, I'm</p>
          <h1>Parth Jagad</h1>
          <h2>Software Engineer | React.js | Node.js | MongoDB | JavaScript | SQL | Java | Rest API | Vue.js | Git | GitHub</h2>
          <div className="hero-btns">
            <a href="#projects" className="btn primary">
              View My Work
            </a>
            <a href="#contact" className="btn ghost">
              Get In Touch
            </a>
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                window.open(
                  "https://drive.google.com/file/d/1pSe7UE8w91ek2QfdoJcGNxvJMiqp2t1j/view?usp=sharing",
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
      
      {/* ABOUT */}
      <section
        id="about"
        className={`section ${aboutVisible ? "fade-in" : ""}`}
        ref={aboutRef}
      >
        <h3 className="section-title">About Me</h3>
        <div className="about">
          <p>
          Full-Stack Developer who loves bridging the gap between clean user interfaces and robust backend logic. My technical toolkit includes <strong>React, Vue.js, and the MERN stack</strong>—skills I’ve deployed both in industry roles at PromoDome Digital and in building full-scale applications like a Stripe-integrated food delivery platform.


          Driven by problem-solving and backed by solid Java/DSA fundamentals, I build web solutions that scale smoothly. I focus on writing clean, maintainable code and delivering seamless user experiences across all devices.

          From food-delivery platforms to finance trackers & learning apps, I enjoy building products that solve real problems. I'm always exploring new technologies & best practices to grow as a developer.

          Off the clock, I’m a massive football fan and player, always channeling the game’s competitive drive and strategic teamwork into my development process.
          </p>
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