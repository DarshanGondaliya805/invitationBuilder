import type { WeddingInvitation } from './types';

/** Made-up couple, used only to show the design. */
export const sampleWedding: WeddingInvitation = {
  blessing: '॥ श्री गणेशाय नमः ॥',
  bride: {
    name: 'Meera',
    family: 'Daughter of Smt. Kavita and Shri Rajesh Sharma',
    grandparents: 'Smt. Shanta and Shri Mohanlal Sharma',
    home: 'Jaipur',
    mosal: 'Shri Dineshbhai Joshi, Ajmer',
  },
  groom: {
    name: 'Aarav',
    family: 'Son of Smt. Sunita and Shri Mahesh Mehta',
    grandparents: 'Smt. Kamla and Shri Harilal Mehta',
    home: 'Ahmedabad',
    mosal: 'Shri Prakashbhai Shah, Surat',
  },
  weddingAt: '2027-02-12T19:30:00+05:30',
  city: 'Udaipur',
  hosts: 'The Sharma and Mehta families',
  story: [
    {
      when: 'Monsoon 2022',
      title: 'One umbrella, two strangers',
      text: 'A sudden downpour outside the college library. Aarav had an umbrella, and Meera had somewhere to be.',
      image: '/art/royal-palace/story-1.webp',
    },
    {
      when: 'Winter 2023',
      title: 'Chai that never ended',
      text: 'One cup became an evening habit. The tea stall owner started keeping two glasses aside.',
      image: '/art/royal-palace/story-2.webp',
    },
    {
      when: 'Diwali 2025',
      title: 'The question',
      text: 'On a terrace full of lamps, with his hands shaking, he asked. She said yes before he finished.',
      image: '/art/royal-palace/story-3.webp',
    },
    {
      when: 'February 2027',
      title: 'Seven steps together',
      text: 'And now we would love for you to be there when we take them.',
      image: '/art/royal-palace/story-4.webp',
    },
  ],
  events: [
    {
      kind: 'mehndi',
      name: 'Mehndi',
      startsAt: '2027-02-10T16:00:00+05:30',
      place: 'Lotus Courtyard',
      dressCode: 'Shades of green',
    },
    {
      kind: 'haldi',
      name: 'Haldi',
      startsAt: '2027-02-11T10:00:00+05:30',
      place: 'Marigold Lawn',
      dressCode: 'Anything yellow',
    },
    {
      kind: 'sangeet',
      name: 'Sangeet',
      startsAt: '2027-02-11T19:00:00+05:30',
      place: 'Durbar Hall',
      dressCode: 'Dress to dance',
    },
    {
      kind: 'wedding',
      name: 'Wedding',
      startsAt: '2027-02-12T19:30:00+05:30',
      place: 'Lakeside Mandap',
      dressCode: 'Traditional',
    },
    {
      kind: 'reception',
      name: 'Reception',
      startsAt: '2027-02-13T20:00:00+05:30',
      place: 'Moonlight Terrace',
      dressCode: 'Evening formal',
    },
  ],
  photos: [
    { caption: 'The first monsoon' },
    { caption: 'Our chai corner' },
    { caption: 'The yes' },
    { caption: 'Engagement day' },
  ],
  venue: {
    name: 'Neelkamal Palace Gardens',
    address: 'Lake Road, Udaipur, Rajasthan',
    mapsQuery: 'Udaipur, Rajasthan',
  },
  rsvpBy: '2027-01-25T00:00:00+05:30',
  card: {
    deity: 'Shri Ambe Mataji',
    tithi: 'Vikram Samvat 2083, Maha Sud Chhath',
    inviters: ['Shri Rajesh Sharma', 'Smt. Kavita Sharma', 'Shri Mahesh Mehta', 'Smt. Sunita Mehta'],
    welcomers: ['Rohan Sharma', 'Neha Sharma', 'Kunal Mehta', 'Pooja Mehta'],
    children: ['Vivaan', 'Anaya'],
    contacts: ['Rajesh Sharma - 00000 00000', 'Mahesh Mehta - 00000 00000'],
    memory: ['Late Shri Mohanlal Sharma'],
    noGifts: true,
  },
};
