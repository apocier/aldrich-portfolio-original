import { homeCards } from '../data/portfolio'

function Hero() {
  return (
    <>
      <section className="main" id="home">
        <div className="main-card main-copy">
          <span className="eyebrow">Hello, I&apos;m Aldrich Jarl Ocier</span>
          <h1>
            Tech tinkerer.
            <br />
            Tech enthusiast.
          </h1>
          <p>
            I enjoy turning curious ideas into thoughtful digital experiences. This is my little corner of what I&apos;m capable of.
          </p>
          <p className="hero-quote">&ldquo;If it&apos;s broken, I could probably fix it.&rdquo;</p>
          <div className="cta-group">
            <a className="button" href="#contact">
              Let&apos;s connect
            </a>
            <a className="button secondary" href="#about">
              Explore profile
            </a>
          </div>
        </div>
      </section>

      <section className="summary-section" aria-label="Portfolio overview">
        {homeCards.map(({ title, description, href, link }) => (
          <article className="summary-card" key={title}>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <a href={href} className="link">
              {link} &rarr;
            </a>
          </article>
        ))}
      </section>
    </>
  )
}

export default Hero
