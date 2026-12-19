import type { Metadata } from 'next';

// Bare root layout. The portfolio's styles and chrome live in app/(site)/layout.tsx,
// so pages outside that group (the Tailscale prototype) start from a clean slate.
export const metadata: Metadata = {
  title: 'Erik Lachapelle | Product Designer & UX Writer',
  description: 'Portfolio of Erik Lachapelle, Product Designer & UX Writer based in Toronto.',
  icons: {
    icon: '/images/coffee-mug.png',
    apple: '/images/coffee-mug.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
