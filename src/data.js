import photosByFolder from 'virtual:photos';

const base = import.meta.env.BASE_URL;

export const site = {
  name: 'Satyavijay Rane',
  phone: '+91 87998 31765',
  email: 'satyavijayrane@gmail.com',
  instagram: 'https://instagram.com/satyavijayranephotgraphy',
  heroImage: `${base}images/hero/hero.jpeg`,
  location: 'Kankavli, Maharashtra',
};

// Optional description for a folder. Folders not listed here still show.
const texts = {
  wedding: 'Rituals, family and the quiet moments between them.',
  birthday: 'Candles, cake and every surprised face.',
  'pre-wedding': 'The two of you, before the big day.',
  'baby-shoot': 'Tiny hands, first smiles.',
};

// "baby-shoot" becomes "Baby shoot"
const toTitle = (folder) => {
  const words = folder.replace(/[-_]+/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export const categories = Object.entries(photosByFolder).map(([slug, files]) => ({
  slug,
  title: toTitle(slug),
  text: texts[slug] ?? '',
  photos: files.map((file) => `${base}${file}`),
}));