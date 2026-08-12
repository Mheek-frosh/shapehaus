import { useEffect } from "react";

const pathways = [
  {
    step: "01",
    title: "Restore",
    copy: "Reconnect with breath, pelvic floor, and deep core before intensity enters the room.",
    meta: "Weeks 0–6+",
  },
  {
    step: "02",
    title: "Rebuild",
    copy: "Layer in stability and whole-body strength with progressions that respect your recovery.",
    meta: "When cleared",
  },
  {
    step: "03",
    title: "Return",
    copy: "Move toward the activities you miss with confidence, capacity, and fewer question marks.",
    meta: "At your pace",
  },
];

const week = [
  { day: "MON", type: "Core", minutes: "12 min", tone: "blue" },
  { day: "TUE", type: "Walk", minutes: "20 min", tone: "mint" },
  { day: "WED", type: "Reset", minutes: "8 min", tone: "soft" },
  { day: "THU", type: "Strength", minutes: "18 min", tone: "blue" },
  { day: "FRI", type: "Rest", minutes: "No guilt", tone: "white" },
];

function MedicalMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`medical-mark${inverse ? " medical-mark--inverse" : ""}`} aria-hidden="true">
      <span className="medical-mark__cross" />
      <span className="medical-mark__staff">⚕</span>
    </span>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Shapehaus home">
          <MedicalMark />
          <span>shapehaus</span>
        </a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#method">Method</a>
          <a href="#rhythm">Your week</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-cta" href="#start">Start gently <Arrow /></a>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-orbit hero-orbit--left" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--right" aria-hidden="true" />

          <div className="hero-copy">
            <p className="eyebrow hero-load hero-load--1"><span /> Ready when you are</p>
            <h1 className="hero-load hero-load--2">
              Your body deserves<br />
              <em>this reset.</em>
            </h1>
            <p className="hero-intro hero-load hero-load--3">
              A clearer, kinder guide to rebuilding strength after childbirth—one useful step at a time.
            </p>
            <div className="hero-actions hero-load hero-load--4">
              <a className="button button--white" href="#method">Explore your path <Arrow /></a>
              <a className="text-link" href="#rhythm">See a sample week <span aria-hidden="true">↓</span></a>
            </div>
          </div>

          <aside className="hero-card hero-load hero-load--4" aria-label="Recovery snapshot">
            <div className="hero-card__topline">
              <span>Recovery snapshot</span>
              <span className="status-dot">Guide 01</span>
            </div>
            <div className="recovery-dial">
              <div className="recovery-dial__inner">
                <strong>3</strong>
                <span>foundations</span>
              </div>
            </div>
            <div className="hero-card__legend">
              <span><i className="dot dot--white" /> Breath</span>
              <span><i className="dot dot--sky" /> Core</span>
              <span><i className="dot dot--mint" /> Strength</span>
            </div>
            <p>Progress isn’t linear. Your plan shouldn’t pretend it is.</p>
          </aside>

          <div className="hero-footnote hero-load hero-load--4">
            <span>Evidence-informed</span><span>Postpartum-specific</span><span>Built for real life</span>
          </div>
        </section>

        <section className="signal-bar" aria-label="Shapehaus principles">
          <p>Less pressure. More clarity.</p>
          <div><span>01</span> Listen</div>
          <div><span>02</span> Layer</div>
          <div><span>03</span> Load</div>
        </section>

        <section className="section method" id="method">
          <div className="section-heading" data-reveal>
            <p className="kicker">The Shapehaus method</p>
            <h2>Strength starts with<br /><em>what you feel.</em></h2>
            <p>Three phases. No rigid timeline. Just a practical way to understand where you are and what comes next.</p>
          </div>

          <div className="pathway-grid">
            {pathways.map((item, index) => (
              <article className="pathway-card" data-reveal style={{ "--delay": `${index * 100}ms` } as React.CSSProperties} key={item.step}>
                <div className="pathway-card__head">
                  <span>{item.step}</span>
                  <span className="pathway-icon" aria-hidden="true">{index === 0 ? "◌" : index === 1 ? "⊕" : "↗"}</span>
                </div>
                <div>
                  <p className="pathway-card__meta">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section facts" id="about">
          <div className="facts-copy" data-reveal>
            <p className="kicker kicker--light">Start with the signal</p>
            <h2>Your body is giving you data.<br /><em>We help you read it.</em></h2>
            <p>Recovery can be quiet, uneven, and deeply individual. Shapehaus turns the noise into a few useful signals—without turning your body into a problem to solve.</p>
            <a className="button button--outline" href="#start">Know your next step <Arrow /></a>
          </div>
          <div className="facts-grid" data-reveal>
            <article><strong>01</strong><span>Pressure</span><p>Heaviness, leaking, or bulging are cues to pause and adjust.</p></article>
            <article><strong>02</strong><span>Breath</span><p>Exhale with effort to coordinate your core—not to brace harder.</p></article>
            <article><strong>03</strong><span>Energy</span><p>Your capacity today matters more than the plan you wrote yesterday.</p></article>
            <article className="facts-note"><MedicalMark inverse /><p>Symptoms deserve qualified care, not guesswork.</p></article>
          </div>
        </section>

        <section className="section rhythm" id="rhythm">
          <div className="section-heading section-heading--split" data-reveal>
            <div>
              <p className="kicker">A kinder weekly rhythm</p>
              <h2>Small sessions.<br /><em>Real momentum.</em></h2>
            </div>
            <p>A sample week that bends around feeds, naps, work, and the life actually happening around you.</p>
          </div>

          <div className="week-board" data-reveal>
            <div className="week-board__label">
              <span>Week 04</span>
              <span>47 min total</span>
            </div>
            <div className="week-grid">
              {week.map((item) => (
                <article className={`day-card day-card--${item.tone}`} key={item.day}>
                  <span className="day-card__day">{item.day}</span>
                  <div className="day-card__pulse" aria-hidden="true"><span /></div>
                  <div><strong>{item.type}</strong><span>{item.minutes}</span></div>
                </article>
              ))}
            </div>
            <p className="week-board__note"><span aria-hidden="true">+</span> Rest is part of the programme, not a break from it.</p>
          </div>
        </section>

        <section className="final-cta" id="start">
          <div className="final-cta__mark"><MedicalMark inverse /></div>
          <p className="eyebrow"><span /> Your pace is the plan</p>
          <h2>Meet your body<br /><em>where it is.</em></h2>
          <p>Begin with the foundation guide—a calm ten-minute check-in for breath, core, and comfort.</p>
          <a className="button button--white" href="mailto:hello@shapehaus.co">Start with the foundation <Arrow /></a>
        </section>
      </main>

      <footer>
        <a className="brand brand--footer" href="#top"><MedicalMark /><span>shapehaus</span></a>
        <p>Postpartum strength, without the pressure.</p>
        <div><a href="#method">Method</a><a href="#about">Safety</a><a href="mailto:hello@shapehaus.co">Contact</a></div>
        <small>Educational only. Shapehaus does not replace advice from your doctor or pelvic health physiotherapist.</small>
        <span className="footer-year">© 2026 Shapehaus</span>
      </footer>
    </>
  );
}

export default App;
