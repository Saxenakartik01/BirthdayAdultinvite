/** Edit these details to personalise the invitation. */
export const PARTY = {
  /** Name tag on screen 2 */
  name: "[BIRTHDAY NAME]",
  /** Ticket header on screen 3 */
  shortName: "[NAME]",
  dateLabel: "SAT, 24 MAY",
  timeLabel: "7:00 PM – 11:00 PM",
  venue: "The Party Lounge",
  address: ["123 Dreamscape Avenue,", "Sunset City, SC 56789"],
  /**
   * Real start of the party, e.g. "2027-05-24T19:00:00". Drives the countdown and
   * "Save the date". While null, a demo countdown starts at 12d 08h 36m 24s (as designed).
   */
  startsAt: null as string | null,
  durationHours: 4,
  /** Message inside the yellow gift on screen 3 */
  surprise: "There’ll be a midnight cake, a photo booth and a little gift waiting for every guest ♡",
};

export const SCREENS = [
  { label: "", sub: "OPEN THE PARTY", menu: "Intro" },
  { label: "", sub: "IT'S PARTY TIME", menu: "It's My Birthday" },
  { label: "CELEBRATION /", sub: "THE PARTY DETAILS", menu: "Party Details" },
  { label: "INTERACTIVE FUN /", sub: "THE PARTY EXPERIENCE", menu: "Fun Zone" },
  { label: "RSVP /", sub: "ARE YOU COMING?", menu: "RSVP" },
];

export const QUIZ = [
  {
    q: "What's my go-to birthday treat?",
    options: ["Chocolate Cake", "Ice Cream", "Cheesecake", "Anything Sweet!"],
    answer: 0,
  },
  {
    q: "Pick my dream party vibe",
    options: ["Disco Night", "Beach Sunset", "Sleepover", "Fancy Dinner"],
    answer: 0,
  },
  {
    q: "What's my favourite colour?",
    options: ["Hot Pink", "Lilac", "Sunny Yellow", "Tangerine"],
    answer: 0,
  },
  {
    q: "My karaoke go-to is…",
    options: ["Sad ballads", "Pop bangers", "90s throwbacks", "I don't sing!"],
    answer: 1,
  },
  {
    q: "How do I spend a perfect day?",
    options: ["Road trip", "Sleeping in", "Brunch + besties", "Movie marathon"],
    answer: 2,
  },
];

export const GIFT_PRIZES = [
  { title: "First Slice!", text: "You get the very first piece of birthday cake.", emoji: "🍰" },
  { title: "Aux Cord Pass", text: "You're in charge of one song on the dance floor.", emoji: "🎶" },
  { title: "Photo Booth VIP", text: "Skip the queue and grab the best props first.", emoji: "📸" },
];
