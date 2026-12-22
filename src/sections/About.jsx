import {Education} from './Education';
import {Scene, Stage} from '../components/cinematic/Scene';

export function About() {
  return <Scene id="about">
    <Stage id="about" className="split">
      <div>
        <h2 id="about-title">My Journey</h2>
        <p>I’m a full stack and React Native developer based in Bikaner, India. I build enterprise applications for the web, Android and iOS, along with the REST APIs behind them.</p>
        <p>At Nile Hospitalities, I work on approvals, notifications and access controls for HotelOps ERP.</p>
        <div className="metric"><strong>≈50</strong><span>hotels supported<br/>by HotelOps ERP</span></div>
        <Education/>
      </div>
    </Stage>
  </Scene>;
}
