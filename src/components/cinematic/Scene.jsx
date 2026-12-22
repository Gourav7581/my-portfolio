import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import {connect} from './playback';
import {ArrowUpRight} from 'lucide-react';
import {profile} from '../../profile';
import {scenes, quickView} from './scenes';

export function Github() {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.23 2.64.12 2.92a4.24 4.24 0 0 1 1.13 2.95c0 4.23-2.57 5.16-5.02 5.43.4.34.75 1.01.75 2.04v3.01c0 .3.2.64.76.53A11 11 0 0 0 12 1Z"/>
      </svg>;
}

export function Social() {
  return <div className="social">{Object.entries(profile.social).map(([name, url]) =>
    <a key={name} href={url} target="_blank" rel="noreferrer">
      {name === 'GitHub' ? <Github/> : <b aria-hidden="true">in</b>}
      {name} <ArrowUpRight size={14}/>
    </a>
  )}</div>;
}

const portrait = matchMedia('(orientation: portrait) and (max-width: 1100px), (max-width: 600px)');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const connection = navigator.connection;
const supported = window.IntersectionObserver &&
  document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028"');

function subscribe(listener) {
  const sources = [portrait, reduce, connection].filter(Boolean);
  sources.forEach(source => source.addEventListener('change', listener));
  return () => sources.forEach(source => source.removeEventListener('change', listener));
}

function mode() {
  const still = !supported || reduce.matches || connection?.saveData ||
    ['slow-2g','2g','3g'].includes(connection?.effectiveType);
  return (portrait.matches ? 'mobile' : 'desktop') + (still ? '-still' : '');
}

function Film({scene, className, alt, variant}) {
  const ref = useRef(null);
  const [missing, setMissing] = useState(false);
  const asset = variant.startsWith('mobile') ? scene.mobile : scene.desktop;
  const enabled = !missing && !variant.endsWith('-still');
  useEffect(() => {
    if (enabled) return connect(ref.current, asset);
  }, [enabled, asset]);

  return <div ref={ref} data-media={scene.id} data-variant={variant}
    className={'scene-media film '+className}
    style={{'--ratio':asset.width+'/'+asset.height, '--anchor':asset.objectPosition}}>
    <img src={missing ? scene.still : enabled ? asset.opening : asset.poster} alt={alt} decoding="async"
      onError={() => setMissing(true)} loading={scene.id === 'home' ? 'eager' : 'lazy'}
      fetchPriority={scene.id === 'home' ? 'high' : 'auto'}/>
    {enabled && <video muted autoPlay loop playsInline preload="none" disablePictureInPicture
      aria-hidden="true" tabIndex={-1}/>}
  </div>;
}

export function SceneMedia({id, className='', alt=''}) {
  const variant = useSyncExternalStore(subscribe, mode);
  if (quickView) return <div data-media={id} className={'scene-media '+className}/>;
  return <Film key={variant} scene={scenes.find(item => item.id === id)}
    className={className} alt={alt} variant={variant}/>;
}

export function Scene({id, children, className = ''}) {
  return <section id={id} data-scene={id} className={'chapter ' + className} aria-labelledby={id+'-title'}>
    {children}
  </section>;
}

export function Stage({id, children, className='', overlay}) {
  const chapter = scenes.find(item => item.id === id);
  return <div className={'stage '+className}>
    <SceneMedia id={id}/>
    <div className="wrap stage-copy">
      <div className="marker"><span>{chapter.number}</span>{chapter.title}</div>
      {children}
    </div>
    {overlay}
  </div>;
}
