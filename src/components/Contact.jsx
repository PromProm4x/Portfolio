import React,{useState} from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal,SectionHeading,Socials } from './Shared';
export default function Contact(){
  const [feedback,setFeedback]=useState(''),[copied,setCopied]=useState(false);
  async function copy(){
    try{
      if(navigator?.clipboard?.writeText){
        await navigator.clipboard.writeText(profile.email);
      }else{
        const ta=document.createElement('textarea');
        ta.value=profile.email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(()=>setCopied(false),2000);
    }catch{
      setFeedback('Could not copy the email address. Please select it manually.');
    }
  }
  function submit(e){
    e.preventDefault();
    const form=e.currentTarget;
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const name=data.get('name');
    const subject=data.get('subject');
    const message=data.get('message');
    const mailto=`mailto:${profile.email}?subject=${encodeURIComponent(subject||'')}&body=${encodeURIComponent(`From: ${name}\n\n${message}`)}`;
    window.location.href=mailto;
    setFeedback(`Opening your email client to send your message to ${profile.email}.`);
  }
  return <section id="contact" className="section section-border"><div className="container contact-layout"><Reveal><SectionHeading eyebrow="LET’S CONNECT" title={<>Have a project <span className="muted-heading">in mind?</span></>} description="Have an idea, learning opportunity, or project to discuss? I’d love to hear from you."/><div className="contact-info"><div><Mail size={18}/>{profile.email?<><a href={`mailto:${profile.email}`}>{profile.email}</a><button className="copy-button" type="button" onClick={copy} aria-label="Copy email address">{copied?<Check size={15}/>:<Copy size={15}/>}</button>{copied&&<span className="sr-only" role="status">Email copied</span>}</>:<span>Add your email</span>}</div><div><Phone size={18}/>{profile.phone?<span>{profile.phone.split('/').map((num,idx)=>{const clean=num.trim();return <React.Fragment key={clean}>{idx>0&&' / '}<a href={`tel:${clean.replace(/\s+/g,'')}`}>{clean}</a></React.Fragment>})}</span>:<span>Add your phone number</span>}</div><div><MapPin size={18}/><span>{profile.location||'Add your location'}</span></div></div><Socials/></Reveal><Reveal><form className="contact-form" onSubmit={submit}><div className="form-row"><label>Full Name<input name="name" required minLength="2" placeholder="Your name" autoComplete="name"/></label><label>Email Address<input name="email" required type="email" placeholder="you@example.com" autoComplete="email"/></label></div><label>Subject<input name="subject" required placeholder="What’s this about?"/></label><label>Message<textarea name="message" required minLength="10" rows="5" placeholder="Tell me a little about your project..."/></label><button className="button button-primary" type="submit">Send Message <ArrowUpRight size={16}/></button><p className="form-note">Sends via your default email application directly to {profile.email}.</p>{feedback&&<p className="form-feedback" role="status">{feedback}</p>}</form></Reveal></div></section>}
