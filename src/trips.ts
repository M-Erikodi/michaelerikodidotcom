export interface Trip {
  place: string;
  date: string;
  description: string;
  image: string;
  imageAlt: string;
}

// the first trip starts in the middle, the next two are on its right and the last two on its left
export const trips: Trip[] = [
  {
    place: 'Dubai',
    date: 'April 2024',
    description: '"Over there... will we finally... be free? (lol)"',
    image: '/images/travel/dubai.webp',
    imageAlt: 'Person in a headscarf pointing out across desert dunes',
  },
  {
    place: 'Scotland',
    date: 'August 2021',
    description: "Went looking for Nessie. Didn't find her.",
    image: '/images/travel/loch-ness.webp',
    imageAlt: 'Loch Ness at dusk, with hills on both sides and a stone pier across the water',
  },
  {
    place: 'Seattle',
    date: 'September 2024',
    description: 'I wanted to go to the states my whole life; safe to say it lived up to the expectation.',
    image: '/images/travel/seattle.webp',
    imageAlt: 'Red Public Market Center sign and clock above a busy street',
  },
  {
    place: 'Frankfurt',
    date: 'September 2019',
    description: "Went to a motorshow with my Dad and saw the Sian! (wish I'd taken better pictures though)",
    image: '/images/travel/frankfurt.webp',
    imageAlt: 'Gold Lamborghini on a stand at a motor show, with a crowd behind it',
  },
  {
    place: 'Lake District',
    date: 'August 2026',
    description: 'This was the definition of biting off more than you can chew.',
    image: '/images/travel/lake-district.webp',
    imageAlt: 'Two friends resting on a rocky hilltop, looking out over a lake',
  },
  {
    place: 'Home',
    date: 'December 2022',
    description: 'Not travel. I just really like it!',
    image: '/images/travel/home-snow.webp',
    imageAlt: 'Tyre tracks curving down a snowy lane between snow-covered trees',
  },
];
