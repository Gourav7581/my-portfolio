import {experience} from '../data';
import {Scene, Stage} from '../components/cinematic/Scene';

export function Experience() {
  return <Scene id="experience" className="dark">
    <Stage id="experience">
      <h2 id="experience-title">Professional<br/>experience.</h2>
      <ol className="career-index">{experience.map((job,i) =>
        <li key={job.company}><a href={'#role-'+i}>
          <small>{job.date}</small><strong>{job.company}</strong>{job.role}
        </a></li>)}</ol>
    </Stage>
    {experience.map((job,i) => <article id={'role-'+i} className="wrap row" key={job.company}>
      <div><small>{job.date}</small><h3>{job.company}</h3></div>
      <div><strong>{job.role}</strong><ul>{job.items.map(item => <li key={item}>{item}</li>)}</ul></div>
    </article>)}
  </Scene>;
}
