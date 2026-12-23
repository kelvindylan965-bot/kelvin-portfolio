
import './App.css'

const projects = {
  fullstack: [
    {
      label: 'CYBERSECURITY & FULL-STACK APPLICATION',
      title: 'SentinelX – Security Monitoring Platform',
      description:
        'A full-stack security monitoring application for tracking security events, investigating alerts, analysing threats, and managing incident resolution.',
      technologies: [
        'React',
        'Django',
        'Django REST Framework',
        'PostgreSQL',
        'Python',
        'REST API',
      ],
      href: 'https://github.com/kelvindylan965-bot/SentinelX',
      demoHref: 'https://sentinel-x-three-gamma.vercel.app',
      status: 'Deployed',
    },
    {
      label: 'FULL-STACK APPLICATION',
      title: 'Business Operations Platform',
      description:
        'A business management application bringing together customers, products, inventory, orders, payments, and expenses.',
      technologies: [
        'React',
        'Vite',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'JWT',
      ],
      href: 'https://github.com/kelvindylan965-bot/business-operations-platform',
      status: 'In development',
    },
  ],

  networking: [
    {
      label: 'NETWORK INFRASTRUCTURE',
      title: 'Corporate Network Infrastructure & Troubleshooting',
      description:
        'A documented business network built in Packet Tracer, covering network topology, VLANs, routing, addressing, and connectivity troubleshooting.',
      technologies: [
        'Packet Tracer',
        'Cisco IOS',
        'VLANs',
        'Routing',
        'IP Addressing',
      ],
      href: 'https://github.com/kelvindylan965-bot/corporate-network-infrastructure',
      status: 'Completed',
    },
    {
      label: 'NETWORK SUPPORT & SECURITY',
      title: 'Network Support, Security & Incident Investigation',
      description:
        'Practical network support and security work, with investigation and troubleshooting documented in the project repository.',
      technologies: [
        'Networking',
        'Troubleshooting',
        'Security',
        'Investigation',
      ],
      href: 'https://github.com/kelvindylan965-bot/network-support-security-investigation',
      status: 'View project',
    },
  ],

  cybersecurity: [
    {
      label: 'NETWORK SECURITY',
      title: 'Network Security Investigation',
      description:
        'Security investigation exercises and documented findings focused on network security.',
      technologies: ['Networking', 'Security Analysis'],
      href: 'https://github.com/kelvindylan965-bot/network-security-investigation',
    },
    {
      label: 'THREAT DETECTION',
      title: 'Security Monitoring & Threat Detection',
      description:
        'Security monitoring and threat-detection practice documented as a hands-on project.',
      technologies: ['Security Monitoring', 'Threat Detection'],
      href: 'https://github.com/kelvindylan965-bot/security-monitoring-threat-detection',
    },
    {
      label: 'INCIDENT RESPONSE',
      title: 'Incident Response & Digital Forensics',
      description:
        'Incident investigation and digital-forensics practice with documented findings.',
      technologies: ['Incident Response', 'Digital Forensics'],
      href: 'https://github.com/kelvindylan965-bot/incident-response-digital-forensics',
    },
    {
      label: 'WEB APPLICATION SECURITY',
      title: 'Web Application Security Testing',
      description:
        'Tested OWASP Juice Shop using passive scanning, Python report summarisation, and authenticated access-control checks.',
      technologies: [
        'OWASP Juice Shop',
        'OWASP ZAP',
        'Python',
        'Access Control',
      ],
      href: 'https://github.com/kelvindylan965-bot/web-app-security-testing',
    },
    {
      label: 'LINUX SECURITY',
      title: 'Cybersecurity & Linux Labs',
      description:
        'Linux command-line practice and security learning in virtual lab environments.',
      technologies: ['Kali Linux', 'Ubuntu', 'Linux', 'Bash'],
    },
    {
      label: 'WARGAME PRACTICE',
      title: 'OverTheWire Wargames',
      description:
        'Practised command-line problem-solving and web-security fundamentals through Bandit and Natas challenges.',
      technologies: ['Linux', 'SSH', 'Bash', 'HTTP'],
      href: 'https://github.com/kelvindylan965-bot/overthewire-wargames',
    },
  ],
}

function ProjectCard({ project, type }) {
  return (
    <article className={`project-card ${type}-project`}>
      <span className="project-label">{project.label}</span>

      <h4>{project.title}</h4>

      <p>{project.description}</p>

      <div className="project-tech" aria-label="Technologies and skills">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-actions">
        {project.demoHref && (
          <a
            className="text-link"
            href={project.demoHref}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo <span aria-hidden="true">↗</span>
          </a>
        )}

        {project.href && (
          <a
            className="text-link"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Repository <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      {project.status && (
        <span className="project-status">{project.status}</span>
      )}
    </article>
  )
}

function ProjectGroup({ title, description, projects: items, type, id }) {
  return (
    <section className={`project-group ${type}-group`} id={id}>
      <div className="project-group-heading">
        <p className="eyebrow">
          {type === 'fullstack'
            ? 'SOFTWARE DEVELOPMENT'
            : type === 'networking'
              ? 'NETWORK INFRASTRUCTURE & SUPPORT'
              : 'DEFENSIVE SECURITY & PRACTICE'}
        </p>

        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="project-grid">
        {items.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            type={type}
          />
        ))}
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="logo" href="#home" aria-label="Kelvin, back to home">
          Kelvin<span>.</span>
        </a>

        <nav className="navigation" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#development">Development</a>
          <a href="#cybersecurity">Cybersecurity</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              FULL-STACK DEVELOPER · IT &amp; SECURITY
            </p>

            <h1>
              Building digital solutions.
              <br />
              <span>Securing what matters.</span>
            </h1>

            <p className="hero-description">
              I’m Kelvin Kiptoo Ngetich, a technology enthusiast focused on
              building useful web applications, understanding computer
              networks, and learning defensive cybersecurity.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work
              </a>

              <a className="button button-secondary" href="#contact">
                Contact me
              </a>
            </div>

            <div className="hero-tags">
              {[
                'HTML',
                'CSS',
                'JavaScript',
                'React',
                'Node.js',
                'Express.js',
                'PostgreSQL',
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="code-window" aria-label="Code illustration">
            <div className="window-top">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span>developer.jsx</span>
            </div>

            <div className="code-content">
              <p><span className="code-muted">01</span> <span className="code-purple">const</span> developer = {'{'}</p>
              <p><span className="code-muted">02</span> &nbsp; name: <span className="code-green">'Kelvin'</span>,</p>
              <p><span className="code-muted">03</span> &nbsp; frontend: [</p>
              <p><span className="code-muted">04</span> &nbsp;&nbsp; <span className="code-green">'React'</span>,</p>
              <p><span className="code-muted">05</span> &nbsp;&nbsp; <span className="code-green">'JavaScript'</span></p>
              <p><span className="code-muted">06</span> &nbsp; ],</p>
              <p><span className="code-muted">07</span> &nbsp; backend: [</p>
              <p><span className="code-muted">08</span> &nbsp;&nbsp; <span className="code-green">'Django'</span>,</p>
              <p><span className="code-muted">09</span> &nbsp;&nbsp; <span className="code-green">'Node.js'</span>,</p>
              <p><span className="code-muted">10</span> &nbsp;&nbsp; <span className="code-green">'PostgreSQL'</span></p>
              <p><span className="code-muted">11</span> &nbsp; ]</p>
              <p><span className="code-muted">12</span> {'}'}</p>
              <p className="code-comment">// Learning by building.</p>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About Me</h2>
          </div>

          <div className="about-content">
            <p>
              I’m Kelvin Kiptoo Ngetich, a graduate with a Bachelor of Science
              from Jomo Kenyatta University of Agriculture and Technology. I
              enjoy learning how technology works and using that knowledge
              to solve practical problems.
            </p>

            <p>
              My learning combines full-stack web development through
              freeCodeCamp with networking and cybersecurity training through
              Cisco Networking Academy. I focus on practical projects that
              help me strengthen my technical skills.
            </p>
          </div>

          <div className="about-facts">
            <article className="fact-card">
              <span className="fact-number">01</span>
              <h3>Build</h3>
              <p>Create practical web applications and APIs.</p>
            </article>

            <article className="fact-card">
              <span className="fact-number">02</span>
              <h3>Understand</h3>
              <p>Learn networks, systems, and how they connect.</p>
            </article>

            <article className="fact-card">
              <span className="fact-number">03</span>
              <h3>Improve</h3>
              <p>Practice, document, test, and keep learning.</p>
            </article>
          </div>
        </section>

        <section className="section" id="development">
          <div className="section-heading">
            <p className="eyebrow">WHAT I BUILD</p>
            <h2>Full-Stack Development</h2>
            <p className="section-description">
              Developing frontend interfaces, backend services, APIs, and
              database systems that work together to deliver practical
              web applications.
            </p>
          </div>

          <div className="specialty-grid">
            <article className="specialty-card development-card">
              <div className="specialty-icon">&lt;/&gt;</div>

              <h3>Frontend Development</h3>

              <p>
                Building responsive, user-friendly web interfaces using HTML,
                CSS, JavaScript, and React. Working with reusable components,
                routing, data visualisation, and modern frontend tooling.
              </p>

              <div className="skill-list">
                {[
                  'HTML5',
                  'CSS3',
                  'JavaScript',
                  'React',
                  'JSX',
                  'Vite',
                  'React Router',
                  'Recharts',
                  'Responsive Design',
                ].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>

            <article className="specialty-card development-card">
              <div className="specialty-icon">{'{ }'}</div>

              <h3>Backend Development</h3>

              <p>
                Building server-side applications and REST APIs using Python
                with Django and Django REST Framework, as well as Node.js
                and Express.js. Working with databases, authentication,
                validation, and access control.
              </p>

              <div className="skill-list">
                {[
                  'Python',
                  'Django',
                  'Django REST Framework',
                  'Node.js',
                  'Express.js',
                  'REST APIs',
                  'PostgreSQL',
                  'SQL',
                  'Authentication',
                  'Authorization',
                ].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          </div>

          <div className="section-heading workflow-heading">
            <p className="eyebrow">HOW THE PIECES CONNECT</p>
            <h2>Full-Stack Workflow</h2>
            <p className="section-description">
              A web application connects the interface, server, and database
              to process information.
            </p>
          </div>

          <div className="about-facts">
            <article className="fact-card">
              <span className="fact-number">01</span>
              <h3>Frontend</h3>
              <p>
                React renders the interface and sends requests to the
                backend API.
              </p>
            </article>

            <article className="fact-card">
              <span className="fact-number">02</span>
              <h3>Backend</h3>
              <p>
                Backend services handle requests, apply business rules,
                and return responses.
              </p>
            </article>

            <article className="fact-card">
              <span className="fact-number">03</span>
              <h3>Database</h3>
              <p>
                PostgreSQL stores and retrieves application data through
                database queries.
              </p>
            </article>
          </div>

          <div className="section-heading workflow-heading">
            <p className="eyebrow">CURRENTLY EXPANDING</p>
            <h2>In Development</h2>
            <p className="section-description">
              Continuing to expand my practical projects with new
              capabilities and real-world applications.
            </p>
          </div>

          <article className="specialty-card development-card">
            <div className="specialty-icon">SEC</div>

            <p className="project-label">CYBERSECURITY PROJECT</p>

            <h3>SentinelX – Advanced Security Monitoring</h3>

            <p>
              Expanding SentinelX from a security alert and incident
              management platform into a more comprehensive security
              monitoring system.
            </p>

            <div className="skill-list">
              {[
                'Windows Event Log Collection',
                'Linux System Log Collection',
                'Security Event Ingestion',
                'Automated Threat Detection',
                'Suspicious Login Monitoring',
                'Real-Time Security Alerts',
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <span className="project-status">In Development</span>

            <div className="project-actions">
              <a
                className="text-link"
                href="https://github.com/kelvindylan965-bot/SentinelX"
                target="_blank"
                rel="noreferrer"
              >
                View SentinelX Repository <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </section>

        <section id="cybersecurity" className="section cybersecurity-section">
          <div className="section-heading">
            <p className="eyebrow">NETWORKS, SYSTEMS &amp; SECURITY</p>
            <h2>Technical Skills</h2>
            <p className="section-description">
              Skills developed through Cisco Networking Academy training,
              cybersecurity coursework, and virtual lab practice.
            </p>
          </div>

          <div className="specialty-grid">
            <article className="specialty-card networking-skill-card">
              <div className="specialty-icon">NET</div>
              <h3>Networking Fundamentals</h3>
              <ul className="skill-list">
                <li>TCP/IP and Network Fundamentals</li>
                <li>IPv4 Addressing and Subnetting</li>
                <li>DHCP and DNS Concepts</li>
                <li>Routers and Switches</li>
                <li>Basic Routing Concepts</li>
                <li>Network Connectivity Troubleshooting</li>
              </ul>
            </article>

            <article className="specialty-card networking-skill-card">
              <div className="specialty-icon">IOS</div>
              <h3>Cisco Devices &amp; Packet Tracer</h3>
              <ul className="skill-list">
                <li>Cisco Packet Tracer</li>
                <li>Router and Switch Configuration Practice</li>
                <li>Cisco IOS CLI Fundamentals</li>
                <li>IP Configuration and Connectivity Testing</li>
                <li>Basic Network Topology Design</li>
              </ul>
            </article>

            <article className="specialty-card networking-skill-card">
              <div className="specialty-icon">ACL</div>
              <h3>Network Security</h3>
              <ul className="skill-list">
                <li>Access Control Lists (ACLs)</li>
                <li>Firewall Fundamentals</li>
                <li>Zone-Based Policy Firewall (ZPF)</li>
                <li>Basic Network Access Control</li>
                <li>Network Security Configuration Concepts</li>
              </ul>
            </article>

            <article className="specialty-card cyber-skill-card">
              <div className="specialty-icon">SEC</div>
              <h3>Cybersecurity Fundamentals</h3>
              <ul className="skill-list">
                <li>Cybersecurity Principles</li>
                <li>Threats and Vulnerabilities</li>
                <li>Security Risks and Risk Awareness</li>
                <li>Defensive Security Fundamentals</li>
                <li>Security Awareness and Best Practices</li>
              </ul>
            </article>

            <article className="specialty-card cyber-skill-card">
              <div className="specialty-icon">CLI</div>
              <h3>Linux &amp; Virtual Environments</h3>
              <ul className="skill-list">
                <li>Linux Command-Line Fundamentals</li>
                <li>Kali Linux Virtual Machine</li>
                <li>Ubuntu Linux Virtual Machine</li>
                <li>Working with Virtual Lab Environments</li>
              </ul>
            </article>

            <article className="specialty-card networking-skill-card">
              <div className="specialty-icon">FIX</div>
              <h3>Technical Troubleshooting</h3>
              <ul className="skill-list">
                <li>Network Diagnostic Commands</li>
                <li>IP Address Configuration Checks</li>
                <li>Connectivity Testing</li>
                <li>Basic Fault Identification</li>
                <li>System and Network Problem-Solving</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Projects &amp; Practice</h2>
            <p className="section-description">
              Explore practical work in software development, networking,
              and cybersecurity.
            </p>
          </div>

          <ProjectGroup
            id="fullstack-projects"
            type="fullstack"
            title="Full-Stack Development"
            description="Web applications, APIs, and database-backed systems."
            projects={projects.fullstack}
          />

          <hr className="project-divider networking-divider" />

          <ProjectGroup
            id="networking-projects"
            type="networking"
            title="Networking Projects"
            description="Network design, device configuration, support, and troubleshooting."
            projects={projects.networking}
          />

          <hr className="project-divider cyber-divider" />

          <ProjectGroup
            id="cybersecurity-projects"
            type="cyber"
            title="Cybersecurity Projects"
            description="Security analysis, monitoring, incident response, web security, and Linux practice."
            projects={projects.cybersecurity}
          />
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading">
            <p className="eyebrow">MY LEARNING</p>
            <h2>Education &amp; Training</h2>
          </div>

          <div className="education-list">
            <article className="education-item">
              <div>
                <h3>Bachelor of Science</h3>
                <p>
                  Jomo Kenyatta University of Agriculture and Technology
                </p>
                <span>Mathematics and Physics</span>
              </div>
              <span className="education-type">Degree</span>
            </article>

            <article className="education-item">
              <div>
                <h3>Full-Stack Web Development Curriculum</h3>
                <p>freeCodeCamp</p>
                <span>
                  Responsive Web Design, JavaScript Algorithms and Data
                  Structures, Front-End Development Libraries, Python,
                  Relational Databases, and Back-End Development
                </span>
              </div>
              <span className="education-type">Training</span>
            </article>

            <article className="education-item">
              <div>
                <h3>Networking &amp; Cybersecurity Training</h3>
                <p>Cisco Networking Academy</p>
                <span>
                  Networking Technician, Junior Cybersecurity Analyst,
                  Python Essentials, and IT Essentials
                </span>
              </div>
              <span className="education-type">Training</span>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <p className="eyebrow">LET’S CONNECT</p>
            <h2>Have a project or opportunity?</h2>
            <p>
              I’m interested in opportunities to learn, contribute, and build
              practical technology solutions.
            </p>

            <div className="contact-actions">
              <a
                className="button button-primary"
                href="mailto:kelvinngetich965@gmail.com"
              >
                Email me
              </a>

              <a
                className="button button-secondary"
                href="https://github.com/kelvindylan965-bot"
                target="_blank"
                rel="noreferrer"
              >
                Visit GitHub ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="logo" href="#home">
          Kelvin<span>.</span>
        </a>

        <p>Designed and developed by Kelvin Kiptoo Ngetich.</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
