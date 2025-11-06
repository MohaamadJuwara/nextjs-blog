import './globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ThemeProvider } from './contexts/theme-context';
import { inter } from './ui/fonts';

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
