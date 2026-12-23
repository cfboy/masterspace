import { defineField } from 'sanity';

/** Optional alt text for screen readers and image search. The site falls back to the title. */
export const imageAltFields = [
  defineField({
    name: 'alt_es',
    title: 'Alt text (Spanish)',
    type: 'string',
    description: 'What the photo shows, e.g. "Baño con paredes de microcemento gris"',
  }),
  defineField({
    name: 'alt_en',
    title: 'Alt text (English)',
    type: 'string',
    description: 'What the photo shows, e.g. "Bathroom with gray microcement walls"',
  }),
];
