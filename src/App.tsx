import { useState, type FormEvent } from 'react';
import { ArrowDownRight, ArrowRight, Check, Compass, Layers3, Sparkles } from 'lucide-react';

type FormStatus = 'idle' | 'success' | 'error';
const STORAGE_KEY = 'zics-waitlist-emails';

const benefits = [
  { number: '01', icon: Compass, title: 'A clearer learning path', description: 'Know what to focus on, why it matters and how each skill connects to the work you want to do.' },
  { number: '02', icon: Layers3, title: 'Tools used in the field', description: 'Become familiar with practical tools, workflows and problem-solving approaches used in technology.' },
  { number: '03', icon: Sparkles, title: 'Skills you can put to work', description: 'Build understanding you can apply to projects, collaboration and the next stage of your career.' },
];

function isValidEmail(value: string) {
  const email = value.trim();
  if (email.length > 254 || email.includes('..')) return false;
  return /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i.test(email)
    && !email.startsWith('.') && !email.endsWith('.');
}

function getSubmittedEmails(): string[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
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

    const normalisedEmail = email.trim().toLowerCase();
    if (name.trim().length < 2) {
      setStatus('error');
      setMessage('Please enter your name (at least 2 characters).');
      return;
    }
    if (!isValidEmail(normalisedEmail)) {
      setStatus('error');
      setMessage('Enter a valid email address, such as name@example.com.');
      return;
    }

    const submittedEmails = getSubmittedEmails();
    if (submittedEmails.includes(normalisedEmail)) {
      setStatus('error');
      setMessage('This email has already been submitted from this browser.');
      return;
    }

    // Demo-only failure path for demonstrating a request error.
    if (normalisedEmail.includes('error')) {
      setStatus('error');
      setMessage('We could not process your request. Please try again.');
      return;
    }

    // Demo storage is local to this browser; no details are sent to a server.
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...submittedEmails, normalisedEmail]));
    } catch {
      // Keep the demonstration usable if browser storage is disabled.
    }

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
        <a className="header-link" href="#why-zics">Explore the approach <ArrowDownRight size={15} aria-hidden="true" /></a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> PRACTICAL LEARNING. REAL-WORLD THINKING.</p>
          <h1 id="hero-title">Build skills.<br /><em>Make your</em><br />next move.</h1>
          <p className="hero-description">Technology moves quickly. Develop the practical knowledge to keep learning, solve real problems and take on new opportunities.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#waitlist">Join the waitlist <ArrowRight size={17} aria-hidden="true" /></a>
            <span className="hero-note">Get updates on upcoming learning opportunities.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration representing connected technology and learning">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
          <div className="art-core"><span className="core-cross">✳</span><span className="core-label">LEARN / APPLY / GROW</span></div>
          <span className="art-tag tag-top">01 — LEARN</span><span className="art-tag tag-right">02 — BUILD</span><span className="art-tag tag-bottom">03 — APPLY</span>
          <span className="art-dot dot-one" /><span className="art-dot dot-two" /><span className="art-dot dot-three" />
        </div>
      </section>

      <section className="intro-strip" aria-label="Our approach">
        <p>Learn with purpose.<br /><strong>Build with confidence.</strong></p>
        <p className="intro-side">A practical foundation helps turn curiosity into skills you can use.</p>
      </section>

      <section className="benefits-section" id="why-zics" aria-labelledby="benefits-title">
        <div className="section-heading">
          <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> WHAT YOU CAN EXPECT</p>
          <h2 id="benefits-title">Learning that connects<br /><em>to the real work.</em></h2>
          <p className="section-description">A focused approach to developing the knowledge and habits that matter in a changing technology industry.</p>
        </div>
        <div className="benefit-list">
          {benefits.map(({ number, icon: Icon, title, description }) => (
            <article className="benefit-card" key={number}>
              <div className="benefit-top"><span>{number}</span><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></div>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="waitlist-section" id="waitlist" aria-labelledby="waitlist-title">
        <div className="waitlist-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> UPDATES FROM ZICS</p>
          <h2>Get ready for<br /><em>what’s ahead.</em></h2>
          <p>Join the waitlist to hear when a new learning opportunity opens. We’ll share relevant updates as details become available.</p>
          <div className="waitlist-footnote"><span className="footnote-mark">✳</span><span>Learn the tools.<br />Master the industry.</span></div>
        </div>
        <div className="form-panel">
          <div className="form-heading"><span>EARLY ACCESS / 2027</span><span className="status-indicator"><i /> OPEN</span></div>
          <h3>Register your interest.</h3>
          <p className="form-subtitle">Add your details to receive updates.</p>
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
            <p className="privacy-note">Only occasional updates. No unnecessary messages.</p>
            <div className={`form-feedback ${status}`} id="form-feedback" role="status" aria-live="polite">
              {status === 'success' && <Check size={17} aria-hidden="true" />}
              {message}
            </div>
          </form>
          <p className="demo-note">DEMO FORM · DETAILS STAY IN THIS BROWSER ONLY</p>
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
