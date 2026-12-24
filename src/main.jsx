import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import './styles.css';

const experience = [
  {
    year: '2026', number: '01', date: 'SEP 2026 — PRESENT',
    role: 'Tech Fellow · Web Development 101', org: 'CodePath',
    bullets: ['Guide students through foundational web development concepts with hands-on coding exercises.', 'Facilitate breakout sessions, helping students debug code and reinforce programming fundamentals.', 'Collaborate with the instructional team to identify student needs and support an engaging learning environment.'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Technical Mentorship']
  },
  {
    year: '2026', number: '02', date: 'AUG 2026 — DEC 2026',
    role: 'AI/ML Industry Project', org: 'Break Through Tech AI Studio × Global Financial Services Firm',
    eyebrow: 'INDUSTRY COLLABORATION · GLOBAL FINANCIAL SERVICES',
    bullets: ['Developed a machine-learning recommendation engine using 38,504 U.S.-based Kickstarter campaign records.', 'Analyzed funding goals, campaign duration, reward levels, categories, and location through exploratory analysis and feature engineering.', 'Built and evaluated five classification models, achieving up to 81.6% accuracy and 0.898 ROC-AUC.', 'Assessed feature contributions and campaign updates, identifying an approximately 11.6-point accuracy improvement and translating findings into practical recommendations.'],
    tags: ['Python', 'Machine Learning', 'Feature Engineering', 'XGBoost']
  },
  {
    year: '2026', number: '03', date: 'JUN 2026 — SEP 2026',
    role: 'Undergraduate Research Assistant', org: 'FIU · Interactive Experience Design (IXD) Lab',
    bullets: ['Designed usability study protocols, participant tasks, interview guides, and evaluation methods for an AI-powered Reflective Tutor.', 'Synthesized qualitative findings to identify usability issues, learning barriers, and opportunities for improvement.', 'Collaborated with faculty researchers and interdisciplinary teammates to refine the experience around student needs.'],
    tags: ['UX Research', 'Usability Testing', 'Research Design']
  },
  {
    year: '2026', number: '04', date: 'MAY 2026 — PRESENT',
    role: 'Computer Science & IT Tutor (STARS)', org: 'Florida International University · College of Engineering & Computing',
    bullets: ['Provide academic tutoring and technical guidance to 35+ undergraduates across seven Computer Science and IT courses.', 'Help students debug assignments and apply concepts across programming, networking, operating systems, and digital forensics.', 'Break down complex technical topics into clear explanations that strengthen independent problem-solving.'],
    tags: ['Java', 'Python', 'Technical Communication', 'Troubleshooting']
  },
  {
    year: '2026', number: '05', date: 'MAY 2026 — PRESENT',
    role: 'AI/ML Fellow', org: 'Break Through Tech · Cornell Tech',
    bullets: ['Selected for a competitive AI/ML fellowship led by Cornell Tech.', 'Applied the end-to-end machine-learning lifecycle across six or more hands-on labs, building and evaluating predictive models.', 'Collaborated with peers, teaching assistants, and industry mentors on applied machine-learning work.'],
    tags: ['Python', 'Predictive Modeling', 'Machine Learning']
  },
  {
    year: '2025', number: '06', date: 'DEC 2025 — MAY 2026',
    role: 'Web Developer', org: 'Florida International University · Human-Computer Interaction Lab',
    bullets: ['Developed a responsive website for FIU’s Human-Computer Interaction initiative, bringing research resources into one centralized experience.', 'Structured information architecture to improve navigation, content organization, and discoverability.', 'Built accessible, intuitive frontend interfaces and a maintainable foundation for future expansion.'],
    tags: ['React', 'HTML', 'CSS', 'JavaScript']
  },
];

const projects = [
  {
    n: '01', name: 'America Through Time', category: 'Web', type: 'WEB APPLICATION',
    desc: 'An interactive history exploration app that helps users discover American places, landmarks, people, and everyday life through searchable encyclopedia content, era filters, and curated topics.',
    stack: ['Python', 'Flask', 'Wikipedia API'],
    link: 'https://github.com/Zainu04/america-through-time'
  },
  {
    n: '02', name: 'Pursuit · Job Application Tracker', category: 'Systems', type: 'FULL-STACK · DATABASE',
    desc: 'A centralized job-search management platform for organizing companies, job listings, applications, and professional contacts, with CRUD workflows, dashboard metrics, and skill matching.',
    stack: ['Python', 'Flask', 'MySQL'],
    link: 'https://github.com/Zainu04/job-application-tracker'
  },
  {
    n: '03', name: 'JourneyOne · IAM Platform', category: 'Systems', type: 'FULL-STACK · IAM',
    desc: 'An employee onboarding and offboarding platform for HR and IT teams, with role-based workspaces, access workflows, audit logs, notifications, reporting, and PostgreSQL persistence.',
    stack: ['React', 'Express', 'PostgreSQL', 'JWT'],
    link: 'https://github.com/Zainu04/IAM-Platform'
  },
  {
    n: '04', name: 'Roamly', category: 'Web', type: 'WEB APPLICATION',
    desc: 'A travel community platform where users share travel stories, discover destinations, upvote posts, comment, and explore content through category filters and sorting.',
    stack: ['React', 'JavaScript', 'CSS'],
    link: 'https://github.com/Zainu04/roamly'
  },
  {
    n: '05', name: 'Delightful Cupcakes Customizer', category: 'Web', type: 'FULL-STACK · INTERACTIVE',
    desc: 'A cupcake customization experience with live previews and dynamic pricing, allowing users to save, edit, and manage creations with validation and database persistence.',
    stack: ['React', 'PostgreSQL', 'Express'],
    link: 'https://github.com/Zainu04/delightful-cupcakes-customizer'
  },
  {
    n: '06', name: 'Travel Bucket List', category: 'Web', type: 'WEB APPLICATION',
    desc: 'A destination discovery app featuring travel inspiration, estimated costs, ideal seasons, must-do activities, local food recommendations, and practical travel tips.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PostgreSQL'],
    link: 'https://github.com/Zainu04/travel-bucket-list'
  },
  {
    n: '07', name: 'Networking Fundamentals Flashcards', category: 'Web', type: 'INTERACTIVE LEARNING TOOL',
    desc: 'An interactive study app for networking concepts with answer checking, instant feedback, shuffled cards, streak tracking, and a mastered-card collection.',
    stack: ['React', 'JavaScript', 'CSS'],
    link: 'https://github.com/Zainu04/flashcards-app'
  },
  {
    n: '08', name: "Peach's Racing Roster", category: 'Web', type: 'FULL-STACK · CRUD',
    desc: 'A Mario Kart-inspired racer manager where users create, customize, view, edit, and delete racers, with themed visuals and persistent database storage.',
    stack: ['React', 'Supabase', 'JavaScript'],
    link: 'https://github.com/Zainu04/peach-racing-roster'
  },
  {
    n: '09', name: 'RecipeScope · Data Dashboard', category: 'AI', type: 'DATA VISUALIZATION',
    desc: 'A recipe explorer with searchable filters, shareable recipe detail pages, nutrition breakdowns, and interactive charts that reveal patterns across health scores, cook times, and ingredients.',
    stack: ['React', 'Recharts', 'Spoonacular API'],
    link: 'https://github.com/Zainu04/Recipe-s-Data-Dashboard'
  },
];

const filters = ['All', 'Web', 'AI', 'Systems'];

const certifications = [
  { name: 'CodePath Leadership Certificate', issuer: 'CodePath', date: 'DEC 2026', category: 'LEADERSHIP' },
  { name: 'CodePath.org Advanced Web Development Certificate', issuer: 'CodePath', date: 'AUG 2026', credential: '68c371c6-a8e8-4e98-9886-d03cb48839a1', category: 'WEB DEVELOPMENT' },
  { name: 'Machine Learning Foundations', issuer: 'Cornell Tech', date: 'JUL 2026', category: 'AI & MACHINE LEARNING' },
  { name: 'Code Path Intermediate Web Development', issuer: 'CodePath', date: 'MAY 2026', credential: '372172', category: 'WEB DEVELOPMENT' },
  { name: 'Social and Behavioral Responsible Conduct of Research Course', issuer: 'CITI Program', date: 'MAY 2026', credential: '77083186', category: 'RESEARCH' },
  { name: 'Social/Behavioral Human Research Course', issuer: 'CITI Program', date: 'MAY 2026 · EXPIRES MAY 2029', credential: '77058207', category: 'RESEARCH' },
  { name: 'Create High-Fidelity Designs and Prototypes in Figma', issuer: 'Google', date: 'AUG 2025', credential: '30I3E59FAOGT', category: 'UI DESIGN' },
  { name: 'Foundations of User Experience (UX) Design', issuer: 'Google', date: 'JAN 2025', credential: '2ZG30OJXIV5Q', category: 'UX DESIGN' },
  { name: 'Conduct UX Research and Test Early Concepts', issuer: 'Google', date: 'JUL 2025', credential: 'JCDP5YKVICAQ', category: 'UX RESEARCH' },
  { name: 'Code Path Intro to Web Development', issuer: 'CodePath', date: 'DEC 2025', credential: '346984', category: 'WEB DEVELOPMENT' },
  { name: 'Build Wireframes and Low-Fidelity Prototypes', issuer: 'Google', date: 'MAY 2025', credential: 'AXPF9169N2D1', category: 'UX DESIGN' },
  { name: 'Start the UX Design Process: Empathize, Define, and Ideate', issuer: 'Google', date: 'APR 2025', credential: '1QQQCMBQ8QDQ', category: 'UX DESIGN' },
  { name: 'Learning Linux Shell Scripting', issuer: 'LinkedIn', date: 'JUN 2025', category: 'SYSTEMS' },
  { name: 'Microsoft Office Specialist: Microsoft PowerPoint 2016', issuer: 'Microsoft', date: 'DEC 2018', credential: 'EcUD-XMYL', category: 'PRODUCTIVITY' },
  { name: 'Microsoft Office Specialist: Microsoft Word 2016 Expert', issuer: 'Microsoft', date: 'FEB 2019', credential: 'wCwsJ-4Scd', category: 'PRODUCTIVITY' },
  { name: 'Adobe Photoshop CC 2015', issuer: 'Adobe', date: 'DEC 2019', credential: '36447677', category: 'DESIGN' },
];

function App() {
  const [light, setLight] = useState(false);
  const [active, setActive] = useState('');
  const [activeExperience, setActiveExperience] = useState(0);
  const [filter, setFilter] = useState('All');
  const [openCredential, setOpenCredential] = useState(null);
  const timelineRef = useRef(null);
  const timelineYearsRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    const timelineItems = Array.from(document.querySelectorAll('.timeline-item'));
    const updateTimeline = () => {
      if (!timelineRef.current || !timelineItems.length) return;
      const marker = window.innerHeight * 0.48;
      let closest = 0;
      let closestDistance = Infinity;
      timelineItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const center = rect.top + Math.min(rect.height * 0.35, 100);
        const distance = Math.abs(center - marker);
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = index;
        }
      });
      setActiveExperience(closest);
      const first = timelineItems[0].getBoundingClientRect();
      const last = timelineItems[timelineItems.length - 1].getBoundingClientRect();
      const total = Math.max(1, last.bottom - first.top);
      const progress = Math.max(0, Math.min(1, (marker - first.top) / total));
      timelineRef.current.style.setProperty('--timeline-progress', (progress * 100) + '%');
      // The year label remains fixed in its left column; only the displayed year changes.
    };
    updateTimeline();
    window.addEventListener('scroll', updateTimeline, { passive: true });
    window.addEventListener('resize', updateTimeline);
    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
      window.removeEventListener('scroll', updateTimeline);
      window.removeEventListener('resize', updateTimeline);
    };
  }, []);

  const visibleProjects = filter === 'All'
    ? projects
    : projects.filter(project => project.category === filter);

  const jumpToExperience = index => {
    document.getElementById('experience-' + index)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return <main className={light ? 'site light' : 'site'}>
    <div className="ambient" aria-hidden="true" />
    <header className="nav-wrap">
      <a className="mark" href="#home">ZA<span>.</span></a>
      <nav>{[['about','About'],['experience','Experience'],['projects','Projects'],['certifications','Certifications'],['education','Education'],['skills','Skills'],['contact','Contact']].map(([id,label]) =>
        <a className={active===id?'active':''} href={`#${id}`} key={id}>{label}</a>
      )}</nav>
      <button className="theme" onClick={()=>setLight(!light)} aria-label="Toggle color theme">
        {light?<Moon size={17}/>:<Sun size={17}/>}
      </button>
    </header>

    <section className="hero" id="home">
      <div className="hero-kicker"><span className="status-dot"/> INFORMATION TECHNOLOGY · FIU HONORS</div>
      <div className="name-glow"/>
      <h1>ZAINAB <span>AKHTAR</span></h1>
      <div className="hero-bottom">
        <p>IT student building thoughtful software<br/>and exploring the systems behind it.</p>
        <a className="scroll-link" href="#about">SCROLL TO EXPLORE <ArrowDownRight size={17}/></a>
      </div>
      <div className="hero-index">PORTFOLIO / 2026</div>
    </section>

    <section className="intro section" id="about">
      <div className="section-label"><span>01</span> / ABOUT</div>
      <div className="intro-copy reveal">
        <h2>Curious about how<br/>technology <em>works.</em></h2>
        <p>I'm an Information Technology student at Florida International University with interests spanning software development, IT systems, and the infrastructure that connects them. I enjoy turning complex problems into useful, reliable experiences.</p>
        <a className="text-link" href="mailto:zainabakhtar.tech@gmail.com">LET'S CONNECT <ArrowUpRight size={16}/></a>
      </div>
    </section>

    <section className="section experience" id="experience">
      <div className="section-label"><span>02</span> / EXPERIENCE</div>
      <div className="experience-heading">
        <h2>Experience &amp;<br/><em>research.</em></h2>
        <div className="experience-count"><strong>{String(activeExperience + 1).padStart(2, '0')}</strong><span> / 0{experience.length}<br/>SCROLL TO EXPLORE</span></div>
      </div>
      <div className="timeline-layout">
        <aside className="timeline-years" aria-label="Current timeline year">
          <span className="timeline-year-display" key={experience[activeExperience]?.year}>{experience[activeExperience]?.year}</span>
        </aside>
        <div className="timeline" ref={timelineRef}>
          <div className="timeline-track"/>
          {experience.map((item,i)=><article
            className={`timeline-item reveal ${activeExperience===i?'is-active':''}`}
            id={'experience-' + i} key={item.number}>
            <button className="timeline-marker" onClick={() => jumpToExperience(i)} aria-label={`Go to ${item.role}`}><i/></button>
            <div className="timeline-entry">
              <div className="timeline-meta"><span>{item.number} / 0{experience.length}</span><time>{item.date}</time></div>
              <div className="timeline-org">{item.org}</div>
              {item.eyebrow && <div className="timeline-eyebrow">{item.eyebrow}</div>}
              <h3>{item.role}</h3>
              <ul className="experience-bullets">{item.bullets.map((bullet,index)=><li key={index}>{bullet}</li>)}</ul>
              <div className="tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section projects" id="projects">
      <div className="section-label"><span>03</span> / SELECTED WORK</div>
      <div className="projects-head">
        <h2>Things I've<br/><em>worked on.</em></h2>
        <span>BUILDING · TESTING · LEARNING</span>
      </div>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {filters.map(category=><button
          key={category}
          className={filter===category?'filter-button selected':'filter-button'}
          onClick={()=>setFilter(category)}
          aria-pressed={filter===category}>{category}<span>{category==='All' ? projects.length : projects.filter(project=>project.category===category).length}</span>
        </button>)}
      </div>
      <div className="project-grid" key={filter}>
        {visibleProjects.map(project=>{
          return <article className="project-card reveal" key={project.name}>
            <div className="card-top"><span>{project.n} / {project.type}</span><ArrowUpRight size={20}/></div>
            <h3>{project.name}</h3><p>{project.desc}</p>
            <div className="tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
            <div className="project-actions">
              {project.link && <a className="project-action" href={project.link} target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={14}/></a>}
              {project.demo && <a className="project-action project-action-primary" href={project.demo} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={14}/></a>}
            </div>
            <div className="card-line"/>
          </article>;
        })}
      </div>
      {visibleProjects.length===0 && <p className="empty-projects">More projects in this category are on the way.</p>}
    </section>

    <section className="section certifications" id="certifications">
      <div className="section-label"><span>04</span> / CERTIFICATIONS</div>
      <div className="certifications-head">
        <h2>Credentials &amp;<br/><em>certifications.</em></h2>
        <p>Learning across development, systems, leadership, and creative tools.</p>
      </div>
      <div className="certification-list">
        {certifications.map((cert,index)=><article className={"certification-item reveal "+(openCredential===cert.name?"credential-open":"")} key={cert.name}>
          <div className="certification-card-top"><span className="certification-number">{String(index+1).padStart(2,'0')}</span><span className="certification-date">{cert.date}</span></div>
          <div className="certification-main"><h3>{cert.name}</h3><p>{cert.issuer}</p></div>
          <div className="certification-card-bottom"><span className="certification-category">{cert.category}</span><button className="credential-toggle" onClick={()=>setOpenCredential(openCredential===cert.name?null:cert.name)} aria-expanded={openCredential===cert.name}>{openCredential===cert.name?'Hide credential':'Show credential'} <ArrowUpRight size={14}/></button></div>
          {openCredential===cert.name && <div className="credential-preview"><div className="credential-image-placeholder">Certificate image will appear here</div>{cert.credential && <span>Credential ID: {cert.credential}</span>}</div>}
        </article>)}
      </div>
    </section>

    <section className="section education" id="education">
      <div className="section-label"><span>05</span> / EDUCATION</div>
      <div className="education-card reveal">
        <div className="education-top"><span>2023 — MAY 2027</span><span>MIAMI, FLORIDA</span></div>
        <h2>Florida International University</h2>
        <h3>B.S. Information Technology</h3>
        <p>FIU Honors College · Minor in Psychology</p>
        <div className="education-tags"><span>GPA: 4.0</span><span>Dean’s List</span><span>Honors College</span></div>
      </div>
    </section>

    <section className="section toolkit" id="skills">
      <div className="section-label"><span>06</span> / TECHNICAL SKILLS</div>
      <div className="toolkit-grid skills-layout">
        <h2>Tools of the<br/><em>trade.</em></h2>
        <div className="skill-groups">
          <div className="skill-group"><span>01 / LANGUAGES</span><div className="skill-list"><b>Java</b><b>Python</b><b>JavaScript</b><b>SQL</b><b>HTML</b><b>CSS</b></div></div>
          <div className="skill-group"><span>02 / FRAMEWORKS &amp; LIBRARIES</span><div className="skill-list"><b>React</b><b>Node.js</b><b>Express</b><b>Tailwind CSS</b></div></div>
          <div className="skill-group"><span>03 / AI &amp; DATA</span><div className="skill-list"><b>Machine Learning</b><b>NumPy</b><b>Pandas</b><b>Data Analysis</b><b>Predictive Modeling</b></div></div>
          <div className="skill-group"><span>04 / DATABASES</span><div className="skill-list"><b>PostgreSQL</b><b>MySQL</b><b>Supabase</b><b>Relational Database Design</b></div></div>
          <div className="skill-group"><span>05 / SYSTEMS &amp; NETWORKING</span><div className="skill-list"><b>Linux</b><b>Windows</b><b>macOS</b><b>TCP/IP</b><b>DNS</b><b>LAN/WAN</b><b>Troubleshooting</b></div></div>
          <div className="skill-group"><span>06 / DEVELOPER TOOLS</span><div className="skill-list"><b>Git</b><b>GitHub</b><b>VS Code</b><b>CI/CD</b><b>Figma</b></div></div>
        </div>
      </div>    </section>

    <footer className="section contact" id="contact">
      <div className="section-label"><span>07</span> / CONTACT</div>
      <h2>Have something<br/><em>in mind?</em></h2>
      <a className="email-link" href="mailto:zainabakhtar.tech@gmail.com">zainabakhtar.tech@gmail.com <ArrowUpRight size={19}/></a>
      <div className="footer-bottom">
        <span>© 2026 ZAINAB AKHTAR</span>
        <div><a href="https://github.com/Zainu04" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB</a><a href="https://www.linkedin.com/in/zainabakhtar-it/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN</a></div>
        <span>DESIGNED &amp; BUILT WITH CARE</span>
      </div>
    </footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
