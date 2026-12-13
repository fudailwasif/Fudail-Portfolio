import { useState } from 'react';
import { profile } from '../data/profile';
import Arrow from './Arrow';
import MagneticLink from './MagneticLink';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('Email copied to clipboard.');
    } catch {
      setCopyStatus('Copy unavailable. Select the email address to copy it.');
    }
  };
  return <section id="contact" tabIndex={-1} className="contact-section section-shell" aria-labelledby="contact-title"><div className="contact-top"><p className="eyebrow mono">06 / Let’s talk</p><span className="availability mono"><span className="status-dot" />{profile.availability}</span></div><h2 id="contact-title" data-split>Have something<br />worth building?</h2><div className="contact-bottom"><div className="contact-email-group"><MagneticLink className="email-link" href={`mailto:${profile.email}`}>{profile.email}<Arrow /></MagneticLink><button className="copy-email" type="button" onClick={copyEmail}>Copy email</button><span className="copy-status" role="status" aria-live="polite">{copyStatus}</span></div><div className="social-links">{profile.socials.map(link => <a className="text-link" key={link.label} href={link.url} target="_blank" rel="noreferrer">{link.label}<Arrow /><span className="sr-only"> (opens in a new tab)</span></a>)}{profile.resume && <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">Résumé<Arrow /><span className="sr-only"> (opens in a new tab)</span></a>}</div></div></section>;
}
