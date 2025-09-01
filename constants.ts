import type { CartoonStyle, CartoonTone } from './types';

export const CARTOON_STYLES: CartoonStyle[] = [
  {
    id: 'classic',
    name: 'Classic B&W',
    prompt: 'A political cartoon in a classic, black and white, satirical, hand-drawn newspaper style from the 1950s. Uses clear ink lines and cross-hatching for shading',
  },
  {
    id: 'minimalist',
    name: 'Modern Minimalist',
    prompt: 'A modern, minimalist political cartoon with bold, simple lines, and limited flat colors. The style is clean, vector-like, and focuses on a single, clever visual metaphor with plenty of negative space',
  },
  {
    id: 'caricature',
    name: 'Exaggerated Caricature',
    prompt: 'A vibrant, colorful political cartoon in a highly exaggerated caricature style. Characters have oversized heads and dramatic, comical expressions. The scene is dynamic and filled with humorous details',
  },
];

export const CARTOON_TONES: CartoonTone[] = [
  {
    id: 'serious',
    name: 'Serious and dramatic',
    prompt: 'The tone of the cartoon is serious and dramatic.',
  },
  {
    id: 'dark-humor',
    name: 'Darkly humorous',
    prompt: 'The tone of the cartoon is darkly humorous.',
  },
  {
    id: 'sarcastic',
    name: 'Sarcastic and ironic',
    prompt: 'The tone of the cartoon is sarcastic and ironic.',
  },
];
