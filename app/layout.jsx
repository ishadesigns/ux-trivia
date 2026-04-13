import './globals.css';

export const metadata = {
  title: 'Sticky Patterns',
  description: 'A playful UX trivia game built around sticky-note themes, design systems, IA, and product design patterns.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
