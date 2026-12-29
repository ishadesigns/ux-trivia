import '@fontsource-variable/dm-sans';
import '@fontsource-variable/fraunces';
import '@fontsource/covered-by-your-grace/latin-400.css';
import './globals.css';

export const metadata = {
  title: 'Sticky Patterns · UX research trivia',
  description: 'Practice UX research decisions with 60 source-backed scenarios. Explore AI, interviews, design systems and research strategy, one sticky note at a time.',
  applicationName: 'Sticky Patterns'
};

export const viewport = { themeColor: '#faf8f1', viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
