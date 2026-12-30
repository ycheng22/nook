import { IconName } from './icon';

export interface Comment {
  id: number;
  author: string;
  postedOn: string;
  body: string;
  pending: boolean;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  body: string;
  tags: string[];
  image: string;
  icon: IconName;
  iconColor: string;
  iconBackground: string;
  pinned: boolean;
  likes: number;
  liked: boolean;
  comments: Comment[];
}

// Sample content. It lives in this file for now, so likes and comments are lost on refresh.
export const sampleProjects: Project[] = [
  {
    slug: 'order-tally',
    title: 'Order Tally',
    summary: "Counts the day's bread orders so the bakers know when to stop.",
    body: `Orders reach our desk by phone, by message and on paper. At noon someone always asked how many loaves were left, and nobody knew.

Now each order is one tap. The number at the top is the number of loaves promised, and the line shows how the morning is going.

My colleagues asked for a bigger button before they asked for anything else. They were right, because our hands are covered in flour.`,
    tags: ['Angular', 'FastAPI', 'Postgres'],
    image: 'covers/order-tally.png',
    icon: 'chart',
    iconColor: '#fff',
    iconBackground: '#1f6bff',
    pinned: true,
    likes: 35,
    liked: false,
    comments: [
      {
        id: 1,
        author: 'Wei',
        postedOn: '2026-11-20',
        body: 'We run a small flower shop and have the same problem at noon.',
        pending: false,
      },
      {
        id: 2,
        author: 'Ben',
        postedOn: '2026-11-28',
        body: 'The bigger button is a good call.',
        pending: false,
      },
      {
        id: 3,
        author: 'Sara',
        postedOn: '2026-12-12',
        body: 'How do you handle cancelled orders?',
        pending: false,
      },
    ],
  },
  {
    slug: 'book-cards',
    title: 'Book Cards',
    summary: 'One card for each book I finish, with the one thing I want to remember.',
    body: `I kept finishing books and forgetting them within a month.

The first version had nine fields for each book. I filled them in twice. This one has a single text box, and I have written 41 cards.`,
    tags: ['Angular', 'Postgres'],
    image: 'covers/book-cards.png',
    icon: 'book',
    iconColor: '#000',
    iconBackground: '#fff',
    pinned: true,
    likes: 27,
    liked: false,
    comments: [
      {
        id: 4,
        author: 'Tomas',
        postedOn: '2026-11-14',
        body: 'I made one for films. Mine also has only one text box now.',
        pending: false,
      },
      { id: 5, author: 'Ines', postedOn: '2026-12-18', body: '41 already!', pending: false },
    ],
  },
  {
    slug: 'dry-ride',
    title: 'Dry Ride',
    summary: 'Tells me each morning when I can cycle to work without getting wet.',
    body: `I cycle to the bakery, and I used to check three weather sites before leaving. They all gave me a day. I needed twenty minutes.

Dry Ride reads the hourly rain forecast, finds the driest gap between seven and nine, and shows one line: the time to leave. If there is no dry gap, it says so and I take the bus.

The first version told me to leave at 3 am, because that was the driest hour of the day. I had never told it when I go to work.`,
    tags: ['Angular', 'Python', 'Weather API'],
    image: 'covers/dry-ride.png',
    icon: 'umbrella',
    iconColor: '#fff',
    iconBackground: '#101114',
    pinned: true,
    likes: 48,
    liked: false,
    comments: [
      {
        id: 6,
        author: 'Priya',
        postedOn: '2026-12-03',
        body: 'It said yes this morning. It was right.',
        pending: false,
      },
      {
        id: 7,
        author: 'Tomas',
        postedOn: '2026-12-08',
        body: 'Could it check the way home too?',
        pending: false,
      },
      {
        id: 8,
        author: 'Ann',
        postedOn: '2026-12-09',
        body: "Good idea, Tomas. I'm trying it this week.",
        pending: false,
      },
      {
        id: 9,
        author: 'Lucy',
        postedOn: '2026-12-15',
        body: 'I copied the idea for walking my dog.',
        pending: false,
      },
    ],
  },
  {
    slug: 'weekend-menu',
    title: 'Weekend Menu',
    summary: 'Picks two days of dinners and writes the shopping list.',
    body: `By Friday evening I can't decide anything, so this page decides for me. It picks from 30 dishes I already know how to cook.

The shopping list groups things by where they are in my supermarket. That took longer to get right than everything else.`,
    tags: ['Angular', 'AI'],
    image: 'covers/weekend-menu.png',
    icon: 'cutlery',
    iconColor: '#000',
    iconBackground: '#ff5a1f',
    pinned: false,
    likes: 19,
    liked: false,
    comments: [
      {
        id: 10,
        author: 'Wei',
        postedOn: '2026-12-11',
        body: 'The pumpkin soup was good. Please add a button for people who hate cucumber.',
        pending: false,
      },
      {
        id: 11,
        author: 'Jo',
        postedOn: '2026-12-19',
        body: 'What are the other 27 dishes?',
        pending: false,
      },
    ],
  },
  {
    slug: 'split-fair',
    title: 'Split Fair',
    summary: 'Splits a dinner bill by what each person ate.',
    body: `Dividing by three is quick, and someone always pays for a dish they never touched.

You type the dishes, tap who shared each one, and it shows what everyone owes. Nothing is saved, so it needs no account.`,
    tags: ['Angular', 'TypeScript'],
    image: 'covers/split-fair.png',
    icon: 'receipt',
    iconColor: '#000',
    iconBackground: '#cfe0ff',
    pinned: false,
    likes: 14,
    liked: false,
    comments: [
      {
        id: 12,
        author: 'Mina',
        postedOn: '2026-12-06',
        body: 'Used it last night with five people. Nobody argued.',
        pending: false,
      },
    ],
  },
  {
    slug: 'plant-days',
    title: 'Plant Days',
    summary: 'Reminds me which plant needs water today.',
    body: `Four plants, four schedules, and I watered all of them on Sundays. Two did not like that.

Each plant has a number of days. A small script runs every morning and sends an email only when something is thirsty.`,
    tags: ['Python', 'Email'],
    image: 'covers/plant-days.png',
    icon: 'plant',
    iconColor: '#0e4f2a',
    iconBackground: '#d6f0df',
    pinned: false,
    likes: 9,
    liked: false,
    comments: [
      {
        id: 13,
        author: 'Leo',
        postedOn: '2026-12-01',
        body: 'My fern needs this.',
        pending: false,
      },
    ],
  },
];
