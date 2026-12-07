import { birthdayPaintings } from '@/lib/fields';
import type { BirthdayInvitation } from './types';

export const sampleBirthday: BirthdayInvitation = {
  design: 'balloon-party',
  occasion: 'birthday',
  child: 'Aanya',
  age: 5,
  startsAt: '2027-03-14T17:00:00+05:30',
  dressCode: 'Bright colours',
  city: 'Ahmedabad',
  hosts: 'Priya and Rahul Patel',
  story: [
    { when: 'Day one', title: 'Hello, world', text: 'Tiny, sleepy and already the boss of the house.', image: birthdayPaintings[0] },
    { when: '3 months', title: 'The first smile', text: 'One giggle and nobody could look away.', image: birthdayPaintings[1] },
    { when: '1 year', title: 'First steps', text: 'Three wobbly steps, then straight into Papa’s arms.', image: birthdayPaintings[2] },
    { when: 'Today', title: 'Always playing', text: 'Bubbles, drawing and a hundred questions before breakfast.', image: birthdayPaintings[3] },
  ],
  photos: [],
  venue: {
    name: 'Little Oak Party Lawn',
    address: 'Sindhu Bhavan Road, Ahmedabad',
    mapsQuery: 'Sindhu Bhavan Road, Ahmedabad',
  },
  rsvpBy: '2027-03-07T00:00:00+05:30',
};
