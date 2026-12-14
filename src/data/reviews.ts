import { ReviewItem } from '../types';

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: '1',
    tag: 'Composite Buildup Case',
    stars: 5,
    quote: '“A heartfelt thank you to the team at Eastlea Dental Clinic for my recent composite buildups.”',
    author: 'Verified Patient',
    source: 'Google Maps Review (Rating: 5/5)',
    initials: 'VP'
  },
  {
    id: '2',
    tag: 'Gentle Procedure',
    stars: 5,
    quote: '“The procedure also went better than I expected”',
    author: 'Verified Patient',
    source: 'Google Maps Review (Rating: 5/5)',
    initials: 'VP'
  },
  {
    id: '3',
    tag: 'Routine & Preventive Visit',
    stars: 4.5,
    quote: '“Gentle and attentive dental care in a clean, welcoming environment. Highly recommend to anyone looking for stress-free dental visits in Harare.”',
    author: 'Verified Patient',
    source: 'Google Maps Review (Rating: 4.5/5)',
    initials: 'VP'
  }
];

export const SUBURBS_LIST = [
  { name: 'Eastlea (Surgery Site)', isHome: true },
  { name: 'Newlands' },
  { name: 'Highlands' },
  { name: 'Greendale' },
  { name: 'Hillside' },
  { name: 'CBD' },
  { name: 'Greater Harare' }
];
