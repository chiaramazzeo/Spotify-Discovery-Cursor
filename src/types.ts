export interface MusicCard {
  id: string;
  title: string;
  artist: string;
  genre: string;
  context: string;
  year: number;
  origin: string;
}

export interface FilterState {
  genres: string[];
  contexts: string[];
  yearRange: [number, number];
  yearFilter: 'all' | 'classic' | 'contemporary' | 'custom';
  origins: string[];
}
