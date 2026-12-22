import {useState} from 'react';
import {Building2, Mountain, Smartphone} from 'lucide-react';
import ProjectLinks from './ProjectLinks';

const posters = {
  'HotelOps Web ERP': ['erp','HotelOps',Building2],
  'HotelOps Mobile App': ['mobile','HotelOps',Smartphone],
  ExplorePlace: ['travel','ExplorePlace',Mountain],
};

// Only approved screenshots may replace the typographic artwork.
function ProjectArt({project}) {
  const [failed,setFailed] = useState(false);
  const [kind,label,Icon] = posters[project.name];
  return <div className={'art '+kind} aria-hidden="true">
    <div className="device">
      {project.screenshot && !failed ? <img src={project.screenshot} loading="lazy" decoding="async" onError={()=>setFailed(true)} alt=""/> :
        <div className="wordmark"><Icon strokeWidth={1.4}/><span>{label}</span></div>}
    </div>
  </div>;
}

export default function FeaturedProject({project}) {
  const {name, type, category, description, features, tech, stack = tech} = project;
  return <article className="feature">
    <ProjectArt project={project}/>
    <div className="feature-copy">
      <small><strong>{category}</strong> / {type}</small>
      <h3>{name}</h3>
      <p>{description}</p>
      <ul className="feature-points">{features.slice(0,4).map(item => <li key={item}>{item}</li>)}</ul>
      <div className="feature-foot">
        <ul className="tags">{stack.map(item => <li key={item}>{item}</li>)}</ul>
        <ProjectLinks project={project}/>
      </div>
    </div>
  </article>;
}
