import { useState, type FormEvent } from 'react';
import { ArrowDownRight, ArrowRight, Check, Compass, Layers3, Sparkles } from 'lucide-react';

type FormStatus = 'idle' | 'success' | 'error';

const benefits = [
  {
    number: '01',
    icon: Compass,
    title: 'Learn with direction',
    description: 'Build practical skills around a clear path, not a collection of disconnected tutorials.',
  },
  {
    number: '02',
    icon: Layers3,
    title: 'Work with real tools',
    description: 'Get closer to the platforms, workflows and ways of thinking used across the industry.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Prepare for what’s next',
    description: 'Turn what you learn into useful knowledge you can keep developing and put into practice.',
  },
];

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [message, setMessage] = useState('');
  const [attempted, setAttempted] = useState(false);

  const emailInvalid = attempted && !isValidEmail(email);
  const nameInvalid = attempted && name.trim().length < 2;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setStatus('idle');
    setMessage('');

    if (name.trim().length < 2) {
      setStatus('error');
      setMessage('Please enter your name (at least 2 characters).');
      return;
    }

    if (!isValidEmail(email)) {
      setStatus('error');
      setMessage('Enter a valid email address to continue.');
      return;
    }

    // Demo-only failure path: use an address containing “error” to preview a server error.
    if (email.trim().toLowerCase().includes('error')) {
      setStatus('error');
      setMessage('We could not process your request. Please try again.');
      return;
    }

    // This task has no backend. Simulate a successful request without storing personal data.
    setStatus('success');
    setMessage(`Thanks, ${name.trim().split(/\s+/)[0]}. Your demo submission was successful.`);
    setName('');
    setEmail('');
    setAttempted(false);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Zics Data Technologies home">
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span className="brand-name">ZICS<span>DATA TECHNOLOGIES</span></span>
        </a>
        <a className="header-link" href="#why-zics">Why Zics <ArrowDownRight size={15} aria-hidden="true" /></a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> THE NEXT CHAPTER STARTS HERE</p>
          <h1 id="hero-title">Build skills.<br /><em>Build what’s</em><br />next.</h1>
          <p className="hero-description">A more practical way to grow in tech. Get ready to learn the tools, understand the work and move with the industry.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#waitlist">Get early access <ArrowRight size={17} aria-hidden="true" /></a>
            <span className="hero-note">A smarter start begins with curiosity.</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract illustration representing connected technology and learning">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-orbit orbit-three" />
          <div className="art-core"><span className="core-cross">✳</span><span className="core-label">LEARN / APPLY / GROW</span></div>
          <span className="art-tag tag-top">01 — EXPLORE</span>
          <span className="art-tag tag-right">02 — PRACTISE</span>
          <span className="art-tag tag-bottom">03 — PROGRESS</span>
          <span className="art-dot dot-one" /><span className="art-dot dot-two" /><span className="art-dot dot-three" />
        </div>
        <div className="hero-bottomline"><span>LEARN THE TOOLS. MASTER THE INDUSTRY.</span><span>01 / 03</span></div>
      </section>

      <section className="intro-strip" aria-label="Our approach">
        <p>Technology keeps moving.<br /><strong>Your learning should too.</strong></p>
        <p className="intro-side">The right skills open doors. The right approach helps you walk through them.</p>
      </section>

      <section className="benefits-section" id="why-zics" aria-labelledby="benefits-title">
        <div className="section-heading">
          <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> THE ZICS APPROACH</p>
          <h2 id="benefits-title">Less guesswork.<br /><em>More meaningful</em> progress.</h2>
          <p className="section-description">A learning experience shaped around the things that matter when you’re building a future in technology.</p>
        </div>
        <div className="benefit-list">
          {benefits.map(({ number, icon: Icon, title, description }) => (
            <article className="benefit-card" key={number}>
              <div className="benefit-top"><span>{number}</span><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="waitlist-section" id="waitlist" aria-labelledby="waitlist-title">
        <div className="waitlist-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> BE PART OF WHAT’S NEXT</p>
          <h2 id="waitlist-title">Your next step<br />starts <em>here.</em></h2>
          <p>Join the waitlist to hear when the next learning opportunity opens. Be among the first to know what we’re building.</p>
          <div className="waitlist-footnote"><span className="footnote-mark">✳</span><span>Learn the tools.<br />Master the industry.</span></div>
        </div>

        <div className="form-panel">
          <div className="form-heading"><span>EARLY ACCESS / 2027</span><span className="status-indicator"><i /> OPEN</span></div>
          <h3>Get on the list.</h3>
          <p className="form-subtitle">Leave your details and stay in the loop.</p>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label htmlFor="full-name">Your name</label>
              <input id="full-name" name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" value={name} onChange={(event) => { setName(event.target.value); setStatus('idle'); setMessage(''); }} aria-invalid={nameInvalid} aria-describedby={nameInvalid ? 'form-feedback' : undefined} />
            </div>
            <div className="field-group">
              <label htmlFor="email-address">Email address</label>
              <input id="email-address" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" value={email} onChange={(event) => { setEmail(event.target.value); setStatus('idle'); setMessage(''); }} aria-invalid={emailInvalid} aria-describedby={emailInvalid ? 'form-feedback' : undefined} />
            </div>
            <button className="button button-submit" type="submit">Join the waitlist <ArrowRight size={17} aria-hidden="true" /></button>
            <p className="privacy-note">No spam. Just useful updates when there’s something to share.</p>
            <div className={`form-feedback ${status}`} id="form-feedback" role="status" aria-live="polite">
              {status === 'success' && <Check size={17} aria-hidden="true" />}
              {message}
            </div>
          </form>
          <p className="demo-note">DEMO FORM · DETAILS ARE NOT STORED</p>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top" aria-label="Zics Data Technologies home">
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span className="brand-name">ZICS<span>DATA TECHNOLOGIES</span></span>
        </a>
        <p>Learn the tools. Master the industry.</p>
        <span className="footer-copy">© 2026 Zics Data Technologies</span>
      </footer>
    </main>
  );
}
