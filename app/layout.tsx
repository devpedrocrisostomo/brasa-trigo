import type { Viewport } from 'next';
import { Archivo_Black, DM_Sans } from 'next/font/google';

const display = Archivo_Black({ subsets: ['latin'], weight: '400', variable: '--f-display', display: 'swap' });
const body = DM_Sans({ subsets: ['latin'], variable: '--f-body', display: 'swap' });

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className={`${display.variable} ${body.variable}`}><body style={{ margin: 0 }}>{children}</body></html>;
}
