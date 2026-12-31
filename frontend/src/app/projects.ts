import { IconName } from './icon';

export interface Comment {
  author: string;
  body: string;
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

// Copied from content/projects, newest first. The API will read those files later.
export const projects: Project[] = [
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
    likes: 0,
    liked: false,
    comments: [],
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
    likes: 0,
    liked: false,
    comments: [],
  },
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
    likes: 0,
    liked: false,
    comments: [],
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
    likes: 0,
    liked: false,
    comments: [],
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
    likes: 0,
    liked: false,
    comments: [],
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
    likes: 0,
    liked: false,
    comments: [],
  },
];
