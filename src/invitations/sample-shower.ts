import { showerPaintings } from '@/lib/fields';
import type { BabyShowerInvitation } from './types';

export const sampleShower: BabyShowerInvitation = {
  design: 'godh-bharai',
  occasion: 'babyshower',
  ceremony: 'Godh Bharai',
  blessing: '॥ श्री गणेशाय नमः ॥',
  mother: 'Riddhi',
  father: 'Harsh',
  startsAt: '2027-02-21T10:30:00+05:30',
  dressCode: 'Shades of green',
  city: 'Vadodara',
  hosts: 'The Shah and Desai families',
  story: [
    { when: 'The first month', title: 'The happy news', text: 'Two tiny booties on the table, and not one dry eye.', image: showerPaintings[0] },
    { when: 'The fourth month', title: 'A room takes shape', text: 'Harsh painted stars. Riddhi folded the smallest clothes.', image: showerPaintings[1] },
    { when: 'The seventh month', title: 'Slow garden walks', text: 'Every evening, one more round among the jasmine.', image: showerPaintings[2] },
    { when: 'Now', title: 'Waiting by the cradle', text: 'The cradle is ready. We only need your blessings.', image: showerPaintings[3] },
  ],
  photos: [],
  venue: {
    name: 'Anand Vatika Hall',
    address: 'Old Padra Road, Vadodara',
    mapsQuery: 'Old Padra Road, Vadodara',
  },
  card: {
    inviters: ['Shah family', 'Desai family'],
    children: ['Vivaan', 'Anaya'],
    contacts: ['Harsh - 00000 00000'],
  },
  rsvpBy: '2027-02-14T00:00:00+05:30',
};
