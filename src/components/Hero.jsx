import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Braces, Code2, Download, ExternalLink, Sparkles, UserRound, X } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal, Socials } from './Shared';

function TypedRole() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (reduced) return;
    let n = 0, interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        n++;
        setCount(n);
        if (n >= profile.role.length) clearInterval(interval);
      }, 85);
    }, 400);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [reduced]);
  return (
    <span aria-label={profile.role}>
      <span aria-hidden="true">
        {reduced ? profile.role : profile.role.slice(0, count)}
        <span className="cursor">_</span>
      </span>
    </span>
  );
}

export default function Hero() {
  const [cvOpen, setCvOpen] = useState(false);
  const cvDialogRef = useRef(null);

  function openCv() {
    setCvOpen(true);
    cvDialogRef.current?.showModal();
  }

  function handleBackdropClick(e) {
    if (e.target === cvDialogRef.current) {
      cvDialogRef.current.close();
    }
  }

  return (
    <section id="home" className="hero container">
      <div className="hero-copy">
        <Reveal>
          <div className="availability">
            <span className="pulse-dot" /> HELLO, I’M <span className="availability-line" />
          </div>
          <h1>
            {profile.firstName}
            <br />
            <span className="gradient-text">{profile.lastName}.</span>
          </h1>
          <p className="hero-name">
            <TypedRole /> <span className="hero-name-dot">·</span> {profile.education?.abbreviation || 'N.P.I.A.'}
          </p>
          <p className="hero-subtitle">I build things for the web.</p>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View My Work <ArrowUpRight size={17} />
            </a>
            {profile.cv ? (
              <button type="button" className="button button-secondary" onClick={openCv}>
                Download CV <Download size={16} />
              </button>
            ) : (
              <span className="button button-disabled" title="Add your CV path in src/data/profile.js">
                Download CV <Download size={16} />
              </span>
            )}
          </div>
          <div className="hero-tech">
            <span>FIND ME ON</span>
            <div className="tech-divider" />
            <Socials />
          </div>
        </Reveal>
      </div>

      <Reveal className="hero-art">
        <div className="portrait-orbit orbit-one" />
        <div className="portrait-orbit orbit-two" />
        <div className="portrait">
          <div className="portrait-glow" />
        </div>
        {profile.image ? (
          <img className="hero-portrait" src={profile.image} alt={`Portrait of ${profile.name || 'Roeun Phearom'}`} />
        ) : (
          <div className="portrait-placeholder">
            <UserRound size={70} strokeWidth={1} />
            <span>YOUR PHOTO HERE</span>
          </div>
        )}
        <div className="code-float">
          <div className="code-top">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
            <span>developer.js</span>
            <Code2 size={14} />
          </div>
          <div className="code-lines">
            <div>
              <span>const</span> developer = {'{'}
            </div>
            <div className="indent">
              name: <em>"{profile.shortName}"</em>,
            </div>
            <div className="indent">
              focus: <em>"full-stack development"</em>,
            </div>
            <div className="indent">
              build: <em>"with purpose"</em>
            </div>
            <div>{'}'};</div>
          </div>
        </div>
        <div className="floating-icon">
          <Braces size={21} />
        </div>
        <span className="art-sparkle">
          <Sparkles size={23} />
        </span>
        <span className="art-index">{profile.location ? profile.location.toUpperCase() : ''}</span>
      </Reveal>

      <a href="#about" className="scroll-cue">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>

      <dialog
        className="cv-dialog"
        ref={cvDialogRef}
        onClick={handleBackdropClick}
        onClose={() => setCvOpen(false)}
        aria-labelledby="cv-dialog-title"
      >
        <div className="dialog-head">
          <div>
            <span className="eyebrow">
              <span /> CURRICULUM VITAE
            </span>
            <h2 id="cv-dialog-title" className="cv-dialog-title">
              {profile.name} — CV
            </h2>
          </div>
          <div className="cv-dialog-actions">
            <a className="cv-action-btn" href={profile.cv} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} /> Open
            </a>
            <a className="cv-action-btn cv-action-primary" href={profile.cv} download="Roeun-Phearom-CV.pdf">
              <Download size={15} /> Save PDF
            </a>
            <button type="button" onClick={() => cvDialogRef.current?.close()} aria-label="Close CV preview">
              <X size={20} />
            </button>
          </div>
        </div>

        {cvOpen && profile.cv && (
          <div className="cv-frame-wrap">
            <object data={`${profile.cv}#view=FitH`} type="application/pdf" className="cv-frame">
              <div className="cv-fallback">
                <p>PDF preview is not supported in this browser.</p>
                <a className="button button-primary" href={profile.cv} download="Roeun-Phearom-CV.pdf">
                  Download CV PDF <Download size={16} />
                </a>
              </div>
            </object>
          </div>
        )}
      </dialog>
    </section>
  );
}
