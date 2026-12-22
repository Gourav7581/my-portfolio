import {Plus} from 'lucide-react';
import ProjectLinks from './ProjectLinks';

export default function ProjectRow({project}) {
  const {name, type, category, description, features, tech} = project;
  return <article className="entry">
    <details>
      <summary>
        <span className="entry-name">{name}<small>{category === 'Company' && <strong>Company / </strong>}{type || category}</small></span>
        <span className="entry-blurb">{description || features.slice(0,3).join(', ')}</span>
        <span className="entry-tech">{tech.slice(0,3).join(', ')}</span>
        <Plus aria-hidden="true"/>
      </summary>
      <div className="entry-more">
        <ul className="tags">{tech.map(item => <li key={item}>{item}</li>)}</ul>
        <ul className="entry-points">{features.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </details>
    <ProjectLinks project={project}/>
  </article>;
}
