import {education} from '../data';

export function Education() {
  return <div id="education">
    <h3>Education</h3>
    <dl>
      {education.map(item => <div key={item.degree}>
        <dt>{item.title} ({item.degree})</dt>
        <dd>{item.school} &middot; {item.date}</dd>
      </div>)}
    </dl>
  </div>;
}
