import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {navigation} from '../data';
import {quickView} from './cinematic/scenes';

export function Brand({onClick}) {
  return <a href="#home" className="brand" onClick={onClick}><b aria-hidden="true">GR</b>Gourav Rathi</a>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggle = useRef(null);
  const close = () => setOpen(false);
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section, #about #education')];
    function track() {
      const current = sections.filter(section => section.getBoundingClientRect().top <= 130).pop();
      setActive(window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2 ? 'contact' : current?.id);
    }
    track();
    window.addEventListener('scroll', track, {passive:true});
    return () => window.removeEventListener('scroll', track);
  }, []);
  return <header onKeyDown={event => {
    if (open && event.key === 'Escape') { close(); toggle.current.focus(); }
  }} onBlur={event => {if (!event.currentTarget.contains(event.relatedTarget)) close();}}>
    <div className="wrap bar">
      <Brand onClick={close}/>
      <button ref={toggle} className="menu" aria-controls="nav" aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
        {navigation.map(label => <a key={label} href={'#'+label.toLowerCase()} onClick={close}
          aria-current={active === label.toLowerCase() ? 'location' : undefined}>{label}</a>)}
      </nav>
      <a className="mode" href={quickView ? '?' : '?view=quick'}>{quickView ? 'Full view' : 'Quick view'} <ArrowUpRight size={16}/></a>
    </div>
  </header>;
}
