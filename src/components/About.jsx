import React from 'react';
import { ArrowUpRight, BriefcaseBusiness, Layers3, HeartHandshake, BadgeCheck } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal,SectionHeading } from './Shared';
const icons={experience:BriefcaseBusiness,projects:Layers3,clients:HeartHandshake,satisfaction:BadgeCheck};
export default function About(){return <section id="about" className="section"><div className="container about-layout"><Reveal><SectionHeading eyebrow="A LITTLE INTRODUCTION" title={<>Learning with curiosity.<br/><span className="muted-heading">Building with purpose.</span></>}/><p className="body-copy">{profile.about}</p><a className="text-link" href="#contact">Learn More About Me <ArrowUpRight size={16}/></a></Reveal><div className="stats-grid">{profile.stats.map((s,i)=>{const Icon=icons[s.icon]||BadgeCheck;return <Reveal key={s.label} delay={i*.06}><div className="stat-card"><div className="icon-box"><Icon size={19}/></div><strong>{s.value || '—'}</strong><span>{s.label}</span></div></Reveal>})}</div></div></section>}
