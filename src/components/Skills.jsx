import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { skills } from '../data/skills';
import { Reveal, SectionHeading } from './Shared';

export default function Skills() {
  const reduced = useReducedMotion();
  return (
    <section id="skills" className="section section-border">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="TECHNICAL TOOLKIT"
            title={<>Skills & <span className="muted-heading">Technologies.</span></>}
            description="Core programming languages, frameworks, and tools applied across full-stack web applications, software, and national challenges."
          />
        </Reveal>
        <div className="skills-grid">
          {skills.map((s, i) => {
            const level = typeof s.level === 'number' ? Math.min(100, Math.max(0, s.level)) : 85;
            return (
              <Reveal key={s.name} delay={(i % 3) * 0.05}>
                <div className="skill-card">
                  <div className="skill-top">
                    <span className="skill-icon">{s.symbol}</span>
                    <span className="skill-level">{level}%</span>
                  </div>
                  <h3>{s.name}</h3>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-label={`${s.name} proficiency`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={level}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: reduced ? 0 : 1 }}
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
