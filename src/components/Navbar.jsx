import React,{useEffect,useState} from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
const links=[['home','Home'],['about','About'],['education','Education'],['skills','Skills'],['projects','Projects'],['certificates','Certificates'],['blog','Blog'],['contact','Contact']];
export default function Navbar(){const [open,setOpen]=useState(false),[active,setActive]=useState('home'),[progress,setProgress]=useState(0);
useEffect(()=>{
  const onScroll=()=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    setProgress(max>0?window.scrollY/max*100:0);
    if(max>0&&window.scrollY>=max-40){
      setActive('contact');
      return;
    }
    let current='home';
    links.forEach(([id])=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=160)current=id});
    setActive(current);
  };
  const onKeyDown=(e)=>{if(e.key==='Escape')setOpen(false)};
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('keydown',onKeyDown);
  return()=>{
    window.removeEventListener('scroll',onScroll);
    window.removeEventListener('keydown',onKeyDown);
  };
},[]);
return <header className="nav-wrap"><div className="scroll-progress" style={{width:`${progress}%`}}/><div className="nav container"><a className="brand" href="#home" aria-label="Home"><span className="brand-mark">RP</span> {profile.firstName}<span className="brand-dot">.</span></a><nav className={`nav-links ${open?'open':''}`} aria-label="Main navigation">{links.map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)} className={active===id?'active':''} aria-current={active===id?'location':undefined}>{label}</a>)}<a className="mobile-hire" href="#contact" onClick={()=>setOpen(false)}>Let’s talk <ArrowUpRight size={15}/></a></nav><a href="#contact" className="nav-cta">Hire Me <ArrowUpRight size={15}/></a><button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>}
