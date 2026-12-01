import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Facebook, Github, Globe, Instagram, Linkedin, Music2, Send, Youtube } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';
export function Reveal({children, className = '', delay = 0}) { const reduced = useReducedMotion(); return <motion.div className={className} initial={reduced ? false : {opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,delay}}>{children}</motion.div>; }
export function SectionHeading({eyebrow,title,description}) { return <div className="section-heading"><div className="eyebrow"><span/> {eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>; }
const icons = { facebook: Facebook, github: Github, linkedin: Linkedin, instagram: Instagram, tiktok: Music2, telegram: Send, youtube: Youtube };
export function Socials() { return <div className="socials">{Object.entries(socialLinks).filter(([,url]) => typeof url === 'string' && /^https?:\/\//i.test(url.trim())).map(([name,url])=>{const Icon=icons[name.toLowerCase()]||Globe;return <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon size={17}/></a>})}</div> }
export function LinkButton({href,children,secondary=false}) {return <a className={`button ${secondary?'button-secondary':'button-primary'}`} href={href}>{children} {!secondary && <ArrowUpRight size={16}/>}</a>}
