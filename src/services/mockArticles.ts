import type { Article } from '../types';

export const mockArticles: Article[] = [
  {
    id: 'europa-ocean',
    title: 'Europa’s hidden ocean may be closer to the surface than we thought',
    summary:
      'New observations are helping scientists understand the icy shell above Jupiter’s most intriguing moon.',
    source: 'NASA Science',
    publishedAt: 'Today · 2h ago',
    imageUrl:
      'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1200&q=85',
    category: 'SOLAR SYSTEM',
    readTime: '6 min read',
    url: 'https://science.nasa.gov/',
  },
  {
    id: 'earth-night',
    title: 'A new view of Earth after dark',
    summary:
      'A fresh satellite composite reveals how our planet’s cities and coastlines glow after sunset.',
    source: 'NASA Earth Observatory',
    publishedAt: 'Yesterday · 8:30 AM',
    imageUrl:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=85',
    category: 'OUR PLANET',
    readTime: '4 min read',
    url: 'https://earthobservatory.nasa.gov/',
  },
  {
    id: 'deep-field',
    title: 'Looking deeper into the universe’s first galaxies',
    summary:
      'Astronomers are piecing together a clearer picture of how the earliest galaxies took shape.',
    source: 'European Space Agency',
    publishedAt: 'Jun 12 · 11:15 AM',
    imageUrl:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=85',
    category: 'DEEP SPACE',
    readTime: '8 min read',
    url: 'https://www.esa.int/',
  },
  {
    id: 'lunar-mission',
    title: 'The next chapter of lunar exploration is taking shape',
    summary:
      'Engineers are testing new tools and habitats designed to help people explore the Moon for longer.',
    source: 'Space.com',
    publishedAt: 'Jun 10 · 4:45 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85',
    category: 'EXPLORATION',
    readTime: '5 min read',
    url: 'https://www.space.com/',
  },
];
