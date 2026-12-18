import {MotionConfig} from 'framer-motion';
import Navbar from './components/Navbar';
import {Hero,About,Skills,Experience,Education,Contact,Footer} from './components/Sections';
import Projects from './components/Projects';
export default function App(){return <MotionConfig reducedMotion="user"><a className="skip-link" href="#main">Skip to content</a><Navbar/><main id="main"><Hero/><About/><Skills/><Experience/><Projects/><Education/><Contact/></main><Footer/></MotionConfig>}
