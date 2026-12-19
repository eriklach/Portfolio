import type { Metadata } from 'next';
import Prototype from '@/components/tailscale/Prototype';
import { getTailscaleGlossary } from '@/lib/tailscaleGlossary';
import './prototype.css';

export const metadata: Metadata = {
  title: 'What is Tailscale? (concept redesign) | Erik Lachapelle',
  description: 'Concept redesign of the “What is Tailscale?” docs page by Erik Lachapelle. Not affiliated with Tailscale.',
  robots: { index: false, follow: false },
};

export default function TailscalePrototypePage() {
  const glossary = getTailscaleGlossary();
  return (
    <>
      {/* Inter + JetBrains Mono stand in for Tailscale's own typefaces, as in the mockup */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        precedence="default"
      />
      <Prototype glossary={glossary} />
    </>
  );
}
