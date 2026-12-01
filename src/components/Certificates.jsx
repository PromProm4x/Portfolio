import React, { useRef, useState } from 'react';
import { Award, Calendar, Eye, MapPin, Trophy, X } from 'lucide-react';
import { certificates } from '../data/certificates';
import { Reveal, SectionHeading } from './Shared';

export default function Certificates() {
  const [filter, setFilter] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);
  const dialogRef = useRef(null);

  const categories = ['All', 'Competition', 'Certificate'];
  const filtered = certificates.filter(
    (c) => filter === 'All' || c.type === filter
  );

  function openPhoto(item) {
    setActivePhoto(item);
    dialogRef.current?.showModal();
  }

  function handleBackdropClick(e) {
    if (e.target === dialogRef.current) {
      dialogRef.current.close();
    }
  }

  return (
    <section id="certificates" className="section section-border">
      <div className="container">
        <Reveal>
          <div className="section-top">
            <SectionHeading
              eyebrow="HONORS & ACHIEVEMENTS"
              title={<>Competitions & <span className="muted-heading">Certificates.</span></>}
              description="National challenges, robotics championship honors, and official credentials earned through technical competitions and academic excellence."
            />
            <span className="section-index">03 / ACHIEVEMENTS</span>
          </div>
        </Reveal>

        <div className="filter-bar" aria-label="Filter achievements">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={filter === cat ? 'selected' : ''}
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
            >
              {cat === 'All' ? 'All (5)' : cat === 'Competition' ? 'National Competitions (3)' : 'Certificates (2)'}
            </button>
          ))}
        </div>

        <div className="achievement-grid">
          {filtered.map((item) => (
            <Reveal key={item.id}>
              <article className="achievement-card">
                <div className="achievement-visual" onClick={() => openPhoto(item)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') openPhoto(item); }}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="achievement-badge">
                    {item.type === 'Competition' ? <Trophy size={13} /> : <Award size={13} />}
                    <span>{item.badge}</span>
                  </div>
                  <div className="achievement-overlay">
                    <span className="view-btn">
                      <Eye size={15} /> View Photo
                    </span>
                  </div>
                </div>

                <div className="achievement-body">
                  <div className="achievement-meta">
                    <span className="type-tag">{item.type.toUpperCase()}</span>
                    <span className="date-tag"><Calendar size={12} /> {item.date}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <div className="achievement-award">★ {item.award}</div>
                  <p className="achievement-issuer"><MapPin size={13} /> {item.issuer} · {item.location}</p>
                  <p className="achievement-desc">{item.description}</p>

                  <div className="tag-row">
                    {item.tags?.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        className="photo-dialog"
        ref={dialogRef}
        onClick={handleBackdropClick}
        onClose={() => setActivePhoto(null)}
        aria-labelledby="photo-dialog-title"
      >
        <div className="dialog-head">
          <span className="eyebrow">
            <span /> {activePhoto?.type === 'Competition' ? 'NATIONAL COMPETITION' : 'OFFICIAL CERTIFICATE'}
          </span>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close photo preview"
          >
            <X size={20} />
          </button>
        </div>

        {activePhoto && (
          <div className="dialog-photo-wrap">
            <img src={activePhoto.image} alt={activePhoto.title} className="dialog-photo" />
            <div className="dialog-photo-info">
              <h2 id="photo-dialog-title">{activePhoto.title}</h2>
              <div className="achievement-award dialog-award">★ {activePhoto.award}</div>
              <p className="achievement-issuer"><MapPin size={13} /> {activePhoto.issuer} · {activePhoto.location}</p>
              <p className="achievement-desc">{activePhoto.description}</p>
              <div className="tag-row">
                {activePhoto.tags?.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
