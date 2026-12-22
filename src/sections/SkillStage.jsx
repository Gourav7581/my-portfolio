import {Stage} from '../components/cinematic/Scene';
import {skills} from '../data';

// Core technologies lead each row. Values are symbol ids in technology.svg.
const logos = {
  'React.js':'react', JavaScript:'javascript', 'React Native':'react',
  'Node.js':'nodedotjs', 'Express.js':'express', RabbitMQ:'rabbitmq',
  PostgreSQL:'postgresql', MongoDB:'mongodb',
  'Microsoft Azure':'microsoftazure', Docker:'docker', Git:'git', GitHub:'github',
};

export default function SkillStage() {
  return <Stage id="skills">
    <h2 id="skills-title">Technical skills.</h2>
    <div className="skill-list">{skills.map(({title,items},i) => {
      const core = items.filter(item => logos[item]);
      return <div className="skill-row" key={title} data-cue={1.2+i*.2} data-portrait={1.3+i*.2} data-span=".7">
        <h3>{title}</h3>
        <div>
          {core.length > 0 && <ul>{core.map(item => <li key={item}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href={'/technology.svg#'+logos[item]}/></svg>{item}
          </li>)}</ul>}
          <p>{items.filter(item => !logos[item]).join(', ')}</p>
        </div>
      </div>;
    })}</div>
  </Stage>;
}
