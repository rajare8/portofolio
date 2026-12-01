import Image from "next/image";
import { projects, experience, capabilities, links } from "./data";

export default function Home() {
  return (
    <>
      <nav className="nav" aria-label="Main">
        <div className="wrap">
          <a className="logo" href="#top" aria-label="Back to top">
            AFM<span>.</span>
          </a>
          <ul>
            <li><a className="link" href="#projects">Projects</a></li>
            <li><a className="link" href="#experience">Experience</a></li>
            <li><a className="link" href="#capabilities">Capabilities</a></li>
            <li><a className="link" href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main id="top">
        {/* Hero */}
        <header className="hero">
          <div className="wrap">
            <p className="meta">Commercial &amp; relationship professional, Indonesia</p>
            <h1>
              <span className="l1">Good relationships.</span>
              <span className="l2">Meaningful business.</span>
            </h1>

            <div className="hero-grid">
              <div>
                <p className="hero-name">Ahmad Fajar Muharam</p>
                <p className="hero-role">
                  Account management, business development, partnerships, and brand experiences.
                </p>
              </div>
              <div className="hero-side">
                <p>
                  I build meaningful connections between clients, businesses, and opportunities,
                  translating needs into practical solutions and well-executed experiences.
                </p>
                <a className="btn" href="#projects">
                  View projects <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <ul className="pillars">
              <li>Commercial thinking</li>
              <li>Human connection</li>
              <li>Hands-on execution</li>
            </ul>
          </div>
        </header>

        {/* About */}
        <section className="about" id="about">
          <div className="wrap grid">
            <h2>A people-first approach. A business-minded perspective.</h2>
            <div className="copy">
              <p>
                I’m an Indonesian professional focused on client relationships, commercial thinking,
                and practical execution.
              </p>
              <p>
                Across B2B sales, partnerships, brand activation, and customer experience, I connect
                business needs with practical solutions, keeping stakeholders aligned and details
                moving from conversation to delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <div className="wrap">
            <div className="sec-head">
              <h2>From connection to execution.</h2>
              <p>
                Selected projects across client management, business development, partnerships, and
                event execution.
              </p>
            </div>

            {projects.map((p) => (
              <article className="project" key={p.title}>
                <figure>
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 1120px) 100vw, 1120px"
                  />
                </figure>
                <div className="body">
                  <span className="tag">{p.client}</span>
                  <h3>{p.title}</h3>
                  <p className="lead">{p.lead}</p>

                  <div className="details">
                    <div>
                      <h4>My role</h4>
                      <p>{p.role}</p>
                    </div>

                    <div>
                      <h4>Contribution</h4>
                      {p.contribution && <p>{p.contribution}</p>}
                      {p.contributionGroups?.map((g) => (
                        <div key={g.title}>
                          <p className="sub">{g.title}</p>
                          <ul>
                            {g.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="outcome">
                      <h4>Verified outcomes</h4>
                      {p.outcome.big && <p className="big">{p.outcome.big}</p>}
                      <p className="big-label">{p.outcome.label}</p>
                      <p>{p.outcome.text}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="exp" id="experience">
          <div className="wrap">
            <div className="sec-head">
              <h2>The experience behind the work.</h2>
              <p>
                A career shaped by client relationships, business development, brand activation,
                operations, and hands-on experience across different industries.
              </p>
            </div>

            <ul className="timeline">
              {experience.map((e) => (
                <li key={e.when}>
                  <div className="when">{e.when}</div>
                  <div>
                    <h3>{e.title}</h3>
                    <p className="org">{e.org}</p>
                    <p>{e.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities">
          <div className="wrap">
            <div className="sec-head">
              <h2>Commercial instinct. Operational care.</h2>
              <p></p>
            </div>
            <div className="caps">
              {capabilities.map((c) => (
                <div className="cap" key={c.title}>
                  <h3>{c.title}</h3>
                  <ul>
                    {c.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="contact" id="contact">
          <div className="wrap">
            <h2>Let’s make good things happen.</h2>
            <p className="sub-copy">
              Open to opportunities, collaborations, and meaningful conversations.
            </p>
            <div className="links">
              <a href={links.email}>Email <span aria-hidden="true">↗</span></a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
            <footer>© 2026 Ahmad Fajar Muharam · Indonesia</footer>
          </div>
        </section>
      </main>
    </>
  );
}
