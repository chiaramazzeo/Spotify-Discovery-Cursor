import { MusicCard } from './types';

export const sampleMusicCards: MusicCard[] = [
  {
    id: '1',
    title: 'Some nights',
    artist: 'The Echoes',
    genre: 'Pop',
    context: 'Study',
    year: 2023,
    origin: 'north-america'
  },
  {
    id: '2',
    title: 'Electric Dreams',
    artist: 'DJ Nova',
    genre: 'Electronic',
    context: 'Travel',
    year: 2022,
    origin: 'europe'
  },
  {
    id: '3',
    title: 'Acoustic Memories',
    artist: 'Sarah James',
    genre: 'Pop',
    context: 'Late-Night',
    year: 2021,
    origin: 'north-america'
  },
  {
    id: '4',
    title: 'Midnight Jazz',
    artist: 'The Blue Notes',
    genre: 'Jazz',
    context: 'Late-Night',
    year: 2020,
    origin: 'north-america'
  },
  {
    id: '5',
    title: 'Neon Lights',
    artist: 'Luna Sky',
    genre: 'Pop',
    context: 'Travel',
    year: 2023,
    origin: 'asia'
  },
  {
    id: '6',
    title: 'Thunder Road',
    artist: 'The Rebels',
    genre: 'Rock',
    context: 'Workout',
    year: 2022,
    origin: 'europe'
  },
  {
    id: '7',
    title: 'Urban Rhymes',
    artist: 'MC Flow',
    genre: 'Hip-Hop',
    context: 'Study',
    year: 2023,
    origin: 'north-america'
  },
  {
    id: '8',
    title: 'Synth Wave',
    artist: 'Retro Vibe',
    genre: 'Electronic',
    context: 'Travel',
    year: 2021,
    origin: 'asia'
  },
  {
    id: '9',
    title: 'Smooth Groove',
    artist: 'The Funk Masters',
    genre: 'Jazz',
    context: 'Late-Night',
    year: 2020,
    origin: 'north-america'
  },
  {
    id: '10',
    title: 'Heartbreak Hotel',
    artist: 'Emma Rose',
    genre: 'Pop',
    context: 'Late-Night',
    year: 2022,
    origin: 'europe'
  },
  {
    id: '11',
    title: 'Party All Night',
    artist: 'The Beats',
    genre: 'Pop',
    context: 'Party',
    year: 2023,
    origin: 'india'
  },
  {
    id: '12',
    title: 'Heavy Metal Thunder',
    artist: 'Iron Warriors',
    genre: 'Rock',
    context: 'Workout',
    year: 2021,
    origin: 'europe'
  }
];

// Bubble recommendations - songs different from user's taste but with similar sounds
export const bubbleRecommendations: MusicCard[] = [
  {
    id: 'bubble-1',
    title: 'Desert Winds',
    artist: 'Sahara Collective',
    genre: 'World',
    context: 'Travel',
    year: 2023,
    origin: 'africa'
  },
  {
    id: 'bubble-2',
    title: 'Koto Dreams',
    artist: 'Tokyo Nights',
    genre: 'Ambient',
    context: 'Late-Night',
    year: 2022,
    origin: 'asia'
  },
  {
    id: 'bubble-3',
    title: 'Flamenco Fire',
    artist: 'Andalusia',
    genre: 'Folk',
    context: 'Party',
    year: 2023,
    origin: 'spain'
  },
  {
    id: 'bubble-4',
    title: 'Bossa Nova Breeze',
    artist: 'Rio Sunset',
    genre: 'Jazz',
    context: 'Late-Night',
    year: 2021,
    origin: 'brazil'
  }
];

export const genres = ['Pop', 'Rock', 'Hip-Hop', 'Electronic', 'Jazz', 'Trap'];
export const contexts = ['Late Night', 'Travel', 'Study', 'Workout', 'Party'];
export const origins = ['Italy', 'Brazil', 'Spain', 'France'];

export const regions = ['Africa', 'Asia', 'Europe', 'North America', 'South America'];

export const countriesByRegion: Record<string, string[]> = {
  'Africa': ['Nigeria', 'South Africa', 'Egypt', 'Kenya', 'Ghana', 'Morocco', 'Senegal'],
  'Asia': ['Japan', 'China', 'India', 'South Korea', 'Thailand', 'Indonesia', 'Philippines', 'Vietnam'],
  'Europe': ['Italy', 'France', 'Spain', 'Germany', 'UK', 'Netherlands', 'Sweden', 'Norway', 'Poland', 'Greece'],
  'North America': ['USA', 'Canada', 'Mexico', 'Cuba', 'Jamaica'],
  'South America': ['Brazil', 'Argentina', 'Colombia', 'Chile', 'Peru', 'Venezuela']
};
