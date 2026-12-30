export const darkThemes = [
  { name: 'dark',   background: '#262b28', text: '#ddd8c6' },
  { name: 'coffee', background: '#130303', text: '#ffcdbc' },
  { name: 'moss',   background: '#18241b', text: '#d8e6c8' },
  { name: 'wine',   background: '#2a0d16', text: '#f2d4c9' },
  { name: 'plum',   background: '#241426', text: '#ecd8f0' },
  { name: 'slate',  background: '#141a26', text: '#d4dcea' },
  { name: 'sand',   background: '#2b2213', text: '#f0e4c2' },
] as const;

export const lightThemes = [
  { name: 'light',   background: '#e9e5d8', text: '#2a2f2b' },
  { name: 'paper',   background: '#f1ecdf', text: '#2b2e28' },
  { name: 'sage',    background: '#e4ecda', text: '#25301d' },
  { name: 'blush',   background: '#f6e3e3', text: '#33232a' },
  { name: 'mist',    background: '#e2eeee', text: '#1e2e2c' },
  { name: 'lavender',background: '#ece6f2', text: '#2b2233' },
  { name: 'butter',  background: '#faf3dd', text: '#3a2c12' },
] as const;

export type Theme = (typeof darkThemes)[number] | (typeof lightThemes)[number];
