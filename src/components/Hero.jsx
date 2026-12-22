import {ArrowDown, ArrowDownRight, Download} from 'lucide-react';
import {profile} from '../profile';
import {quickView} from './cinematic/scenes';
import {Social, SceneMedia} from './cinematic/Scene';

function parallax(event) {
  if (quickView || event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const x = (event.clientX / innerWidth - .5) * 22;
  event.currentTarget.style.setProperty('--drift', x + 'px');
}

export default function Hero() {
  return <section id="home" data-scene="home" className="hero" onPointerMove={parallax}
    onPointerLeave={e => e.currentTarget.style.removeProperty('--drift')}>
    <div className="wrap intro">
      <div className="copy">
        <h1><span>Hi, I'm</span> Gourav Rathi.</h1>
        <p className="role">{profile.role}</p>
        <p className="lead">I build enterprise web and mobile applications, connecting the tools hotel teams use every day with the APIs behind them.</p>
        <div className="actions">
          <a className="btn" href="#projects">View Projects <ArrowDownRight size={19}/></a>
          <a className="btn outline" href={profile.resume} download>Download Resume <Download size={17}/></a>
        </div>
        <Social/>
      </div>
      <SceneMedia id="home" className="photo" alt="Gourav Rathi"/>
      <a className="next" href="#about"><ArrowDown size={17}/> Scroll to explore</a>
      <div className="counter" role="img" aria-label="Introduction, scene 1 of 7">01 <i/> 07</div>
    </div>
  </section>;
}
