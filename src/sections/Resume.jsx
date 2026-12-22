import {ArrowUpRight, Download, FileText} from 'lucide-react';
import {profile} from '../profile';
import {Scene, Stage} from '../components/cinematic/Scene';

export function Resume() {
  return <Scene id="resume">
    <Stage id="resume" className="resume">
      <div>
        <h2 id="resume-title">My resume.</h2>
        <a className="resume-page" href={profile.resume} target="_blank" rel="noreferrer">
          <img data-cue="1.45" data-portrait="1.35" data-span="1.55" src={profile.thumbnail} width="54" height="70" loading="lazy" alt="Preview the first page of Gourav’s resume"/>
          <FileText size={19}/> {profile.resume.split("/").pop()}</a>
        <div className="actions">
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Preview PDF <ArrowUpRight size={18}/></a>
          <a className="btn outline" href={profile.resume} download>Download Resume <Download size={17}/></a>
        </div>
      </div>
    </Stage>
  </Scene>;
}
