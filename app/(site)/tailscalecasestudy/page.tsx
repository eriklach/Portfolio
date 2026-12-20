import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tailscale Docs Concept | Erik Lachapelle',
  description: 'A concept redesign of the “What is Tailscale?” docs page. Not affiliated with Tailscale.',
  robots: { index: false, follow: false },
};

// The prototype is its own page with its own styles, so link to it with a plain <a>
// (a full page load) rather than next/link.
const PROTOTYPE = '/tailscalecasestudy/prototype';

export default function TailscaleCaseStudy() {
  return (
    <section className="ts-layout">
      <div className="ts-copy">
        <h1 className="cs-title rev">Tailscale<br />Docs<br />Concept</h1>
        <div className="ts-prose rev d1">
          <p>
            Most people reading Tailscale&rsquo;s docs are network, IT and DevOps engineers who already know the vocabulary,
            and the docs are written for them. But reading &ldquo;What is Tailscale?&rdquo; as a newcomer, I kept looking up
            terms like Zero Trust, SASE and PAM. The Ask AI chatbot helped, but its answers brought in new jargon, and its
            modal covered the page I was reading.
          </p>
          <p>
            So I redesigned the page to help newcomers and changed as little as possible for experienced readers. The copy
            stays exactly as it is. Key terms get a small number, and a definition opens in the margin only if you click it,
            so an expert reads straight past.
          </p>
          <p>
            I wanted to integrate the AI chat further into the docs, so highlighting any text lets you ask about it, and the
            answer appears beside the paragraph instead of in a modal, where you can pin it to keep it. Every definition comes
            from one glossary, so the margin notes, the glossary and the AI answers always match.
          </p>
          <p>
            I left Tailscale&rsquo;s copy and diagrams as they are. The one structural change is moving &ldquo;What is
            Tailscale?&rdquo; to the top of the Start section in the left-hand navigation, because it&rsquo;s the first thing
            a newcomer needs.
          </p>
          <p>
            If I were on the team, I&rsquo;d test whether margin definitions cut down on follow-up questions without slowing
            experienced readers down.
          </p>
        </div>

        <div className="ts-foot rev d2">
          <a href={PROTOTYPE} className="cs-cta">Open the prototype →</a>
          <p className="ts-note">
            Concept redesign, not affiliated with Tailscale. Page copy and diagrams from Tailscale Docs. The AI answer is
            illustrative.
          </p>
          <Link href="/" className="ts-back">← Back to my work</Link>
        </div>
      </div>

      {/* Preview — smaller and beside the copy, so the write-up is read first */}
      <aside className="ts-preview rev d2" aria-label="Prototype preview">
        <a href={PROTOTYPE} className="ts-preview-card">
          <span className="ts-preview-img">
            <Image
              src="/images/tailscale/prototype-preview.webp"
              alt="The redesigned “What is Tailscale?” page, with a definition and an AI answer open in the right margin"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectFit: 'cover', objectPosition: 'top left' }}
            />
          </span>
          <span className="ts-preview-cta">Open the interactive prototype →</span>
        </a>
        <p className="ts-preview-cap">Click a numbered term, highlight any text, or open Ask AI</p>
      </aside>
    </section>
  );
}
