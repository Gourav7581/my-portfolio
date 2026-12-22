import {profile} from '../../profile';
import {cinematicMedia} from './media';

export const quickView = new URLSearchParams(window.location.search).get('view') === 'quick';
export const scenes = cinematicMedia.map((entry, index) => ({
  ...entry,
  number: String(index + 1).padStart(2, '0'),
  title: entry.section,
  still: entry.id === 'resume' ? profile.thumbnail :
    ['home','contact'].includes(entry.id) ? '/gourav-cutout.png' : '/gourav-portrait.jpeg',
}));
