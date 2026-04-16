"use client";

import { useEffect, useState } from "react";

export default function Portfolio() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = document.querySelectorAll("section[id]");
      let current = "hero";
      sections.forEach((section) => {
        const el = section as HTMLElement;
        if (window.scrollY >= el.offsetTop - 200) current = el.id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
            const el = bar as HTMLElement;
            el.style.width = el.dataset.width || "0%";
          });
        }
      }),
      { threshold: 0.2 }
    );
    document.querySelectorAll(".skills-grid").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#certifications", label: "Certifications" },
    { href: "#contact", label: "Contact" },
  ];

  const handleNavClick = () => setNavOpen(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await fetch("https://formsubmit.co/ajax/waqasakram.queries@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          service: formData.get("service"),
          message: formData.get("message"),
          _subject: `Portfolio Meeting Request from ${formData.get("name")}`,
        }),
      });
      setFormSubmitted(true);
      form.reset();
      setTimeout(() => setFormSubmitted(false), 5000);
    } catch {
      // Fallback to mailto
      const name = formData.get("name");
      const email = formData.get("email");
      const subject = formData.get("subject");
      const service = formData.get("service");
      const message = formData.get("message");
      window.open(
        `mailto:waqasakram.queries@gmail.com?subject=${encodeURIComponent(String(subject || "Meeting Request"))}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`)}`,
        "_blank"
      );
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <>
      {/* NAV */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`} id="nav">
        <a href="#hero" className="nav-logo">MW.</a>
        <ul className={`nav-links ${navOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={activeSection === link.href.slice(1) ? "active" : ""} onClick={handleNavClick}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button className={`nav-toggle ${navOpen ? "open" : ""}`} onClick={() => setNavOpen(!navOpen)} aria-label="Toggle navigation">
          <span></span><span></span><span></span>
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-bg"><div className="hero-grid"></div></div>
        <div className="hero-content">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/waqas.jpeg" alt="Muhammad Waqas" className="hero-avatar animate-fade-in-up" />
          <div className="hero-badge animate-fade-in-up delay-100">
            <span className="pulse-dot"></span>
            Available for Projects &amp; Consulting
          </div>
          <h1 className="animate-fade-in-up delay-200">
            Hi, I&apos;m <span className="gradient-text">Muhammad Waqas</span>
          </h1>
          <p className="hero-tagline animate-fade-in-up delay-300">
            Full Stack &amp; Zoho ONE Developer · Manager &amp; Technical Team Lead
            — Building enterprise solutions that streamline operations and drive growth.
          </p>
          <div className="hero-cta animate-fade-in-up delay-400">
            <a href="#contact" className="btn btn-primary">
              <i className="fa-solid fa-calendar-check"></i> Book a Meeting
            </a>
            <a href="#projects" className="btn btn-outline">
              <i className="fa-solid fa-briefcase"></i> View Projects
            </a>
            <a
              href="https://wa.me/923070432370"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <i className="fa-brands fa-whatsapp"></i> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="reveal">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Turning Ideas into Solutions</h2>
        </div>
        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I am an experienced <strong>Full Stack &amp; Zoho ONE Developer</strong> with
              extensive expertise across the Zoho ecosystem, including Zoho ONE Suite, Zoho CRM,
              Zoho Creator, Zoho Flow, Zoho Desk, Zoho Recruit, Zoho Projects, Zoho Analytics,
              Zoho Books / Inventory, Zoho Forms, REST API, Automation &amp; Integration, and
              Deluge Script.
            </p>
            <p>
              My proficiency in <strong>HTML5, CSS3, JavaScript (ES6), MERN Stack, MySQL, C++,
              and Python</strong> enables me to design and deliver customized solutions,
              ensuring optimal utilization and seamless functionality across Zoho applications
              and full-stack web development.
            </p>
            <p>
              Currently serving as a <strong>Manager &amp; Technical Team Lead</strong> at
              Hallek Technology (Zoho Premium Partner, KSA), leading a team of six professionals
              to deliver end-to-end Zoho CRM and sales management solutions.
            </p>
          </div>
          <div className="about-stats reveal">
            <div className="stat-card">
              <div className="stat-value">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">20+</div>
              <div className="stat-label">Zoho Apps Mastered</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">50+</div>
              <div className="stat-label">Projects Delivered</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">6</div>
              <div className="stat-label">Team Members Led</div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="reveal">
          <span className="section-label">Career Journey</span>
          <h2 className="section-title">Work Experience</h2>
        </div>
        <div className="timeline">
          <div className="timeline-item reveal">
            <div className="timeline-date">July 2025 — Present</div>
            <div className="timeline-role">Manager &amp; Technical Team Lead</div>
            <div className="timeline-company"><i className="fa-solid fa-building"></i>Hallek Technology (Zoho Premium Partner), KSA</div>
            <div className="timeline-desc">
              Leading a team of six professionals to deliver end-to-end Zoho CRM and sales
              management solutions. Managing the complete project lifecycle — from gathering
              client requirements and designing process flows to development, implementation,
              and post-deployment support.
            </div>
          </div>
          <div className="timeline-item reveal">
            <div className="timeline-date">Nov 2024 — June 2025</div>
            <div className="timeline-role">Zoho Consultant &amp; Implementer</div>
            <div className="timeline-company"><i className="fa-solid fa-building"></i>HM Corporate Services, UAE</div>
            <div className="timeline-desc">
              Led the implementation of the Zoho Enterprise suite including Zoho CRM, Books,
              Creator, Projects, Analytics, Recruit, Sign, Writer, and Forms. Ensured seamless
              integration with third-party platforms like WhatsApp and embedded Zoho Forms into
              the company website.
            </div>
          </div>
          <div className="timeline-item reveal">
            <div className="timeline-date">Oct 2023 — June 2025</div>
            <div className="timeline-role">Senior Zoho ONE Developer</div>
            <div className="timeline-company"><i className="fa-solid fa-building"></i>Xpertprime, Pakistan (On-Site, Lahore)</div>
            <div className="timeline-desc">
              Began as a Zoho Intern and advanced to Senior Developer. Worked with diverse
              clients — gathering requirements and translating them into customized Zoho ONE
              solutions across CRM, Creator, Books, Projects, and Forms.
            </div>
          </div>
          <div className="timeline-item reveal">
            <div className="timeline-date">Aug 2024 — Oct 2024</div>
            <div className="timeline-role">Zoho ONE Developer (Part Time)</div>
            <div className="timeline-company"><i className="fa-solid fa-building"></i>Xperts Arena (Zoho Partner), Multan</div>
            <div className="timeline-desc">
              Developed and implemented customized solutions across Zoho CRM, Creator, Books,
              and Desk, ensuring seamless integration with existing business systems.
            </div>
          </div>
          <div className="timeline-item reveal">
            <div className="timeline-date">July 2023 — Sep 2023</div>
            <div className="timeline-role">MERN Stack Training</div>
            <div className="timeline-company"><i className="fa-solid fa-graduation-cap"></i>Knowledge Stream, Lahore</div>
            <div className="timeline-desc">
              Completed comprehensive two-month MERN Stack training — HTML5, CSS3, JavaScript (ES6),
              SQL, MongoDB, Express.js, React, and Node.js.
            </div>
          </div>
          <div className="timeline-item reveal">
            <div className="timeline-date">June 2021 — Dec 2021</div>
            <div className="timeline-role">Advance Networking Workshop</div>
            <div className="timeline-company"><i className="fa-solid fa-graduation-cap"></i>CORVIT, Lahore</div>
            <div className="timeline-desc">
              Completed six-month advanced networking training — networks, switching,
              routing, internet protocols, LAN, and WAN.
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="reveal">
          <span className="section-label">Expertise</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </div>
        <div className="skills-grid">
          <div className="skill-category reveal">
            <div className="skill-category-header">
              <div className="skill-category-icon"><i className="fa-solid fa-cloud"></i></div>
              <h3 className="skill-category-title">Zoho Ecosystem</h3>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>Zoho ONE Suite</span><span>95%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="95%" style={{ width: 0 }}></div></div>
              </div>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>Deluge Script</span><span>92%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="92%" style={{ width: 0 }}></div></div>
              </div>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>REST API Integration</span><span>90%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="90%" style={{ width: 0 }}></div></div>
              </div>
            </div>
            <div className="skill-tags">
              {["Zoho CRM","Creator","Books","Inventory","Analytics","Projects","Flow","Desk","Recruit","Sign","Writer","WorkDrive","Forms"].map(s=>(
                <span className="skill-tag" key={s}>{s}</span>
              ))}
            </div>
          </div>

          <div className="skill-category reveal">
            <div className="skill-category-header">
              <div className="skill-category-icon"><i className="fa-solid fa-code"></i></div>
              <h3 className="skill-category-title">Web Development</h3>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>JavaScript (ES6)</span><span>88%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="88%" style={{ width: 0 }}></div></div>
              </div>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>MERN Stack</span><span>82%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="82%" style={{ width: 0 }}></div></div>
              </div>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>HTML5 / CSS3</span><span>90%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="90%" style={{ width: 0 }}></div></div>
              </div>
            </div>
            <div className="skill-tags">
              {["React","Node.js","Express.js","MongoDB","MySQL","HTML5","CSS3"].map(s=>(
                <span className="skill-tag" key={s}>{s}</span>
              ))}
            </div>
          </div>

          <div className="skill-category reveal">
            <div className="skill-category-header">
              <div className="skill-category-icon"><i className="fa-solid fa-terminal"></i></div>
              <h3 className="skill-category-title">Languages &amp; Tools</h3>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>Python</span><span>78%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="78%" style={{ width: 0 }}></div></div>
              </div>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>C++</span><span>72%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="72%" style={{ width: 0 }}></div></div>
              </div>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span>Automation &amp; AI Tools</span><span>85%</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="85%" style={{ width: 0 }}></div></div>
              </div>
            </div>
            <div className="skill-tags">
              {["Python","C++","make.com","n8n","ChatGPT","Gemini","Claude","Replit"].map(s=>(
                <span className="skill-tag" key={s}>{s}</span>
              ))}
            </div>
          </div>

          <div className="skill-category reveal">
            <div className="skill-category-header">
              <div className="skill-category-icon"><i className="fa-solid fa-users"></i></div>
              <h3 className="skill-category-title">Soft Skills</h3>
            </div>
            <div className="skill-tags" style={{ marginTop: "0.5rem" }}>
              {["Team Leadership","Project Management","Client Communication","Time Management","Presentation Skills","Collaboration","Problem Solving"].map(s=>(
                <span className="skill-tag" key={s}>{s}</span>
              ))}
            </div>
            <div style={{ marginTop: "1.2rem" }}>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span><i className="fa-solid fa-globe" style={{ marginRight: 6 }}></i>English</span><span>Professional</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="85%" style={{ width: 0 }}></div></div>
              </div>
              <div className="skill-bar-container">
                <div className="skill-bar-label"><span><i className="fa-solid fa-globe" style={{ marginRight: 6 }}></i>Urdu</span><span>Native</span></div>
                <div className="skill-bar"><div className="skill-bar-fill" data-width="100%" style={{ width: 0 }}></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="reveal">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">End-to-end Zoho integrations and automation solutions delivered for clients worldwide.</p>
        </div>
        <div className="projects-grid">
          {[
            { icon: "fa-arrows-rotate", title: "Zoho Forms → CRM → Square → Books Integration", desc: "Built a seamless pipeline connecting Zoho Forms submissions to Zoho CRM, processing payments via Square, and syncing financial data to Zoho Books for automated invoicing.", tags: ["Zoho Forms","Zoho CRM","Square","Zoho Books","Deluge"], link: "https://www.loom.com/share/ff31481d73fd42f1a15de4b0947de154" },
            { icon: "fa-bullhorn", title: "Zoho CRM & Meta Ads / Google Integration", desc: "Integrated Meta and Google Ads with Zoho CRM to automatically capture leads, track ad performance, and manage campaigns directly from the CRM.", tags: ["Zoho CRM","Meta Ads","Google Ads","REST API"], link: "https://www.loom.com/share/f36666a4524945e49db6f72cbea8bc31" },
            { icon: "fa-ticket", title: "Zoho Desk ↔ Zoho Projects Two-Way Sync", desc: "Developed bi-directional integration between Zoho Desk tickets and Zoho Projects tasks using Deluge, ensuring real-time status sync between support and dev teams.", tags: ["Zoho Desk","Zoho Projects","Deluge","Automation"], link: "https://www.loom.com/share/af34d98f9c3b44ad867f1b1f4975b973" },
            { icon: "fa-book", title: "QuickBooks to Zoho Books Migration", desc: "Managed full data migration from QuickBooks to Zoho Books — transferring customers, invoices, bills, and chart of accounts with zero business downtime.", tags: ["QuickBooks","Zoho Books","Migration","REST API"], link: "https://drive.google.com/drive/folders/1ylwxxJpxuVCoaqQ8XFEokH99I2eGHgXi" },
            { icon: "fa-calendar-check", title: "Calendly → Zoho CRM, Slack & Email", desc: "Automated workflow connecting Calendly bookings to Zoho CRM lead creation, with real-time Slack notifications and personalized client email confirmations.", tags: ["Calendly","Zoho CRM","Slack","Zoho Flow"], link: "https://info-zohodeveloper.nimbusweb.me/share/11944871/b5so87watbwa9a9tl06b" },
            { icon: "fa-comments", title: "WhatsApp & Zoho CRM Integration", desc: "Integrated WhatsApp Business API with Zoho CRM for automated messaging, lead capture, and embedded Zoho Forms on company websites for client onboarding.", tags: ["WhatsApp API","Zoho CRM","Zoho Forms","Integration"], link: "" },
            { icon: "fa-diagram-project", title: "Zoho CRM Blueprint Automation", desc: "Designed and implemented advanced CRM Blueprint workflows to enforce standardized sales processes, automate stage transitions, and ensure data integrity across complex deal pipelines.", tags: ["Zoho CRM","Blueprint","Automation","Deluge","Workflow"], links: ["https://drive.google.com/file/d/1Ws8UfJL0FR85d5ti4ne1MXVCem-LDDLW/view", "https://drive.google.com/file/d/1BVTrB47erypG3tevi1U9Fv6BbNUBEiuiX/view?usp=sharing", "https://drive.google.com/file/d/1e-U-ZKXqRBeIsPXhBG3R6JB_sFbp_lhW/view?usp=sharing"], link: "https://drive.google.com/file/d/1Ws8UfJL0FR85d5ti4ne1MXVCem-LDDLW/view" },
            { icon: "fa-window-restore", title: "Zoho Creator Embed in Zoho Projects", desc: "Embedded Zoho Creator applications as custom Web Tabs inside Zoho Projects, enabling project teams to access tailored forms, dashboards, and automation directly within their project workspace.", tags: ["Zoho Creator","Zoho Projects","Web Tab","Embed","Automation"], link: "https://drive.google.com/file/d/1PqgOdFEqmhPigr4Vdxt8VmL5be-IKsSR/view" },
          ].map((p, i) => (
            <div className="project-card reveal" key={i}>
              <div className="project-card-header">
                <div className="project-card-icon">
                  <i className={`fa-solid ${p.icon}`}></i>
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-demo-link">
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                )}
              </div>
              <div className="project-card-body">
                <h3 className="project-card-title">{p.title}</h3>
                <p className="project-card-desc">{p.desc}</p>
                <div className="project-card-tags">
                  {p.tags.map(t => <span key={t}>{t}</span>)}
                </div>
                {p.link && (
                  <div className="project-card-actions">
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-view-btn">
                      <i className="fa-solid fa-play-circle"></i> View Demo
                    </a>
                    {/* @ts-expect-error - links is optional */}
                    {p.links && p.links.length > 1 && (
                      <div className="project-extra-links">
                        {/* @ts-expect-error - links is optional */}
                        {p.links.slice(1).map((lnk: string, j: number) => (
                          <a key={j} href={lnk} target="_blank" rel="noopener noreferrer" className="project-extra-link">
                            <i className="fa-solid fa-video"></i> Video {j + 2}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <div className="reveal">
          <span className="section-label">Education</span>
          <h2 className="section-title">Academic Background</h2>
        </div>
        <div className="education-grid">
          <div className="education-card reveal">
            <div className="education-icon"><i className="fa-solid fa-graduation-cap"></i></div>
            <div className="education-degree">Bachelors of Computer Science</div>
            <div className="education-school">University of Central Punjab, Lahore</div>
            <div className="education-date">Oct 2018 — July 2023</div>
          </div>
          <div className="education-card reveal">
            <div className="education-icon"><i className="fa-solid fa-flask"></i></div>
            <div className="education-degree">Intermediate F.Sc (Pre-Engineering)</div>
            <div className="education-school">M.A.O College, Lahore</div>
            <div className="education-date">Oct 2015 — Sept 2017</div>
          </div>
          <div className="education-card reveal">
            <div className="education-icon"><i className="fa-solid fa-school"></i></div>
            <div className="education-degree">Matriculation — Science</div>
            <div className="education-school">G.O.V.T High School, Lahore</div>
            <div className="education-date">Oct 2013 — July 2015</div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications">
        <div className="reveal">
          <span className="section-label">Certifications</span>
          <h2 className="section-title">Professional Credentials</h2>
          <p className="section-subtitle">Industry-recognized certifications validating deep expertise across enterprise platforms.</p>
        </div>
        <div className="certifications-grid">
          <div className="cert-card reveal">
            <div className="cert-card-glow"></div>
            <div className="cert-card-inner">
              <div className="cert-badge">
                <div className="cert-badge-ring">
                  <i className="fa-solid fa-certificate"></i>
                </div>
                <div className="cert-badge-shine"></div>
              </div>
              <div className="cert-details">
                <div className="cert-issuer">
                  <i className="fa-solid fa-cloud" style={{ marginRight: 6 }}></i>
                  Zoho Corporation
                </div>
                <h3 className="cert-name">Zoho Creator — Certified Developer</h3>
                <p className="cert-desc">
                  Validated proficiency in building custom applications using Zoho Creator,
                  including Deluge scripting, workflow automation, API integrations, and
                  enterprise-grade form &amp; report design.
                </p>
                <div className="cert-meta">
                  <span className="cert-meta-item">
                    <i className="fa-solid fa-check-circle"></i> Verified
                  </span>
                  <span className="cert-meta-item">
                    <i className="fa-solid fa-award"></i> Professional Level
                  </span>
                </div>
                <div className="cert-actions">
                  <a
                    href="/Zoho Creator - Certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <i className="fa-solid fa-eye"></i> View Certificate
                  </a>
                  <a
                    href="/Zoho Creator - Certificate.pdf"
                    download
                    className="btn btn-outline btn-sm"
                  >
                    <i className="fa-solid fa-download"></i> Download PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="reveal">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <p className="section-subtitle">
            Have a project in mind or need Zoho consulting? Book a meeting and let&apos;s discuss your goals.
          </p>
        </div>
        <div className="contact-wrapper">
          <div className="contact-info reveal">
            <div className="contact-item">
              <div className="contact-item-icon"><i className="fa-solid fa-envelope"></i></div>
              <div className="contact-item-text">
                <h4>Email</h4>
                <a href="mailto:waqasakram.queries@gmail.com">waqasakram.queries@gmail.com</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon"><i className="fa-solid fa-phone"></i></div>
              <div className="contact-item-text">
                <h4>Phone</h4>
                <a href="tel:+923130164385">+92 313 0164385</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon whatsapp"><i className="fa-brands fa-whatsapp"></i></div>
              <div className="contact-item-text">
                <h4>WhatsApp</h4>
                <a href="https://wa.me/923070432370" target="_blank" rel="noopener noreferrer">+92 307 0432370</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon"><i className="fa-solid fa-location-dot"></i></div>
              <div className="contact-item-text">
                <h4>Location</h4>
                <p>Lahore, Pakistan</p>
              </div>
            </div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/muhammadwaqas44" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="https://wa.me/923070432370" target="_blank" rel="noopener noreferrer" className="social-link whatsapp" aria-label="WhatsApp">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="mailto:waqasakram.queries@gmail.com" className="social-link" aria-label="Email">
                <i className="fa-solid fa-envelope"></i>
              </a>
              <a href="tel:+923130164385" className="social-link" aria-label="Phone">
                <i className="fa-solid fa-phone"></i>
              </a>
            </div>
          </div>

          <div className="meeting-form reveal">
            <h3 className="meeting-form-title">
              <i className="fa-solid fa-calendar-check" style={{ marginRight: 8, color: "var(--neon-light)" }}></i>
              Book a Meeting
            </h3>
            <p className="meeting-form-subtitle">Fill in the details and I&apos;ll get back to you within 24 hours.</p>

            {formSubmitted && (
              <div className="form-success">
                <i className="fa-solid fa-circle-check"></i>
                Message sent successfully! I&apos;ll get back to you soon.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input type="text" id="contact-name" name="name" placeholder="Muhammad Ali" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Your Email *</label>
                  <input type="email" id="contact-email" name="email" placeholder="your@email.com" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-subject">Subject *</label>
                  <input type="text" id="contact-subject" name="subject" placeholder="Project Discussion" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-service">Service Needed</label>
                  <select id="contact-service" name="service">
                    <option value="">Select a service...</option>
                    <option value="Zoho CRM Implementation">Zoho CRM Implementation</option>
                    <option value="Zoho ONE Setup">Zoho ONE Setup</option>
                    <option value="API Integration">API Integration</option>
                    <option value="Custom Development">Custom Development</option>
                    <option value="Data Migration">Data Migration</option>
                    <option value="Web Development">Web Development (MERN)</option>
                    <option value="Consulting">Consulting &amp; Strategy</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message *</label>
                <textarea id="contact-message" name="message" placeholder="Tell me about your project, timeline, and what you need help with..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} disabled={formLoading}>
                {formLoading ? (
                  <><i className="fa-solid fa-spinner fa-spin"></i> Sending...</>
                ) : (
                  <><i className="fa-solid fa-paper-plane"></i> Send Meeting Request</>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Muhammad Waqas. Built with <span className="heart">♥</span> and Next.js</p>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/923070432370"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp"></i>
        <span className="whatsapp-float-tooltip">Chat with me</span>
      </a>
    </>
  );
}
