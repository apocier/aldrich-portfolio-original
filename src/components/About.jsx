import { ArrowUpRight } from 'lucide-react'

function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">
        <span className="title-num">01.</span> Profile Overview
      </h2>
      <div className="about-grid">
        <div className="about-text">
          <div className="profile-pic-wrapper">
            <div className="profile-img-container">
              <img src="https://webprog.aldocr.space/me2.jpg" alt="Aldrich Jarl Ocier" className="profile-img" />
            </div>
            <div className="profile-intro">
              <h3>Aldrich Jarl Ocier</h3>
              <p>BSIT Student &amp; Tech Enthusiast</p>
            </div>
          </div>

          <p>
            Hello! I&apos;m <strong>Aldrich Jarl Ocier</strong>, an IT student at Asia Pacific College with a drive for understanding
            technology from the circuit board up to the cloud interface.
          </p>
          <p>
            I&apos;m also good with hands-on hardware repair and diagnostics, working on iPhones and Android phones, laptops,
            desktops, and gaming gadgets like PS5, Nintendo Switch, and Xbox controllers. My personal <strong>Home Lab</strong>{' '}
            hosts self-managed services like local VPN tunnels, network-attached storage, and custom game servers.
          </p>
          <p>
            On the software front, I build streamlined user interfaces with modern web stack components and write full-stack
            Python applications—such as a{' '}
            <a href="https://bmo.aldocr.space/" target="_blank" rel="noopener noreferrer">
              <strong>Building Management Office (BMO) Equipment Reservation System</strong>
            </a>{' '}
            complete with custom database schemas, multi-role permissions, and automated reservation workflows.
          </p>
        </div>

        <div className="code-card">
          <div className="code-header">
            <div className="window-controls" aria-hidden="true">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <span className="file-name">aldrich@ubuntu: ~</span>
          </div>
          <div className="code-body">
            <div className="terminal-command">
              <span className="terminal-user">aldrich@ubuntu:~</span>
              <span className="prompt">$</span> cat user_profile.json
            </div>
            <div className="code-line">
              <span className="bracket">{'{'}</span>
            </div>
            <div className="code-line indent">
              <span className="key">&quot;location&quot;</span>
              <span className="punct">:</span> <span className="string">&quot;Quezon City, Metro Manila&quot;</span>
              <span className="punct">,</span>
            </div>
            <div className="code-line indent">
              <span className="key">&quot;year_of_birth&quot;</span>
              <span className="punct">:</span> <span className="string">&quot;2006&quot;</span>
              <span className="punct">,</span>
            </div>
            <div className="code-line indent">
              <span className="key">&quot;education&quot;</span>
              <span className="punct">:</span> <span className="string">&quot;BS in Information Technology&quot;</span>
              <span className="punct">,</span>
            </div>
            <div className="code-line indent">
              <span className="key">&quot;core_focus&quot;</span>
              <span className="punct">:</span> <span className="bracket">[</span>
              <span className="string">&quot;Systems Admin&quot;</span>
              <span className="punct">,</span> <span className="string">&quot;Hardware Diagnostics&quot;</span>
              <span className="punct">,</span> <span className="string">&quot;Cloud&quot;</span>
              <span className="bracket">]</span>
              <span className="punct">,</span>
            </div>
            <div className="code-line indent">
              <span className="key">&quot;hobbies&quot;</span>
              <span className="punct">:</span>
              <span className="string">&quot;Gaming, music, guitar, biking, tech tinkering, and more.&quot;</span>
            </div>
            <div className="code-line">
              <span className="bracket">{'}'}</span>
            </div>
          </div>
        </div>
      </div>
      <a className="profile-project-link" href="#projects">
        Explore my projects <ArrowUpRight size={16} />
      </a>
    </section>
  )
}

export default About
