
import './globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ThemeProvider } from './contexts/theme-context';
import { inter } from './ui/fonts';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | juwara-solutions',
    default: 'juwara-solutions',
  },
  description: 'Juwara Solutions is a software development company that provides software development services to businesses.',
   metadataBase: new URL('https://juwara-solutions.com'),

};



export const dynamic = 'force-dynamic';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
