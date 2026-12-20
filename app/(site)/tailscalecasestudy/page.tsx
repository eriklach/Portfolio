import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getTailscaleGlossary } from '@/lib/tailscaleGlossary';

export const metadata: Metadata = {
  title: 'Tailscale Docs Concept | Erik Lachapelle',
  description: 'A concept redesign of the “What is Tailscale?” docs page. Not affiliated with Tailscale.',
  robots: { index: false, follow: false },
};

// The prototype is its own page with its own styles, so link to it with a plain <a>
// (a full page load) rather than next/link.
const PROTOTYPE = '/tailscalecasestudy/prototype';

export default function TailscaleCaseStudy() {
  const glossary = getTailscaleGlossary();
  const proposed = glossary.filter((g) => g.proposed);

  return (
    <>
      {/* INTRO */}
      <section className="cs-intro">
        <div className="rev">
          <h1 className="cs-title">Tailscale<br />Docs<br />Concept</h1>
          <p className="cs-subtitle">Redesigning &ldquo;What is Tailscale?&rdquo; for people who are new to it.</p>
          <p className="cs-description">
            A concept for Tailscale&rsquo;s Product Designer, Docs &amp; Learning role. I took one real docs page and redesigned
            it so a newcomer can understand it without leaving it.
          </p>
          <a href={PROTOTYPE} className="cs-cta">Open the prototype →</a>
        </div>
        <div className="cs-meta-grid rev d2">
          <div className="cs-meta-card"><div className="cs-meta-label">Role</div><div className="cs-meta-value">Product designer (self-initiated concept)</div></div>
          <div className="cs-meta-card"><div className="cs-meta-label">Focus</div><div className="cs-meta-value">Information architecture, content presentation, interaction design</div></div>
          <div className="cs-meta-card"><div className="cs-meta-label">Built with</div><div className="cs-meta-value">Claude design canvas, Next.js</div></div>
          <div className="cs-meta-card"><div className="cs-meta-label">Status</div><div className="cs-meta-value">Concept. Not affiliated with Tailscale.</div></div>
        </div>
      </section>

      {/* BANNER — links to the prototype */}
      <a href={PROTOTYPE} className="cs-banner rev" aria-label="Open the prototype" style={{ aspectRatio: '16 / 10', background: '#fff' }}>
        <Image
          src="/images/tailscale/prototype-preview.webp"
          alt="The redesigned “What is Tailscale?” page, with a definition and an AI answer open in the right margin"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'top center', opacity: 1, mixBlendMode: 'normal' }}
        />
      </a>

      {/* SECTION 1 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">01 —</div>
          <h2 className="cs-section-title">The<br />Problem</h2>
          <p className="cs-section-sub">I&rsquo;m the newcomer these docs are written for.</p>
        </div>
        <div className="cs-col rev d1">
          <div>
            <div className="cs-col-label">Reading the docs</div>
            <div className="cs-col-body">
              <p>I&rsquo;m new to Tailscale, so I started where a newcomer would: the &ldquo;What is Tailscale?&rdquo; page.</p>
              <p>I kept stopping to look things up. Zero Trust, SASE, PAM, tailnet. Each one sent me to another tab, then back to find my place.</p>
            </div>
          </div>
        </div>
        <div className="cs-col rev d2">
          <div>
            <div className="cs-col-label">Asking the chatbot</div>
            <div className="cs-col-body">
              <p>Tailscale&rsquo;s Ask AI chatbot sits in the bottom corner and opens in a modal. Its answers were good, but they brought in new jargon, like IdP and SCIM, so I had to ask again.</p>
              <p>And while I was asking, the modal covered the page I was trying to read.</p>
            </div>
          </div>
        </div>
        <div className="cs-span-2 rev d3">
          <div className="cs-card">
            <div className="cs-card-label">The question</div>
            <div className="cs-card-body"><p>How might the page explain itself right where the reader gets stuck, without taking them away from what they&rsquo;re reading?</p></div>
          </div>
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">02 —</div>
          <h2 className="cs-section-title">What<br />I Found</h2>
          <p className="cs-section-sub">More than 20 technical terms, none of them defined on the page.</p>
        </div>
        <div className="cs-col rev d1">
          <div>
            <div className="cs-col-label">Undefined jargon</div>
            <div className="cs-col-body">
              <p>&ldquo;What is Tailscale?&rdquo; uses more than 20 technical terms without defining them. That&rsquo;s fine if you&rsquo;re an experienced network engineer. It&rsquo;s a lot to take in if you&rsquo;re new, and newcomers are who this page is for.</p>
            </div>
          </div>
        </div>
        <div className="cs-col rev d2">
          <div>
            <div className="cs-col-label">Gaps in the glossary</div>
            <div className="cs-col-body">
              <p>I picked the {glossary.length} terms that stand between a newcomer and the page&rsquo;s main ideas. {proposed.length} of them ({proposed.map((g) => g.term).join(', ')}) aren&rsquo;t in Tailscale&rsquo;s own glossary.</p>
              <p>I marked those as proposed entries for the technical writers to review.</p>
            </div>
          </div>
        </div>
        <div className="cs-span-2 rev d3">
          <div className="cs-pipeline">
            {glossary.map((g) => (
              <div key={g.num} className="cs-pipeline-step">
                <span className="cs-pipeline-num">{String(g.num).padStart(2, '0')}</span>
                <span className="cs-pipeline-body">
                  <strong>{g.term}</strong> — {g.proposed ? 'Proposed entry' : g.status.charAt(0).toUpperCase() + g.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">03 —</div>
          <h2 className="cs-section-title">The<br />Design</h2>
          <p className="cs-section-sub">Answer questions in the margin, so the reader never loses their place.</p>
          <a href={PROTOTYPE} className="cs-cta" style={{ marginTop: 28 }}>Try the prototype →</a>
        </div>
        <div className="cs-span-2 rev d2">
          <div className="cs-gap-list">
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Layout</div>
              <div className="cs-gap-problem">A calm reading column with room in the margin.</div>
              <div className="cs-gap-fix">Inspired by makingsoftware.com: one reading column, definitions in the right margin, numbered section labels in monospace and a glossary at the end. It uses Tailscale&rsquo;s brand, not makingsoftware&rsquo;s: black and white, a sans-serif with monospace accents, and blue links.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Margin definitions</div>
              <div className="cs-gap-problem">Key terms are underlined with a small number.</div>
              <div className="cs-gap-fix">Click one and its definition opens in the margin beside the paragraph. It never covers the text, so you keep your place. One opens at a time, and the terms are real buttons, so they work from the keyboard. The same definitions are collected in a numbered glossary at the bottom of the page.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Highlight to ask</div>
              <div className="cs-gap-problem">Select any text to get a small toolbar: Explain, or Ask about this.</div>
              <div className="cs-gap-fix">The answer opens in the margin next to what you selected, not in a chatbot modal. Answers mark their own jargon with the same numbered terms, so a definition is one click away instead of another question. Each answer lists its sources.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Ask AI, docked</div>
              <div className="cs-gap-problem">The chatbot stays, but it no longer covers the page.</div>
              <div className="cs-gap-fix">The Ask AI button keeps its place in the bottom-right corner. It now opens as a panel in the right margin, so you can read and ask at the same time. For longer conversations, you can expand it into the large modal the current docs use. Its answers use the same numbered terms as the page.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Pinned answers</div>
              <div className="cs-gap-problem">Useful answers can stay on the page.</div>
              <div className="cs-gap-fix">Pin an answer and it&rsquo;s there next time you open the page. If the page changes after you pin it, the answer gets flagged so it doesn&rsquo;t quietly go out of date. The prototype saves pins in your browser.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Page progress</div>
              <div className="cs-gap-problem">&ldquo;On this page&rdquo; becomes a quiet progress rail.</div>
              <div className="cs-gap-fix">A row of tick marks on the right edge shows how far through the page you are, with a longer tick for each section. Hover over it and the section names appear, so you can jump to one. It stays out of the way until you need it. Inspired by makingsoftware.com.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Sidebar</div>
              <div className="cs-gap-problem">&ldquo;What is Tailscale?&rdquo; moves to the top of Start.</div>
              <div className="cs-gap-fix">I kept all 16 sections of Tailscale&rsquo;s docs menu in their order and numbered them in monospace to match the page. The one change: &ldquo;What is Tailscale?&rdquo; is now the first page in Start. It&rsquo;s the first thing a newcomer needs, so it should be the first thing they see.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Single sourcing</div>
              <div className="cs-gap-problem">Every definition is written once and reused everywhere.</div>
              <div className="cs-gap-fix">The margin notes, the glossary at the bottom and the terms inside AI answers all pull from one glossary file. Writers update a definition in one place and it changes everywhere. It&rsquo;s an established docs practice, and one I used with Tridion at Autodesk. The prototype and the term list above both read from that same file.</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">04 —</div>
          <h2 className="cs-section-title">What I<br />Left Alone</h2>
          <p className="cs-section-sub">On purpose: their words, their callouts and their diagrams.</p>
        </div>
        <div className="cs-col rev d1">
          <div>
            <div className="cs-col-label">The copy</div>
            <div className="cs-col-body">
              <p>Technical writers own the words. Every sentence on the redesigned page is Tailscale&rsquo;s current copy, unchanged.</p>
              <p>That includes the green &ldquo;For more information&rdquo; callouts and the newsletter links, which stay where Tailscale put them. The only new words are UI labels, card titles and this case study.</p>
            </div>
          </div>
        </div>
        <div className="cs-col rev d2">
          <div>
            <div className="cs-col-label">The diagrams</div>
            <div className="cs-col-body">
              <p>I didn&rsquo;t redraw Figure 1(a) and 1(b). They already show the difference between a traditional VPN and Tailscale clearly.</p>
              <p>The prototype uses screenshots of the originals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">05 —</div>
          <h2 className="cs-section-title">How I&rsquo;d<br />Test It</h2>
          <p className="cs-section-sub">A written plan. I haven&rsquo;t run these tests.</p>
        </div>
        <div className="cs-span-2 rev d2">
          <div className="cs-gap-list">
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Hypothesis 1</div>
              <div className="cs-gap-problem">Margin definitions reduce confusion.</div>
              <div className="cs-gap-fix"><strong>Measure:</strong> how often definitions get opened, fewer follow-up AI questions about terms that are already defined, and &ldquo;Was this helpful?&rdquo; ratings.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Hypothesis 2</div>
              <div className="cs-gap-problem">Highlight to ask works better than the corner chatbot.</div>
              <div className="cs-gap-fix"><strong>Measure:</strong> how often people ask questions, how they rate the answers, and whether they keep reading after they ask.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">Hypothesis 3</div>
              <div className="cs-gap-problem">Pinned answers help returning readers.</div>
              <div className="cs-gap-fix"><strong>Measure:</strong> how often people pin answers, and how often they come back to pages with pins.</div>
            </div>
          </div>
          <div className="cs-card" style={{ marginTop: 24 }}>
            <div className="cs-card-label">How I&rsquo;d run it</div>
            <div className="cs-card-body">
              <p>I&rsquo;d work with the growth team to A/B test on high-traffic pages, and run usability tests on lower-traffic pages.</p>
              <p>The questions readers ask are useful on their own, too. They show the writers which passages confuse people.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">06 —</div>
          <h2 className="cs-section-title">Mobile</h2>
          <p className="cs-section-sub">Designed desktop-first.</p>
        </div>
        <div className="cs-col rev d1">
          <div>
            <div className="cs-col-label">Why desktop first</div>
            <div className="cs-col-body">
              <p>Most docs reading happens on a computer, next to whatever you&rsquo;re setting up. That&rsquo;s an assumption, so I&rsquo;d check the docs analytics first.</p>
            </div>
          </div>
        </div>
        <div className="cs-col rev d2">
          <div>
            <div className="cs-col-label">On a phone</div>
            <div className="cs-col-body">
              <p>Definitions and answers would open in a bottom sheet instead of the margin.</p>
              <p>The prototype isn&rsquo;t built for small screens. On a narrow window, margin notes fall below their paragraph.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LABELS */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">Notes</div>
          <h2 className="cs-section-title">Labels</h2>
        </div>
        <div className="cs-span-2 rev d2">
          <ul className="cs-list">
            <li>This is a concept redesign. I&rsquo;m not affiliated with Tailscale.</li>
            <li>The page copy and diagrams come from Tailscale Docs.</li>
            <li>The AI answer in the prototype is illustrative. It&rsquo;s written for this concept, not generated by Tailscale&rsquo;s Ask AI.</li>
          </ul>
        </div>
      </section>

      {/* NEXT */}
      <div className="cs-next rev" style={{ gap: 16, flexWrap: 'wrap' }}>
        <a href={PROTOTYPE} className="cs-next-btn">Open the prototype →</a>
        <Link href="/" className="cs-next-btn">Back to my work</Link>
      </div>
    </>
  );
}
