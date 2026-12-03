import React from 'react';
import { ArrowUpRight, Mail, Code2, Database, Globe, Layers, Menu, X, Download } from 'lucide-react';

const skills = [
  { title: 'Frontend', items: 'HTML, CSS, JavaScript, React.js, Bootstrap', icon: Globe },
  { title: 'Backend', items: 'Java, Node.js, Express.js, REST APIs', icon: Code2 },
  { title: 'Database', items: 'MySQL, MongoDB', icon: Database },
  { title: 'Tools', items: 'Git, GitHub, Postman, Swagger, VS Code', icon: Layers },
];

const projects = [
  {
    name: 'Enroute2Germany',
    type: 'Student platform · Web application',
    description: 'A student and admin portal concept with authentication, student dashboards, document workflows and university shortlisting features.',
    stack: 'React.js · Node.js · REST APIs',
    link: '',
  },
  {
    name: 'Kruviz',
    type: 'Gifting web application',
    description: 'A gifting application built around product browsing and backend operations, including CRUD functionality and API integration.',
    stack: 'Node.js · Express.js · MySQL',
    link: 'https://kruviz-project.vercel.app/',
  },
  {
    name: 'Blog Management System',
    type: 'Backend development',
    description: 'Backend work involving blog management APIs, structured responses, CRUD operations and API documentation.',
    stack: 'Node.js · Prisma · MongoDB · Swagger',
    link: '',
  },
  {
    name: 'Examination Paper Evaluation',
    type: 'Academic project · AI & NLP',
    description: 'An academic project exploring automated examination-paper evaluation using Natural Language Processing and AI techniques.',
    stack: 'Python · NLP · Machine Learning',
    link: '',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>G<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {['About','Skills','Projects','Experience','Contact'].map(x => <a key={x} href={'#'+x.toLowerCase()} onClick={closeMenu}>{x}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"/> AVAILABLE FOR OPPORTUNITIES</div>
            <h1>Hi, I'm <span>Gayathri Sai</span><br/>Dandu.</h1>
            <h2>Software Developer <i>·</i> Web Developer</h2>
            <p className="lead">I build practical, user-friendly web experiences and backend solutions. I enjoy turning ideas into useful digital products through clean code and continuous learning.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button secondary" href="#contact">Get in touch</a>
            </div>
            <div className="socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><span className="social-label">GH</span></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><span className="social-label">in</span></a>
              <a href="mailto:YOUR_EMAIL@example.com" aria-label="Email"><Mail/></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative developer illustration">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="code-card">
              <div className="window-dots"><b/><b/><b/></div>
              <div className="code-line muted">const developer = {'{'}</div>
              <div className="code-line indent"><span>name</span>: <em>'Gayathri'</em>,</div>
              <div className="code-line indent"><span>focus</span>: <em>'Web Development'</em>,</div>
              <div className="code-line indent"><span>learning</span>: <em>'Every day'</em></div>
              <div className="code-line muted">{'}'};</div>
              <div className="code-cursor">▍</div>
            </div>
            <div className="floating-tag tag-one">React.js</div><div className="floating-tag tag-two">Java</div><div className="floating-tag tag-three">Node.js</div>
            <div className="hero-glow"/>
          </div>
          <a className="scroll-note" href="#about">SCROLL TO DISCOVER <span>↓</span></a>
        </section>

        <section className="section about" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="section-content">
            <h2>Curious mind.<br/><span>Builder's mindset.</span></h2>
            <p className="large-copy">I'm a B.Tech graduate in Artificial Intelligence & Machine Learning, interested in software development and building useful web applications.</p>
            <p>My experience includes working with frontend interfaces, backend APIs and databases. I enjoy learning new technologies, solving problems and collaborating to bring projects from idea to implementation.</p>
            <div className="about-facts">
              <div><strong>2024</strong><small>B.Tech graduate</small></div>
              <div><strong>7.23</strong><small>CGPA</small></div>
              <div><strong>Web</strong><small>Development focus</small></div>
            </div>
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-label">02 / TOOLKIT</div>
          <div className="section-content">
            <h2>Technologies I <span>work with.</span></h2>
            <p className="section-intro">A growing toolkit for building responsive interfaces, APIs and data-backed applications.</p>
            <div className="skill-grid">{skills.map(({title,items,icon:Icon}) => <article className="skill-card" key={title}><div className="skill-icon"><Icon/></div><h3>{title}</h3><p>{items}</p></article>)}</div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-label">03 / SELECTED WORK</div>
          <div className="section-content">
            <h2>Things I've <span>worked on.</span></h2>
            <p className="section-intro">A selection of academic and practical projects. Add or update live links as you publish more work.</p>
            <div className="project-grid">{projects.map((p,i) => <article className="project-card" key={p.name}>
              <div className="project-top"><span>0{i+1}</span><Code2/></div>
              <div className="project-type">{p.type}</div><h3>{p.name}</h3><p>{p.description}</p>
              {i === 0 && <div className="project-shots">
                {[
                  ['enroute-student-login.png', 'Student login'],
                  ['enroute-student-registration.png', 'Student registration'],
                  ['enroute-admin-login.png', 'Admin login'],
                  ['enroute-about-connect.png', 'About and inquiry form']
                ].map(([src, label]) => <a className="shot" href={`/projects/${src}`} target="_blank" rel="noreferrer" key={src}>
                  <img src={`/projects/${src}`} alt={`${p.name} — ${label}`} loading="lazy" />
                  <span>{label}</span>
                </a>)}
              </div>}
              <div className="stack">{p.stack}</div>
              {p.link && <a className="project-link" href={p.link} target="_blank" rel="noreferrer">View project <ArrowUpRight size={16}/></a>}
            </article>)}</div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-label">04 / EXPERIENCE</div>
          <div className="section-content">
            <h2>Where I've <span>grown.</span></h2>
            <div className="timeline">
              <div className="timeline-item"><div className="timeline-dot"/><div><div className="timeline-meta">NOV 2025 — MAR 2026</div><h3>Software Developer</h3><h4>BlackRoth Private Limited</h4><p>Worked on web application development, including React.js, Node.js and blog management functionality. Used tools such as Postman while working with backend APIs.</p></div></div>
              <div className="timeline-item"><div className="timeline-dot"/><div><div className="timeline-meta">ACADEMIC PROJECT</div><h3>AI & ML Graduate</h3><h4>B.Tech · Artificial Intelligence & Machine Learning</h4><p>Built an academic foundation in programming, machine learning and natural language processing.</p></div></div>
            </div>
            <p className="note">Please verify the role title and dates against your official documents before publishing.</p>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-label">05 / CONTACT</div>
          <div className="contact-content">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let's build something<br/><span>meaningful.</span></h2>
            <p>I'm open to freelance projects, collaborations and software development opportunities.</p>
            <a className="button primary" href="mailto:YOUR_EMAIL@example.com">Email me <ArrowUpRight size={17}/></a>
            <div className="contact-links"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><span className="social-label">in</span> LinkedIn</a><a href="https://github.com/" target="_blank" rel="noreferrer"><span className="social-label">GH</span> GitHub</a></div>
          </div>
        </section>
      </main>
      <footer><a className="brand" href="#home">G<span>.</span></a><p>Designed & built by Gayathri Sai Dandu</p><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}
export default App;
