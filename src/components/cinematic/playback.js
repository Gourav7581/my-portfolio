// A tall viewport can include the edges of three scenes. Pause before starting
// replacements so at most two visible videos play, even during anchor jumps.
const players = new Map();
let observer;

function reconcile() {
  const candidates = document.hidden ? [] : [...players.values()]
    .filter(player => player.height > 0)
    .sort((a, b) => b.height - a.height)
    .slice(0, 2);
  for (const player of players.values()) {
    if (!candidates.includes(player)) player.stop();
  }
  for (const player of candidates) player.start();
}

function observe(frame, player) {
  if (!observer) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const item = players.get(entry.target);
        if (item) item.height = entry.isIntersecting ? entry.intersectionRect.height : 0;
      }
      reconcile();
    }, {threshold: [0, .001, .05, .1, .2, .4, .6, .8, 1]});
    document.addEventListener('visibilitychange', reconcile);
  }
  players.set(frame, player);
  observer.observe(frame);
  return () => {
    observer.unobserve(frame);
    players.delete(frame);
    if (!players.size) {
      observer.disconnect();
      observer = null;
      document.removeEventListener('visibilitychange', reconcile);
    } else reconcile();
  };
}

// Native playback owns the clock. Visibility only controls play and pause.
export function connect(frame, asset) {
  const video = frame.querySelector('video');
  const section = frame.closest('section');
  const meter = section.querySelector('.counter i');
  const portrait = frame.dataset.variant === 'mobile';
  const cues = Array.from(section.querySelectorAll('[data-cue]'), node => ({
    node,
    start: Number((portrait && node.dataset.portrait) || node.dataset.cue),
    span: Number(node.dataset.span || 1),
    progress: -1,
  }));
  let active = false;
  let failed = false;
  let generation = 0;
  let callback = null;
  let timeout;

  // Reveal once so controls remain available across loops and keyboard focus.
  function paint(time) {
    if (!active) return;
    clearTimeout(timeout);
    if (!frame.dataset.ready) frame.dataset.ready = 'true';
    meter?.style.setProperty('--progress', time / video.duration);
    for (const cue of cues) {
      const x = Math.min(1, Math.max(0, (time - cue.start) / cue.span));
      if (x <= cue.progress) continue;
      cue.progress = x;
      cue.node.toggleAttribute('data-waiting', x === 0);
      cue.node.style.setProperty('--cue', x*x*(3-2*x));
    }
    if (video.requestVideoFrameCallback && callback === null &&
        (meter || cues.some(cue => cue.progress < 1))) {
      callback = video.requestVideoFrameCallback((_, metadata) => {
        callback = null;
        paint(metadata.mediaTime);
      });
    }
  }

  function playing() {
    if (!active || document.hidden) return video.pause();
    paint(video.currentTime);
  }

  function pause() {
    active = false;
    generation++;
    clearTimeout(timeout);
    if (callback !== null) video.cancelVideoFrameCallback(callback);
    callback = null;
    video.pause();
  }

  function release() {
    pause();
    delete frame.dataset.ready;
    meter?.style.removeProperty('--progress');
    for (const {node} of cues) {
      node.style.removeProperty('--cue');
      node.removeAttribute('data-waiting');
    }
    video.removeAttribute('src');
    video.load();
  }

  function fallback() {
    if (failed) return;
    failed = true;
    frame.dataset.fallback = 'poster';
    release();
    unobserve();
  }

  function start() {
    if (failed) return;
    if (active) return;
    active = true;
    const attempt = ++generation;
    video.muted = true;
    // Lazy first attachment. Retain the paused frame and playhead on re-entry.
    if (!video.hasAttribute('src')) video.src = asset.video;
    timeout = setTimeout(fallback, 15000);
    video.play().catch(() => {
      if (generation === attempt) fallback();
    });
  }

  const unobserve = observe(frame, {
    height: 0, start,
    stop() { if (active) pause(); },
  });
  video.addEventListener('playing', playing);
  video.addEventListener('error', fallback);
  if (!video.requestVideoFrameCallback) video.addEventListener('timeupdate', playing);
  return () => {
    if (!failed) unobserve();
    video.removeEventListener('playing', playing);
    video.removeEventListener('error', fallback);
    video.removeEventListener('timeupdate', playing);
    release();
  };
}
