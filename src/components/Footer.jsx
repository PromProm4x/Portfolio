import React from 'react';
import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import { Socials } from './Shared';
export default function Footer(){return <footer><div className="container footer-inner"><div><a className="brand" href="#home"><span className="brand-mark">RP</span> {profile.firstName}<span className="brand-dot">.</span></a><p>© {new Date().getFullYear()} {profile.name}. Made with ♥ by {profile.shortName}.</p></div><div className="footer-right"><Socials/><a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={18}/></a></div></div></footer>}
