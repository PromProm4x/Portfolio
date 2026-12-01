import React from 'react';
import Education from '../components/Education';
import Certificates from '../components/Certificates';
import Navbar from '../components/Navbar';import Hero from '../components/Hero';import About from '../components/About';import Skills from '../components/Skills';import Projects from '../components/Projects';import Blog from '../components/Blog';import Testimonials from '../components/Testimonials';import Contact from '../components/Contact';import Footer from '../components/Footer';
export default function Home(){return <><a href="#main" className="skip-link">Skip to content</a><Navbar/><main id="main"><Hero/><About/><Education/><Skills/><Projects/><Certificates/><Blog/><Testimonials/><Contact/></main><Footer/></>}
