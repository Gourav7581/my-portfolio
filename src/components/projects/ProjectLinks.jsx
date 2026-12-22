import {ArrowUpRight} from 'lucide-react';

export default function ProjectLinks({project: {name, url, github}}) {
  if (!url && !github) return null;
  return <div className="project-links">
    {url && <a href={url} aria-label={'Live demo of '+name} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}
    {github && <a href={github} aria-label={name+' on GitHub'} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>}
  </div>;
}
