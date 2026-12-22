import {projects} from '../data';
import {Scene, Stage} from './cinematic/Scene';
import {quickView} from './cinematic/scenes';
import FeaturedProject from './projects/FeaturedProject';
import ProjectRow from './projects/ProjectRow';

const featured = projects.filter(p => p.featured);
// Quick view has no featured cards, so its list carries every documented project.
const listed = projects.filter(p => p.features && (quickView || !p.featured));
const alsoBuilt = projects.filter(p => !p.features);

export default function Projects() {
  return <Scene id="projects">
    <div id="featured-projects">
      <Stage id="projects"><h2 id="projects-title">Featured projects.</h2></Stage>
      <div className="wrap features">
        {featured.map(p => <FeaturedProject key={p.name} project={p}/>)}
      </div>
    </div>
    <div id="all-projects" className="wrap">
      <h2>{quickView ? 'Projects' : 'More projects'}</h2>
      {listed.map(p => <ProjectRow key={p.name} project={p}/>)}
      <p className="also-built"><strong>Also built</strong> {alsoBuilt.map(p => p.name).join(', ')}</p>
    </div>
  </Scene>;
}
