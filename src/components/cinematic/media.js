// Positions describe the subject anchor. Use contain so edge marks remain visible.
function asset(stem, orientation, duration, position, safeContent, posterFrame, size = [720, 1280]) {
  const desktop = orientation === 'desktop';
  const name = stem + '-' + orientation;
  return {
    video: '/cinematic/optimized/' + name + '.mp4',
    opening: '/cinematic/opening/' + name + '.webp',
    poster: '/cinematic/posters/' + name + '.webp',
    duration,
    fps: 24,
    width: desktop ? 1280 : size[0],
    height: desktop ? 720 : size[1],
    aspectRatio: desktop ? '16:9' : size.join(':'),
    objectFit: 'contain',
    objectPosition: position,
    safeContent,
    posterFrame,
    keyframeIntervalSeconds: 0.5,
  };
}

function chapter(id, section, stem, duration, desktop, mobile) {
  return {
    id, section,
    desktop: asset(stem, 'desktop', duration, ...desktop),
    mobile: asset(stem, 'mobile', duration, ...mobile),
    fallback: {
      reducedMotion: 'poster',
      quickView: 'static-layout',
      saveData: 'poster',
      decodeError: 'poster',
      posterError: 'static-layout',
    },
  };
}

export const cinematicMedia = [
  chapter('home', 'Introduction', 'scene-01-introduction', 8,
    ['71% 32%', 'Left 44% clear of greeting hand', 179],
    ['50% 40%', 'Upper 15% only or separate copy above', 12]),
  chapter('about', 'About Me', 'scene-02-about', 8,
    ['30% 18%', 'Upper right 40% with contrast backing', 12],
    ['51% 24%', 'Separate copy below walking figure', 12]),
  chapter('experience', 'Experience', 'scene-03-experience', 6,
    ['75% 28%', 'Upper left 44% above laptop', 131],
    ['51% 28%', 'Separate copy below desk', 131, [1080, 1920]]),
  chapter('projects', 'Projects', 'scene-04-projects', 8,
    ['77% 28%', 'Separate copy or upper left 30% with backing', 12],
    // Cropped to 992 rows: the source has a blank gray band underneath.
    ['60% 30%', 'Separate copy below desk', 12, [720, 992]]),
  chapter('skills', 'Technical Skills', 'scene-05-skills', 6,
    ['26% 28%', 'Upper right 39% clear of pointing hand', 131],
    ['44% 22%', 'Separate copy below gesture', 131]),
  chapter('resume', 'Resume', 'scene-06-resume', 6,
    ['76% 24%', 'Left 40% clear of sheet', 131],
    ['50% 24%', 'Separate copy below sheet', 131]),
  chapter('contact', 'Contact', 'scene-07-contact', 6,
    ['71% 26%', 'Left 35% clear of wave', 131],
    ['51% 25%', 'Separate copy below portrait', 131]),
];
