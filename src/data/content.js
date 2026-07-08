export const games = [
  {
    id: 1,
    title: 'Brain Dash',
    tagline: 'Fast-paced trivia game — test your brain, beat the clock.',
    description:
      'Think fast. Answer faster. Brain Dash is the addictive trivia game that turns your everyday knowledge into a race against the clock.',
    image: '/games/brain-dash-card.jpg',
    images: {
      icon: '/games/brain-dash-icon.png',
      hero: '/games/brain-dash-hero.jpg',
      card: '/games/brain-dash-card.jpg',
      tile: '/games/brain-dash-tile.jpg',
      panel: '/games/brain-dash-panel.jpg',
    },
    rating: 94.3,
    players: '2,847',
    genre: 'Trivia,Strategy',
    color: '#00d2ff',
    accent: '#0066ff',
    playUrl: 'https://play.google.com/store/apps/details?id=com.famzgames.braindash',
  },
  {
    id: 2,
    title: 'XO Rivals',
    tagline: 'Classic tic-tac-toe — outsmart your opponent.',
    description:
      'Challenge friends in the ultimate X and O showdown. Place your pieces, block your rival, and claim victory on the board.',
    image: '/games/xo-rivals-card.jpg',
    images: {
      icon: '/games/xo-rivals-icon.png',
      hero: '/games/xo-rivals-hero.jpg',
      card: '/games/xo-rivals-card.jpg',
      tile: '/games/xo-rivals-tile.jpg',
      panel: '/games/xo-rivals-panel.jpg',
    },
    rating: 91.7,
    players: '4,192',
    genre: 'Puzzle',
    color: '#3b82f6',
    accent: '#032b80',
  },
  {
    id: 3,
    title: 'Famz Bop',
    tagline: 'In development',
    description:
      "Famz Bop is our next release, currently in development. Check back soon for gameplay details, screenshots, and a launch date.",
    image: '/games/famz-bop-placeholder.svg',
    genre: 'Coming Soon',
    color: '#60a5fa',
    accent: '#1e40af',
  },
  {
    id: 4,
    title: 'Pocket Blackjack',
    tagline: 'Casino, Card, Blackjack',
    description:
      'Hit, stand, and chase 21 in a sleek pocket-sized blackjack experience. Play classic casino rules with smooth controls built for mobile.',
    image: '/games/pocket-blackjack-card.jpg',
    images: {
      icon: '/games/pocket-blackjack-icon.png',
      hero: '/games/pocket-blackjack-hero.jpg',
      card: '/games/pocket-blackjack-card.jpg',
      tile: '/games/pocket-blackjack-tile.jpg',
      panel: '/games/pocket-blackjack-panel.jpg',
    },
    rating: 89.5,
    players: '3,104',
    genre: 'Casino',
    color: '#1d4ed8',
    accent: '#00d2ff',
  },
  {
    id: 5,
    title: 'Dodge And Survive',
    tagline: 'Dodge enemies, collect gems, stay alive.',
    description:
      'Move fast, dodge incoming hazards, and collect diamonds to keep your energy up. Survive as long as you can and unlock new character looks as your score climbs.',
    image: '/games/dodge-and-survive-card.jpg',
    images: {
      icon: '/games/dodge-and-survive-icon.png',
      hero: '/games/dodge-and-survive-hero.jpg',
      card: '/games/dodge-and-survive-card.jpg',
      tile: '/games/dodge-and-survive-tile.jpg',
      panel: '/games/dodge-and-survive-panel.jpg',
    },
    rating: 92.8,
    players: '2,956',
    genre: 'Arcade',
    color: '#00a2ff',
    accent: '#0a2540',
  },
];

export const values = [
  {
    title: 'Player-Focused Design',
    description: 'Every decision starts with the player experience in mind.',
    icon: 'users',
  },
  {
    title: 'Innovation First',
    description: 'We push boundaries with creative mechanics and fresh ideas.',
    icon: 'zap',
  },
  {
    title: 'Community Driven',
    description: 'Our players shape the future of our games through feedback.',
    icon: 'heart',
  },
  {
    title: 'Passion for Gaming',
    description: 'We are gamers creating games for gamers.',
    icon: 'gamepad',
  },
];

// Add real, confirmed account URLs here to show social icons in the footer again.
// e.g. { name: 'Twitter', url: 'https://twitter.com/your-real-handle' }
export const socialLinks = [];

export const stats = [
  { value: 4, suffix: '', label: 'Games Released' },
  { value: 2026, suffix: '', label: 'Founded' },
  { text: 'Mobile-First', label: 'Built for quick sessions' },
  { text: 'Player-Led', label: 'Shaped by community feedback' },
];
