import type { TimelineMilestone, SouthIndianSong } from '../types';

/**
 * =========================================================================
 * CENTRALIZED CONFIGURATION FOR "OUR LITTLE UNIVERSE ❤️"
 * Dedicated to Goutham Kumar S.K & Thulasi V.J
 * Nicknames:
 * - Goutham: Nana, Kanna (called by Thulasi)
 * - Thulasi: Papa, Amu (called by Goutham)
 * =========================================================================
 */

export const SOUTH_INDIAN_ROMANTIC_PLAYLIST: SouthIndianSong[] = [
  {
    id: 'inkem-inkem',
    title: 'Inkem Inkem Inkem Kaavaale',
    movie: 'Geetha Govindam',
    language: 'Telugu',
    singer: 'Sid Sriram',
    composer: 'Gopi Sundar',
    lyricsHighlight: 'Inkem Inkem Inkem Kaavaale... Chaale Idhi Chaale ❤️',
    audioSrc: '/audio/inkem-inkem.mp3',
    youtubeId: '7TfWc_7nQ20',
  },
  {
    id: 'munbe-vaa',
    title: 'Munbe Vaa En Anbe Vaa',
    movie: 'Sillunu Oru Kaadhal',
    language: 'Tamil',
    singer: 'Shreya Ghoshal & Naresh Iyer',
    composer: 'A.R. Rahman',
    lyricsHighlight: 'Munbe Vaa En Anbe Vaa... Oonu Vaa En Uyire Vaa ❤️',
    audioSrc: '/audio/munbe-vaa.mp3',
    youtubeId: 'vFh9MhyBshE',
  },
  {
    id: 'butta-bomma',
    title: 'Butta Bomma',
    movie: 'Ala Vaikunthapurramuloo',
    language: 'Telugu',
    singer: 'Armaan Malik',
    composer: 'Thaman S',
    lyricsHighlight: 'Butta Bomma Butta Bomma... Nannu Suttu Kuntive ❤️',
    audioSrc: '/audio/butta-bomma.mp3',
    youtubeId: '2mDCVzruYzQ',
  },
  {
    id: 'vaseegara',
    title: 'Vaseegara',
    movie: 'Minnale',
    language: 'Tamil',
    singer: 'Bombay Jayashree',
    composer: 'Harris Jayaraj',
    lyricsHighlight: 'Vaseegara En Nenjinika... Un Pon Madiyil Thoonginaal Podhum ❤️',
    audioSrc: '/audio/vaseegara.mp3',
    youtubeId: 'f0bL6m761Wc',
  },
];

export const RELATIONSHIP_CONFIG = {
  // Website metadata & header
  title: 'Our Little Universe ❤️',
  partnerOneName: 'Goutham Kumar S.K',
  partnerTwoName: 'Thulasi V.J',
  partnerOneNicknames: ['Nana', 'Kanna'],
  partnerTwoNicknames: ['Papa', 'Amu'],
  coupleNicknames: 'Nana & Papa',
  coupleFullName: 'Goutham & Thulasi',
  couplePill: 'Goutham (Nana / Kanna) & Thulasi (Papa / Amu)',

  // Single Source of Truth for Dates:
  // Friendship Start Date: January 10, 2026
  friendshipDate: new Date('2026-01-10T00:00:00'),
  friendshipDisplayDate: 'January 10, 2026',
  friendshipMonth: 1, // January
  friendshipDay: 10,
  friendshipStartYear: 2026,

  // Love / Proposal Date: March 4, 2026
  loveDate: new Date('2026-03-04T00:00:00'),
  loveDisplayDate: 'March 4, 2026',
  loveMonth: 3, // March
  loveDay: 4,
  loveStartYear: 2026,

  // Romantic Taglines
  mainTagline: 'Every moment with you becomes my favorite memory.',
  secondaryTagline: 'It started with a friendship, and became my favorite love story.',
  heroSubtitle: 'From strangers to friends, from friends to something beautiful.',

  // Friendship Section
  friendshipSection: {
    title: 'Where It All Began',
    subtitle: 'Our friendship started on January 10, 2026.',
    message: 'Before we became an us, we became friends. And that friendship will always be one of my favorite parts of our story.',
  },

  // Love Section
  loveSection: {
    title: 'The Day My Heart Chose You',
    subtitle: 'Our love story began on March 4, 2026.',
    message: 'Every day since that moment has become another page in our favorite story.',
  },

  // Personal Love Letter
  loveLetter: {
    title: 'A Letter Just for You',
    salutation: 'Hey Papa, my sweetest Amu ❤️',
    paragraphs: [
      'Our story began with friendship on January 10, 2026. Then came March 4, 2026, a day that gave our story a beautiful new meaning.',
      "I don't know what every tomorrow will look like, but I know that the memories we create, the laughter we share, and the little moments that belong only to us will always mean something special to me.",
      'Thank you for being a part of my life and my story, my dearest Thulasi.',
      "Here's to our friendship, our love, and all the beautiful memories still waiting for us.",
      'Forever grateful for you. ❤️'
    ],
    signature: 'Yours, Always — Nana (Kanna) ❤️',
  },

  // Romantic Surprise Modal Configuration
  surprise: {
    teaserQuestion: 'Ready for a little reminder of how special you are, Papa?',
    openButtonText: 'Open My Surprise 🎁',
    modalTitle: 'A Special Reminder for Thulasi (Papa / Amu) ✨',
    compliments: [
      'Your smile brings calm to my busiest days, Papa.',
      'Thank you for calling me your Nana and Kanna — being your person is my favorite feeling.',
      'Every conversation with you leaves me with a lighter heart, Amu.',
      'The entire universe is infinitely warmer and brighter with you in my life, Thulasi.'
    ],
    finalQuote: 'You make my little universe brighter, Papa. ❤️',
  },

  // Telugu & Tamil Romantic Music Configuration
  music: {
    defaultSongId: 'inkem-inkem',
    defaultTrackTitle: 'Inkem Inkem Inkem Kaavaale (Telugu)',
    audioSrc: '/audio/inkem-inkem.mp3',
    defaultVolume: 0.75,
    playlist: SOUTH_INDIAN_ROMANTIC_PLAYLIST,
  },

  // Relationship Milestones Timeline
  timelineMilestones: [
    {
      id: 'milestone-1',
      dateStr: '2026-01-10',
      displayDate: 'JANUARY 10, 2026',
      title: 'THE BEGINNING OF FRIENDSHIP',
      subtitle: 'Where it all started for Goutham & Thulasi',
      description: 'We started talking, and an ordinary day became the beginning of something special.',
      category: 'friendship',
      iconType: 'users',
      isHighlighted: true,
    },
    {
      id: 'milestone-2',
      dateStr: '2026-03-04',
      displayDate: 'MARCH 4, 2026',
      title: 'THE CONFESSION',
      subtitle: 'When our hearts decided',
      description: 'A special day when friendship became something more, and our love story began.',
      category: 'love',
      iconType: 'heart',
      isHighlighted: true,
    },
    {
      id: 'milestone-3',
      dateStr: 'TODAY',
      displayDate: 'TODAY & BEYOND',
      title: 'STILL WRITING OUR STORY',
      subtitle: 'Nana & Papa forever',
      description: 'Every new day is another memory waiting to happen.',
      category: 'future',
      iconType: 'sparkles',
      isHighlighted: false,
    },
  ] as TimelineMilestone[],
};
