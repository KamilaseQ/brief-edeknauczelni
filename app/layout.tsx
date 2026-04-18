import type { Metadata } from 'next';
import './globals.css';
import { ScrollRevealSetup } from './components/ScrollRevealSetup';

export const metadata: Metadata = {
  metadataBase: new URL('https://brief-edeknauczelni.vercel.app'),
  title: 'Człowieku! Edek na uczelni - brief wydarzenia',
  description:
    'Brief wydarzenia o Edwardzie Warchockim i technologii humanoidalnej na Politechnice Warszawskiej.',
  openGraph: {
    title: 'Człowieku! Edek na uczelni - brief wydarzenia',
    description:
      'Spotkanie wokół technologii humanoidalnej, mediów, edukacji i biznesu - 29 kwietnia, Politechnika Warszawska.',
    url: 'https://brief-edeknauczelni.vercel.app',
    siteName: 'brief-edeknauczelni',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <ScrollRevealSetup />
        {children}
      </body>
    </html>
  );
}
