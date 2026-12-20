interface Preview {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  platform: string;
  description: string;
  highlight: string;
  features: string[];
  preview?: Preview;
  url: string;
  action: string;
  source?: string;
}

export const projects: Project[] = [
  {
    slug: 'bliss',
    name: 'Bliss',
    platform: 'Android music player',
    description: 'A native Android player for the DrivePlayer library. Browse by album art, follow the lyrics in time with the track, and save songs for offline listening.',
    highlight: 'Your music library, with lyrics in sync.',
    features: ['Synced lyrics', 'Offline playback', 'Artwork-based themes'],
    preview: { src: '/projects/bliss.webp', alt: 'Bliss Now Playing screen with full-screen album art and playback controls', width: 420, height: 887 },
    url: 'https://x9code.github.io/Bliss/',
    action: 'Explore Bliss',
    source: 'https://github.com/x9code/Bliss',
  },
  {
    slug: 'telos',
    name: 'Telos',
    platform: 'Android philosophy app',
    description: 'Start with a daily question, follow it into a classic text or course, then write down what you think in a private journal. It all works offline.',
    highlight: 'A daily question, a classic text, and a private journal.',
    features: ['Daily reflections', 'Classic texts', 'Private journal'],
    preview: { src: '/projects/telos.webp', alt: 'The Telos Today screen with a philosophy reading and a prompt for reflection', width: 420, height: 933 },
    url: 'https://x9code.github.io/Telos/',
    action: 'Explore Telos',
    source: 'https://github.com/x9code/Telos',
  },
  {
    slug: 'marginalia',
    name: 'Marginalia',
    platform: 'Android reading app',
    description: 'Browse bite-size cards on history, science, and geography offline. Search for a longer read when something catches your eye, and bookmark it for later.',
    highlight: 'Follow your curiosity through offline reading cards.',
    features: ['Offline cards', 'Search', 'Bookmarks'],
    url: 'https://github.com/x9code/Marginalia/releases/latest',
    action: 'View Android release',
  },
  {
    slug: 'driveplayer',
    name: 'DrivePlayer',
    platform: 'Web music player',
    description: 'Play music from a Google Drive library in the browser. Save playlists, sing along with synced lyrics, and see which tracks you come back to most.',
    highlight: 'Play your Google Drive music in the browser.',
    features: ['Google Drive', 'Listening stats', 'Playlists'],
    preview: { src: '/projects/driveplayer.webp', alt: 'DrivePlayer’s browser player showing album artwork and synchronized lyrics', width: 1100, height: 687 },
    url: 'https://www.driveplayer.online/',
    action: 'Open DrivePlayer',
    source: 'https://github.com/x9code/DrivePlayer',
  },
  {
    slug: 'folio',
    name: 'Folio',
    platform: 'Web résumé editor',
    description: 'Write alongside a live A4 preview, try a different layout, and export to PDF when it looks right. You can start in the browser without an account.',
    highlight: 'Edit your résumé next to a live A4 preview.',
    features: ['Live A4 preview', 'Layout choices', 'PDF export'],
    preview: { src: '/projects/folio.webp', alt: 'The Folio résumé editor with editing controls alongside an A4 page preview', width: 1100, height: 749 },
    url: 'https://effective-resume-editor.vercel.app/',
    action: 'Try Folio',
  },
];
