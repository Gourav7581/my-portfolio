import {useEffect} from 'react';
import Navbar from './components/Navbar';
import {Hero, About, Experience, Skills, Resume, Contact, Footer} from './components/Sections';
import Projects from './components/Projects';
import {quickView} from './components/cinematic/scenes';

export default function App() {
  useEffect(() => {
    if (quickView || matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }, {rootMargin:'0px 0px -4%'});
    document.querySelectorAll('.chapter h2,.feature,.row,.metric').forEach(el => observer.observe(el));
    const timeline = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('active-job', entry.isIntersecting);
    }, {rootMargin:'-38% 0px -55% 0px'});
    document.querySelectorAll('#experience article').forEach(el => timeline.observe(el));
    return () => { observer.disconnect(); timeline.disconnect(); };
  }, []);
  return <div className={quickView ? 'quick' : ''}>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar/>
    <main id="main">
      <Hero/>
      <About/>
      <Experience/>
      <Projects/>
      <Skills/>
      <Resume/>
      <Contact/>
    </main>
    <Footer/>
  </div>;
}
