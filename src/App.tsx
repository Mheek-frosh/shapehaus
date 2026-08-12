import { useEffect } from "react";

const bookingUrl =
  import.meta.env.VITE_BREELY_BOOKING_URL?.trim() || "https://www.breely.com/";

const services = [
  {
    step: "01",
    title: "Pelvic floor",
    copy: "Learn how to relax, lift, and strengthen the muscles that support your bladder, bowel, uterus, and pelvis.",
    meta: "Control + support",
    icon: "◌",
  },
  {
    step: "02",
    title: "Core + abs",
    copy: "Reconnect your breath with the deep abdominal muscles and build strength without pressure, pain, or doming.",
    meta: "Connection + control",
    icon: "⊕",
  },
  {
    step: "03",
    title: "Full-body strength",
    copy: "Progress into practical strength for lifting, carrying, walking, training, and feeling capable in daily life.",
    meta: "Confidence + capacity",
    icon: "↗",
  },
];

const week = [
  { day: "MON", type: "Pelvic floor", minutes: "10 min", tone: "blue" },
  { day: "TUE", type: "Walk", minutes: "20 min", tone: "mint" },
  { day: "WED", type: "Deep core", minutes: "8 min", tone: "soft" },
  { day: "THU", type: "Strength", minutes: "18 min", tone: "blue" },
  { day: "FRI", type: "Rest", minutes: "Recovery", tone: "white" },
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

function BookingLink({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a className={className} href={bookingUrl} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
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
          <MedicalMark inverse />
          <span>shapehaus</span>
        </a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#rhythm">Your week</a>
          <a href="#about">About</a>
        </nav>
        <BookingLink className="header-cta">Book assessment <Arrow /></BookingLink>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-orbit hero-orbit--left" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--right" aria-hidden="true" />

          <div className="hero-copy">
            <p className="eyebrow hero-load hero-load--1"><span /> Postpartum strength, personally guided</p>
            <h1 className="hero-load hero-load--2">
              Rebuild from<br />
              <em>the inside out.</em>
            </h1>
            <p className="hero-intro hero-load hero-load--3">
              One-to-one support to strengthen your pelvic floor, reconnect your abdominal muscles, and return to movement with confidence after childbirth.
            </p>
            <div className="hero-actions hero-load hero-load--4">
              <BookingLink className="button button--white">Book an assessment <Arrow /></BookingLink>
              <a className="text-link" href="#services">Explore services <span aria-hidden="true">↓</span></a>
            </div>
          </div>

          <aside className="hero-card hero-load hero-load--4" aria-label="Your strength foundations">
            <div className="hero-card__topline">
              <span>Your foundation</span>
              <span className="status-dot">1:1 care</span>
            </div>
            <div className="recovery-dial">
              <div className="recovery-dial__inner">
                <strong>3</strong>
                <span>focus areas</span>
              </div>
            </div>
            <div className="hero-card__legend">
              <span><i className="dot dot--white" /> Pelvic</span>
              <span><i className="dot dot--sky" /> Core</span>
              <span><i className="dot dot--mint" /> Strength</span>
            </div>
            <p>A personal plan for the body you have today.</p>
          </aside>

          <div className="hero-footnote hero-load hero-load--4">
            <span>Postpartum-specific</span><span>Core-aware</span><span>Progressive strength</span>
          </div>
        </section>

        <section className="signal-bar" aria-label="Shapehaus principles">
          <p>Strong doesn’t have to mean rushed.</p>
          <div><span>01</span> Assess</div>
          <div><span>02</span> Reconnect</div>
          <div><span>03</span> Strengthen</div>
        </section>

        <section className="image-story" aria-label="Personal postpartum support">
          <figure className="image-story__main" data-reveal>
            <img
              src="https://images.unsplash.com/photo-1758599879133-e1f34aeccf63?auto=format&fit=crop&fm=jpg&q=82&w=1600"
              alt="Woman practising a gentle floor-based movement on a yoga mat"
            />
            <figcaption><span>01</span> Move with control</figcaption>
          </figure>
          <div className="image-story__copy" data-reveal>
            <p className="kicker">Care that fits real life</p>
            <h2>Feel supported.<br /><em>Feel like you.</em></h2>
            <p>Whether you are weeks or years postpartum, we begin with your symptoms, your goals, and your current capacity—not a generic timeline.</p>
            <div className="image-story__mini">
              <img
                src="https://images.unsplash.com/photo-1756982784848-ef068d7313a5?auto=format&fit=crop&fm=jpg&q=82&w=900"
                alt="Mother resting outside with her baby"
              />
              <div><strong>Built around motherhood</strong><span>Short, focused sessions that work with the life you are living.</span></div>
            </div>
          </div>
        </section>

        <section className="section method" id="services">
          <div className="section-heading" data-reveal>
            <p className="kicker">Shapehaus services</p>
            <h2>The muscles that support<br /><em>everything else.</em></h2>
            <p>Focused coaching for pelvic-floor function, abdominal reconnection, and whole-body strength after pregnancy and birth.</p>
          </div>

          <div className="pathway-grid">
            {services.map((item, index) => (
              <article className="pathway-card" data-reveal style={{ "--delay": `${index * 100}ms` } as React.CSSProperties} key={item.step}>
                <div className="pathway-card__head">
                  <span>{item.step}</span>
                  <span className="pathway-icon" aria-hidden="true">{item.icon}</span>
                </div>
                <div>
                  <p className="pathway-card__meta">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <BookingLink className="card-link">Book this service <Arrow /></BookingLink>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section facts" id="about">
          <div className="facts-copy" data-reveal>
            <p className="kicker kicker--light">Start with an assessment</p>
            <h2>Your body is giving you data.<br /><em>We help you read it.</em></h2>
            <p>Pelvic-floor and abdominal strengthening is not one-size-fits-all. We look at breath, pressure, symptoms, movement, and everyday demands before progressing your plan.</p>
            <BookingLink className="button button--outline">Schedule on Breely <Arrow /></BookingLink>
          </div>
          <div className="facts-grid" data-reveal>
            <article><strong>01</strong><span>Pelvic floor</span><p>Build lift, endurance, relaxation, and better coordination—not just harder squeezing.</p></article>
            <article><strong>02</strong><span>Deep core</span><p>Coordinate breath and abdominal tension while managing pressure and doming.</p></article>
            <article><strong>03</strong><span>Daily strength</span><p>Prepare for carrying, lifting, walking, work, and the activities you miss.</p></article>
            <article className="facts-note"><MedicalMark inverse /><p>Pain, heaviness, leaking, or bulging deserve individual care.</p></article>
          </div>
        </section>

        <section className="section rhythm" id="rhythm">
          <div className="section-heading section-heading--split" data-reveal>
            <div>
              <p className="kicker">A realistic weekly rhythm</p>
              <h2>Focused sessions.<br /><em>Real progress.</em></h2>
            </div>
            <p>A sample week that builds pelvic-floor and core strength while leaving space for feeding, work, sleep, and recovery.</p>
          </div>

          <div className="week-board" data-reveal>
            <div className="week-board__label">
              <span>Sample week</span>
              <span>56 min total</span>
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
            <p className="week-board__note"><span aria-hidden="true">+</span> Your plan is adapted to symptoms, healing, and current capacity.</p>
          </div>
        </section>

        <section className="final-cta" id="start">
          <div className="final-cta__mark"><MedicalMark inverse /></div>
          <p className="eyebrow"><span /> Your next step, made simple</p>
          <h2>Start with a<br /><em>personal assessment.</em></h2>
          <p>Choose a time through Breely and let’s create a focused plan for your pelvic floor, abdominal muscles, and return to strength.</p>
          <BookingLink className="button button--white">Book on Breely <Arrow /></BookingLink>
        </section>
      </main>

      <footer>
        <a className="brand brand--footer" href="#top"><MedicalMark /><span>shapehaus</span></a>
        <p>Pelvic floor. Core. Confidence.</p>
        <div><a href="#services">Services</a><a href="#about">Safety</a><BookingLink className="footer-booking">Book</BookingLink></div>
        <small>Educational fitness support only. Shapehaus does not replace assessment or advice from your doctor or pelvic-health physiotherapist.</small>
        <span className="footer-year">© 2026 Shapehaus</span>
        <small className="photo-credit">Photography: Vitaly Gariev and Seljan Salimova via Unsplash.</small>
      </footer>
    </>
  );
}

export default App;
