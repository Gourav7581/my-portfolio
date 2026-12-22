import {ArrowUpRight} from 'lucide-react';
import {profile} from '../profile';
import {Scene, Social, Stage} from '../components/cinematic/Scene';

export function Contact() {
  return <Scene id="contact" className="dark">
    <Stage id="contact" className="closing">
      <div data-cue="1.25" data-portrait="1.45" data-span="1.15">
        <h2 id="contact-title">Let’s talk.</h2>
        <a href={'mailto:'+profile.email}>{profile.email} <ArrowUpRight/></a>
        <a href={'tel:'+profile.phone.replaceAll(' ','')}>{profile.phone}</a>
        <p>{profile.location}</p>
        <Social/>
      </div>
    </Stage>
  </Scene>;
}
