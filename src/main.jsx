import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import './styles.css';

const experience = [
  { date: 'MAY 2026 — PRESENT', role: 'Computer Science & IT Tutor', org: 'FIU STARS', detail: 'Support undergraduate students across seven computing courses through technical guidance, debugging, and hands-on troubleshooting.', tags: ['Java', 'Python', 'Linux', 'Networking'] },
  { date: 'MAY 2026 — PRESENT', role: 'AI/ML Fellow', org: 'Break Through Tech · Cornell Tech', detail: 'Collaborate on applied machine-learning work, using data analysis and classification models to investigate real-world datasets.', tags: ['Python', 'Machine Learning', 'Data Analysis'] },
  { date: 'DEC 2025 — JUN 2026', role: 'Web Developer', org: 'FIU Human-Computer Interaction Lab', detail: 'Contributed frontend development to the lab website, translating content and design needs into responsive web interfaces.', tags: ['HTML', 'CSS', 'JavaScript'] },
];
const projects = [
  { n: '01', name: 'JourneyOne', type: 'FULL-STACK · IAM', desc: 'An onboarding and offboarding platform designed to streamline employee access workflows with role-based permissions and audit logging.', stack: ['React', 'Express', 'PostgreSQL'], link: 'https://github.com/Zainu04/IT_Onboarding_Offboarding' },
  { n: '02', name: 'Roamly', type: 'WEB APPLICATION', desc: 'A multi-page travel planning app with interactive posts, comments, voting, search, category filters, and trip inspiration.', stack: ['React', 'JavaScript', 'CSS'], link: 'https://github.com/Zainu04/roamly' },
  { n: '03', name: 'AWS Solutions Architect Labs', type: 'CLOUD · SYSTEMS', desc: 'Hands-on labs exploring core AWS services, cloud architecture concepts, and infrastructure workflows.', stack: ['AWS', 'Cloud', 'Networking'], link: 'https://github.com/Zainu04/AWS-solutions-architect-labs' },
];

function App() {
  const [light, setLight] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(s => observer.observe(s));
    const reveal = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); reveal.unobserve(e.target); } }), { threshold: .14 });
    document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
    return () => { observer.disconnect(); reveal.disconnect(); };
  }, []);
  return <main className={light ? 'site light' : 'site'}>
    <div className="ambient" aria-hidden="true" />
    <header className="nav-wrap"><a className="mark" href="#home">ZA<span>.</span></a><nav>{[['about','About'],['experience','Experience'],['projects','Projects'],['contact','Contact']].map(([id,label])=><a className={active===id?'active':''} href={`#${id}`} key={id}>{label}</a>)}</nav><button className="theme" onClick={()=>setLight(!light)} aria-label="Toggle color theme">{light?<Moon size={16}/>:<Sun size={16}/>}</button></header>
    <section className="hero" id="home"><div className="hero-kicker"><span className="status-dot"/> INFORMATION TECHNOLOGY · FIU HONORS</div><div className="name-glow"/><h1>ZAINAB <span>AKHTAR</span></h1><div className="hero-bottom"><p>IT student building thoughtful software<br/>and exploring the systems behind it.</p><a className="scroll-link" href="#about">SCROLL TO EXPLORE <ArrowDownRight size={16}/></a></div><div className="hero-index">PORTFOLIO / 2026</div></section>
    <section className="intro section" id="about"><div className="section-label"><span>01</span> / ABOUT</div><div className="intro-copy reveal"><h2>Curious about how<br/>technology <em>works.</em></h2><p>I'm an Information Technology student at Florida International University with interests spanning software development, IT systems, and the infrastructure that connects them. I enjoy turning complex problems into useful, reliable experiences.</p><a className="text-link" href="mailto:zainabakhtar.tech@gmail.com">LET'S CONNECT <ArrowUpRight size={15}/></a></div></section>
    <section className="section experience" id="experience"><div className="section-label"><span>02</span> / EXPERIENCE</div><div className="timeline">{experience.map((item,i)=><article className="timeline-item reveal" key={item.role}><div className="timeline-date">{item.date}</div><div className="timeline-marker"><i/></div><div className="timeline-content"><div className="timeline-org">{item.org}</div><h3>{item.role}</h3><p>{item.detail}</p><div className="tags">{item.tags.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div></section>
    <section className="section projects" id="projects"><div className="section-label"><span>03</span> / SELECTED WORK</div><div className="projects-head"><h2>Things I've<br/><em>worked on.</em></h2><span>BUILDING · TESTING · LEARNING</span></div><div className="project-grid">{projects.map(p=><a className="project-card reveal" href={p.link} target="_blank" rel="noreferrer" key={p.name}><div className="card-top"><span>{p.n} / {p.type}</span><ArrowUpRight size={19}/></div><h3>{p.name}</h3><p>{p.desc}</p><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><div className="card-line"/></a>)}</div></section>
    <section className="section toolkit" id="toolkit"><div className="section-label"><span>04</span> / TOOLKIT</div><div className="toolkit-grid"><h2>Technical<br/><em>foundations.</em></h2><div className="tool-list"><div><span>DEVELOPMENT</span><p>Java · Python · JavaScript · React · HTML · CSS</p></div><div><span>DATABASES</span><p>SQL · PostgreSQL · Database Design</p></div><div><span>SYSTEMS</span><p>Linux · Windows · macOS · Operating Systems</p></div><div><span>NETWORKING</span><p>TCP/IP · DNS · LAN/WAN · Troubleshooting</p></div></div></div></section>
    <footer className="section contact" id="contact"><div className="section-label"><span>05</span> / CONTACT</div><h2>Have something<br/><em>in mind?</em></h2><a className="email-link" href="mailto:zainabakhtar.tech@gmail.com">zainabakhtar.tech@gmail.com <ArrowUpRight size={18}/></a><div className="footer-bottom"><span>© 2026 ZAINAB AKHTAR</span><div><a href="https://github.com/Zainu04" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN</a></div><span>DESIGNED & BUILT WITH CARE</span></div></footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
