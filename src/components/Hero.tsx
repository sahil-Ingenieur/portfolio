export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="hero__eyebrow">
        Sahil / Senior Front-End Engineer
      </p>

      <h1 id="hero-title" className="hero__title">
        Thoughtful interfaces.
        <br />
        Reliable engineering.
      </h1>

      <p className="hero__lead">
        I build and ship web applications across financial services
        and retail, with a focus on React, TypeScript, and complex
        customer experiences.
      </p>

      <p className="hero__context">
        From financial research tools to checkout flows, I take
        ownership, work through unfamiliar problems, and follow
        through on delivery.
      </p>

      <div className="action-row">
        <a
          href="#selected-experience"
          className="button button--primary"
        >
          Explore my experience
          <span aria-hidden="true">↓</span>
        </a>

        <a
          href="mailto:sahilms091@gmail.com"
          className="button button--secondary"
        >
          Get in touch
        </a>
      </div>
    </section>
  )
}