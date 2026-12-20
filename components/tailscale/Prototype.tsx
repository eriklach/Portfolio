'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { GlossaryEntry } from '@/lib/tailscaleGlossary';
import AskAIChat from './AskAIChat';
import PageRail from './PageRail';

/* ─────────────────────────────────────────────────────────────
   "What is Tailscale?" concept redesign.
   Page copy is Tailscale's, unchanged. Definitions come from
   content/tailscale-glossary.md via the `glossary` prop.
   ───────────────────────────────────────────────────────────── */

const PAGE_VERSION = 'Sep 30, 2025'; // "Last validated" date; a pin saved against another version gets flagged
const PIN_KEY = 'tsp-pinned-answer-v1';
const EXAMPLE_QUOTE = 'replaces your legacy VPN, SASE, and PAM';

// Which row's margin each numbered term's definition opens in.
const TERM_ROW: Record<number, string> = { 1: 'intro', 2: 'intro', 3: 'intro', 4: 'tech', 5: 'tech', 6: 'tech', 7: 'figure', 8: 'benefit-1' };

type Ask = { quote: string; row: string; example: boolean; mode: 'Explain' | 'Ask AI' };
type Toolbar = { top: number; left: number; quote: string; row: string; example: boolean };

const stop = (e: React.MouseEvent) => e.preventDefault(); // placeholder links in the prototype

type TourKey = 'term' | 'highlight' | 'chat' | 'rail';
const TOUR: { key: TourKey; label: string }[] = [
  { key: 'term', label: 'Click a numbered term' },
  { key: 'highlight', label: 'Highlight any text' },
  { key: 'chat', label: 'Ask AI' },
  { key: 'rail', label: 'Hover the page rail' },
];

// Sections shown in the page rail, in page order.
const SECTIONS = [
  { id: 'technical-details', label: 'Technical details' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'streamlined-setup', label: 'Streamlined setup' },
  { id: 'security-and-privacy', label: 'Security and privacy' },
  { id: 'scalability-and-adaptability', label: 'Scalability and adaptability' },
  { id: 'use-cases', label: 'Use cases' },
  { id: 'get-started', label: 'Get started' },
  { id: 'glossary', label: 'Glossary' },
];

// Tailscale's green "for more information" callout, kept from the current page.
function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tsp-callout">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21.8 10A10 10 0 1 1 17 3.3" /><path d="m9 11 3 3L22 4" /></svg>
      <div>{children}</div>
    </div>
  );
}

export default function Prototype({ glossary }: { glossary: GlossaryEntry[] }) {
  const byNum = Object.fromEntries(glossary.map((g) => [g.num, g])) as Record<number, GlossaryEntry>;

  const [openTerm, setOpenTerm] = useState(0);
  const [ask, setAsk] = useState<Ask | null>(null);
  const [pinned, setPinned] = useState(false);
  const [pinStale, setPinStale] = useState(false);
  const [followUp, setFollowUp] = useState(false);
  const [toolbar, setToolbar] = useState<Toolbar | null>(null);

  // "Try it" guide: which features the visitor has tried, and demo triggers
  const [tried, setTried] = useState<Record<TourKey, boolean>>({ term: false, highlight: false, chat: false, rail: false });
  const [tourOpen, setTourOpen] = useState(true);
  const [chatSignal, setChatSignal] = useState(0);
  const [railDemo, setRailDemo] = useState(false);
  const mark = useCallback((k: TourKey) => setTried((t) => (t[k] ? t : { ...t, [k]: true })), []);

  const rootRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const exampleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const focusCard = useRef(false);

  /* ── Restore a pinned answer ── */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PIN_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as { version?: string };
      setAsk({ quote: EXAMPLE_QUOTE, row: 'intro', example: true, mode: 'Ask AI' });
      setPinned(true);
      setPinStale(saved.version !== PAGE_VERSION);
    } catch { /* storage unavailable: start unpinned */ }
  }, []);

  useEffect(() => {
    if (ask && focusCard.current) {
      focusCard.current = false;
      cardRef.current?.focus();
    }
  }, [ask]);

  const toggleTerm = (n: number) => { mark('term'); setOpenTerm((cur) => (cur === n ? 0 : n)); };

  /* ── Selection toolbar ── */
  const readSelection = useCallback(() => {
    const sel = window.getSelection();
    const main = mainRef.current;
    const root = rootRef.current;
    if (!sel || sel.isCollapsed || sel.rangeCount === 0 || !main || !root) { setToolbar(null); return; }
    const range = sel.getRangeAt(0);
    if (!main.contains(range.commonAncestorContainer)) { setToolbar(null); return; }
    const startEl = range.startContainer.nodeType === 1 ? (range.startContainer as Element) : range.startContainer.parentElement;
    const rowEl = startEl?.closest<HTMLElement>('[data-row]');
    const quote = sel.toString().replace(/\s+/g, ' ').trim();
    if (!rowEl || quote.length < 2) { setToolbar(null); return; }

    const rect = range.getBoundingClientRect();
    const rootRect = root.getBoundingClientRect();
    const half = 110;
    const left = Math.min(Math.max(rect.left + rect.width / 2 - rootRect.left, half + 8), rootRect.width - half - 8);
    const top = rect.top - rootRect.top - 52;
    const example = !!exampleRef.current && range.intersectsNode(exampleRef.current);
    setToolbar({ top, left, quote, row: rowEl.dataset.row!, example });
  }, []);

  useEffect(() => {
    const onUp = () => requestAnimationFrame(readSelection);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setToolbar(null); setOpenTerm(0); return; }
      if (e.shiftKey || e.key === 'Shift') requestAnimationFrame(readSelection);
    };
    const onChange = () => { const s = window.getSelection(); if (!s || s.isCollapsed) setToolbar(null); };
    document.addEventListener('mouseup', onUp);
    document.addEventListener('keyup', onKey);
    document.addEventListener('selectionchange', onChange);
    return () => {
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('keyup', onKey);
      document.removeEventListener('selectionchange', onChange);
    };
  }, [readSelection]);

  const openAsk = (mode: Ask['mode']) => {
    if (!toolbar) return;
    const { quote, row, example } = toolbar;
    mark('highlight');
    focusCard.current = true;
    setFollowUp(false);
    setAsk(example ? { quote: EXAMPLE_QUOTE, row: 'intro', example: true, mode } : { quote, row, example: false, mode });
    if (!example) { setPinned(false); }
    window.getSelection()?.removeAllRanges();
    setToolbar(null);
  };

  const showExample = () => {
    focusCard.current = true;
    setFollowUp(false);
    setAsk({ quote: EXAMPLE_QUOTE, row: 'intro', example: true, mode: 'Ask AI' });
    exampleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  /* ── "Try it" demos: each one shows the feature in action ── */
  const demo: Record<TourKey, () => void> = {
    term: () => {
      document.querySelector('[data-row="intro"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      mark('term');
      setOpenTerm(1);
    },
    highlight: () => {
      const el = exampleRef.current;
      if (!el) return;
      setAsk((a) => (a && !pinned ? null : a));
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        readSelection(); // shows the Explain / Ask about this toolbar; the visitor clicks it
      }, 500);
    },
    chat: () => setChatSignal((n) => n + 1),
    rail: () => {
      mark('rail');
      setRailDemo(true);
      window.setTimeout(() => setRailDemo(false), 3500);
    },
  };
  const triedCount = TOUR.filter((t) => tried[t.key]).length;
  const nextStep = TOUR.find((t) => !tried[t.key])?.key;

  const togglePin = () => {
    const next = !pinned;
    setPinned(next);
    setPinStale(false);
    try {
      if (next) localStorage.setItem(PIN_KEY, JSON.stringify({ quote: EXAMPLE_QUOTE, version: PAGE_VERSION, pinnedAt: new Date().toISOString() }));
      else localStorage.removeItem(PIN_KEY);
    } catch { /* storage unavailable: pin lasts for this visit only */ }
  };

  const closeAsk = () => {
    if (pinned) { try { localStorage.removeItem(PIN_KEY); } catch { /* ignore */ } }
    setPinned(false);
    setPinStale(false);
    setAsk(null);
  };

  /* ── Pieces ── */
  const term = (n: number, label: string) => (
    <button
      type="button"
      className={`tsp-term${openTerm === n ? ' is-open' : ''}`}
      aria-expanded={openTerm === n}
      aria-controls={`tsp-note-${n}`}
      onClick={() => toggleTerm(n)}
    >
      {label}<sup>{n}</sup>
    </button>
  );

  const note = (n: number) => {
    const g = byNum[n];
    if (!g) return null;
    return (
      <p className="tsp-note" id={`tsp-note-${n}`}>
        <sup>{n}</sup> <b>{g.term}</b> — {g.definition}{' '}
        {g.proposed && <span className="tsp-tag">Proposed entry</span>}{' '}
        <a href="#glossary" className="tsp-mono tsp-gloss-link">Glossary ↓</a>
      </p>
    );
  };

  const askCard = () => {
    if (!ask) return null;
    return (
      <div className="tsp-ask" ref={cardRef} tabIndex={-1} role="region" aria-label="AI answer">
        <div className="tsp-ask-head">
          <span className="tsp-mono">{ask.mode}</span>
          <button type="button" className="tsp-ask-close" onClick={closeAsk} aria-label={pinned ? 'Unpin and close answer' : 'Close answer'}>×</button>
        </div>
        <p className="tsp-ask-quote">“{ask.quote}”</p>

        {ask.example ? (
          <>
            {pinStale && <p className="tsp-ask-stale">This page has changed since you pinned this answer. Check that it&rsquo;s still accurate.</p>}
            <p className="tsp-note tsp-ask-body">
              Many companies use separate tools for remote access: a VPN to reach internal networks,{' '}
              {term(2, 'SASE')} services to secure remote access, and {term(3, 'PAM')} tools to control admin access
              to servers. Tailscale&rsquo;s approach is one private network where access is based on who you are, not where you
              connect from, so it can cover those jobs in one place.
            </p>
            <p className="tsp-mono tsp-ask-label">Sources</p>
            <div className="tsp-ask-sources">
              <a href="#" onClick={stop}>Zero Trust Networking (ZTN) →</a>
              <a href="#" onClick={stop}>What is Tailscale PAM? →</a>
            </div>
            <div className="tsp-ask-actions">
              <button type="button" className={`tsp-chip${pinned ? ' is-on' : ''}`} aria-pressed={pinned} onClick={togglePin}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 17v5M5 17h14l-2-5V4H7v8z" /></svg>
                {pinned ? 'Pinned' : 'Pin'}
              </button>
              <button type="button" className="tsp-chip" aria-expanded={followUp} onClick={() => setFollowUp((f) => !f)}>Follow up</button>
            </div>
            {pinned && <p className="tsp-ask-pinned">Stays on this page in this browser. We&rsquo;ll flag it if the page changes.</p>}
            {followUp && (
              <form className="tsp-follow" onSubmit={(e) => e.preventDefault()}>
                <label className="tsp-sr" htmlFor="tsp-follow-input">Follow-up question</label>
                <input id="tsp-follow-input" type="text" placeholder="Ask a follow-up question" autoFocus />
                <p>Illustrative prototype: follow-up questions aren&rsquo;t connected.</p>
              </form>
            )}
          </>
        ) : (
          <>
            <p className="tsp-note tsp-ask-body">
              This prototype has one illustrative answer, for a phrase in the first paragraph. In the real product, the answer to
              your selection would appear here.
            </p>
            <div className="tsp-ask-actions">
              <button type="button" className="tsp-chip" onClick={showExample}>Show the example answer</button>
            </div>
          </>
        )}
      </div>
    );
  };

  // Margin column for a row: its open definition, then the answer card if it belongs here.
  const side = (row: string) => (
    <div className="tsp-side" aria-live="polite">
      {openTerm > 0 && TERM_ROW[openTerm] === row && note(openTerm)}
      {ask && ask.row === row && askCard()}
    </div>
  );


  const exampleLit = !!ask?.example;

  return (
    <div className={`tsp${tourOpen ? ' has-tour' : ''}`} ref={rootRef}>
      {/* Concept label strip */}
      <div className="tsp-strip tsp-mono">
        <a href="/tailscalecasestudy" className="tsp-strip-back">← Case study</a>
        <span>Concept redesign by Erik Lachapelle · Not affiliated with Tailscale · Page copy from Tailscale Docs · AI answer is illustrative</span>
      </div>

      {tourOpen && (
        <div className="tsp-tour" role="region" aria-label="Try the prototype">
          <p className="tsp-tour-title"><b>Try it.</b> This page is an interactive prototype. Click a step to see it in action:</p>
          <ol className="tsp-tour-steps">
            {TOUR.map((t, i) => (
              <li key={t.key}>
                <button
                  type="button"
                  className={`tsp-tour-step${tried[t.key] ? ' is-done' : ''}${nextStep === t.key ? ' is-next' : ''}`}
                  onMouseDown={t.key === 'highlight' ? stop : undefined}
                  onClick={demo[t.key]}
                >
                  <span className="tsp-tour-n" aria-hidden="true">{tried[t.key] ? '✓' : i + 1}</span>
                  {t.label}
                  {tried[t.key] && <span className="tsp-sr"> (tried)</span>}
                </button>
              </li>
            ))}
          </ol>
          <div className="tsp-tour-meta">
            <span className="tsp-mono">{triedCount} of {TOUR.length} tried</span>
            <button type="button" className="tsp-tour-close" onClick={() => setTourOpen(false)} aria-label="Hide tips">×</button>
          </div>
        </div>
      )}

      <header className="tsp-header">
        <a href="#" onClick={stop} className="tsp-logo">
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><g fill="#18181b"><circle cx="3" cy="3" r="2.4" opacity=".25" /><circle cx="11" cy="3" r="2.4" opacity=".25" /><circle cx="19" cy="3" r="2.4" opacity=".25" /><circle cx="3" cy="11" r="2.4" /><circle cx="11" cy="11" r="2.4" /><circle cx="19" cy="11" r="2.4" /><circle cx="3" cy="19" r="2.4" opacity=".25" /><circle cx="11" cy="19" r="2.4" /><circle cx="19" cy="19" r="2.4" opacity=".25" /></g></svg>
          <span className="tsp-wordmark">tailscale</span>
          <span className="tsp-mono tsp-docs-label">Docs</span>
        </a>
        <label className="tsp-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5b5b66" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <span className="tsp-sr">Search the docs</span>
          <input type="search" placeholder="Search the docs" />
          <span className="tsp-mono tsp-kbd">⌘K</span>
        </label>
        <div className="tsp-header-actions">
          <a href="#" onClick={stop} className="tsp-login">Log in</a>
          <a href="#" onClick={stop} className="tsp-cta">Get started</a>
        </div>
      </header>

      <div className="tsp-body">
        <nav aria-label="Docs" className="tsp-nav">
          <p className="tsp-mono tsp-nav-current">01 Start</p>
          <ul className="tsp-nav-start">
            <li><a href="#" onClick={stop} aria-current="page">What is Tailscale?</a></li>
            <li><a href="#" onClick={stop}>Quickstart</a></li>
            <li><a href="#" onClick={stop}>Install Tailscale +</a></li>
            <li><a href="#" onClick={stop}>Quick guides +</a></li>
            <li><a href="#" onClick={stop}>OpenVPN migration guide</a></li>
            <li><a href="#" onClick={stop}>Legacy VPN migration guide</a></li>
            <li><a href="#" onClick={stop}>Set up an identity provider +</a></li>
          </ul>
          <ul className="tsp-mono tsp-nav-sections">
            {['02 Manage access', '03 Tailscale PAM: Govern privileged access', '04 Aperture: Secure AI', '05 Route traffic', '06 Set up servers', '07 Access & share services', '08 Share a web server', '09 Solutions', '10 Integrations', '11 FAQ', '12 Logging, streaming, and events', '13 Manage your organization', '14 Reference', '15 Get support', '16 Resources'].map((s) => (
              <li key={s}><a href="#" onClick={stop}>{s}</a></li>
            ))}
          </ul>
        </nav>

        <main className="tsp-main" ref={mainRef}>
          <p className="tsp-mono tsp-crumb">Start / <span>What is Tailscale?</span></p>
          <h1 className="tsp-h1">What is Tailscale?</h1>
          <p className="tsp-mono tsp-validated">Last validated {PAGE_VERSION} · <a href="#" onClick={stop}>Copy as Markdown</a> · <a href="#" onClick={stop}>View as Markdown</a></p>

          <div className="tsp-row" data-row="intro">
            <div className="tsp-txt">
            <p className="tsp-p tsp-lede">
              Tailscale is a {term(1, 'Zero Trust')} identity-based connectivity platform that{' '}
              <span ref={exampleRef} className={exampleLit ? 'tsp-lit' : undefined}>replaces your legacy VPN, {term(2, 'SASE')}, and {term(3, 'PAM')}</span>{' '}
              and connects remote teams, multi-cloud environments, CI/CD pipelines, Edge &amp; IoT devices, and AI workloads.
            </p>
            <p className="tsp-p">Out-of-the-box, Tailscale solves many networking headaches. It has a customizable configuration to meet the demands of managing a distributed workforce. Tailscale helps provision for internal self-hosted and external third-party applications. It scales for growth as your requirements change.</p>
            <p className="tsp-p">Tailscale is an ideal solution for <a href="#" onClick={stop}>DevOps</a>, <a href="#" onClick={stop}>IT</a>, and <a href="#" onClick={stop}>Security</a> teams.</p>
          </div>
            {side('intro')}
          </div>

          <h2 className="tsp-h2" id="technical-details">Technical details</h2>
          <div className="tsp-row" data-row="tech">
            <div className="tsp-txt">
            <p className="tsp-p">Tailscale is a secure networking solution that streamlines connecting devices and services securely across different networks. It enables encrypted point-to-point connections using the open source {term(4, 'WireGuard')} protocol, which means only devices on your private network can communicate with each other.</p>
            <p className="tsp-p">Tailscale creates a peer-to-peer mesh network (known as a {term(5, 'tailnet')}). However, you can still use Tailscale like a traditional VPN by routing all traffic through an {term(6, 'exit node')}.</p>
          </div>
            {side('tech')}
          </div>

          <figure className="tsp-figure" data-row="figure">
            <div className="tsp-fig-grid">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/tailscale/figure-1a-traditional-vpn.avif" width={2640} height={1940} alt="Figure 1(a): Traditional VPN. Devices across the US connect through a single VPN hub in the west, with 110 to 120 ms between distant devices." />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/tailscale/figure-1b-tailscale.avif" width={2640} height={1940} alt="Figure 1(b): Tailscale. Devices connect directly to each other, with 5 ms between neighbouring devices." />
            </div>
            <figcaption className="tsp-figcap">
              <span><span className="tsp-mono tsp-fignum">1(a)</span> The central gateway may or may not be close to users, thus resulting in higher {term(7, 'latency')}. Because traffic is centralized, it can also act as a bottleneck, slowing down connections further.</span>
              <span><span className="tsp-mono tsp-fignum">1(b)</span> With Tailscale, each device is connected to the other directly, resulting in lower latency.</span>
            </figcaption>
            <div className="tsp-fig-side" aria-live="polite">
              {openTerm > 0 && TERM_ROW[openTerm] === 'figure' && note(openTerm)}
              {ask && ask.row === 'figure' && askCard()}
            </div>
          </figure>

          <div className="tsp-row" data-row="approach">
            <div className="tsp-txt">
            <p className="tsp-p">The Tailscale approach avoids centralization where possible, resulting in both <a href="#" onClick={stop}>higher throughput</a> and lower latency as network traffic can flow directly between devices. Additionally, decentralization improves stability and reliability by reducing single points of failure.</p>
            <Callout><p>For more information, refer to <a href="#" onClick={stop}>how Tailscale works</a>.</p></Callout>
          </div>
            {side('approach')}
          </div>

          <h2 className="tsp-h2" id="benefits">Benefits</h2>
          <div className="tsp-row" data-row="benefits">
            <div className="tsp-txt">
            <p className="tsp-p">Some key advantages of Tailscale include secure and private connections between devices, a flexible network topology, and a streamlined setup. Tailscale is also cross-platform, infrastructure agnostic, and highly configurable. It supports the <a href="#" onClick={stop}>features</a> you need and the <a href="#" onClick={stop}>integrations</a> that you currently use.</p>
            <Callout><p>For more information, refer to <a href="#" onClick={stop}>why Tailscale is right for you</a>.</p></Callout>
          </div>
            {side('benefits')}
          </div>

          <div className="tsp-row tsp-benefit" data-row="benefit-1">
            <div className="tsp-txt">
            <p className="tsp-mono tsp-num">01</p>
            <h3 className="tsp-h3" id="streamlined-setup">Streamlined setup</h3>
            <p className="tsp-p tsp-p-sm">You can deploy a tailnet in minutes without requiring extensive configuration, server setup, and networking expertise. After you create an account, authenticating two or more devices automatically creates a tailnet with a sensible set of <a href="#" onClick={stop}>default access policies</a>. Connections between tailnet devices work seamlessly across firewalls and {term(8, 'Network Address Translation (NAT)')} without requiring port forwarding or complex firewall rules. This &quot;zero-config&quot; approach dramatically reduces the technical barriers to implementing secure networking, making it accessible to technical and non-technical users.</p>
          </div>
            {side('benefit-1')}
          </div>
          <div className="tsp-row tsp-benefit" data-row="benefit-2">
            <div className="tsp-txt">
            <p className="tsp-mono tsp-num">02</p>
            <h3 className="tsp-h3" id="security-and-privacy">Security and privacy</h3>
            <p className="tsp-p tsp-p-sm">The <a href="#" onClick={stop}>Tailscale security model</a> is built on modern, proven technologies and best practices such as end-to-end <a href="#" onClick={stop}>encryption</a> and a <a href="#" onClick={stop}>zero-trust architecture</a>. At its core, Tailscale uses WireGuard, a state-of-the-art VPN protocol known for its security and performance. This foundation is enhanced by Tailscale&rsquo;s commitment to compliance, <a href="#" onClick={stop}>security policies</a>, and security features such as <a href="#" onClick={stop}>access control policies</a> and <a href="#" onClick={stop}>Tailnet Lock</a>.</p>
          </div>
            {side('benefit-2')}
          </div>
          <div className="tsp-row tsp-benefit" data-row="benefit-3">
            <div className="tsp-txt">
            <p className="tsp-mono tsp-num">03</p>
            <h3 className="tsp-h3" id="scalability-and-adaptability">Scalability and adaptability</h3>
            <p className="tsp-p tsp-p-sm">Tailscale&rsquo;s flexible architecture is designed to grow seamlessly with your organization&rsquo;s needs. Whether you&rsquo;re scaling from a small team to a large enterprise or expanding across multiple geographic locations, Tailscale maintains its performance and security characteristics at scale. The distributed nature of its architecture means that adding new devices or users doesn&rsquo;t create bottlenecks that typically plague traditional VPN solutions.</p>
          </div>
            {side('benefit-3')}
          </div>

          <h2 className="tsp-h2" id="use-cases">Use cases</h2>
          <div className="tsp-row" data-row="usecases">
            <div className="tsp-txt">
            <p className="tsp-p">With its low barrier to getting started, versatility, and powerful capabilities, Tailscale seamlessly scales from personal use to enterprise deployments. Developers can use it to share work-in-progress features with their team, homelab enthusiasts can use it to <a href="#" onClick={stop}>access their media servers remotely</a>, and businesses can use it to <a href="#" onClick={stop}>secure their distributed workforce</a>, all without the hassle and overhead of traditional infrastructure setup and maintenance.</p>
          </div>
            {side('usecases')}
          </div>
          <div className="tsp-cards">
            {[
              ['Business VPN', 'Replace your legacy VPN and enable secure remote access to infrastructure.'],
              ['Privileged access (PAM)', 'Enable Zero Trust with just-in-time access and robust recording.'],
              ['Workload connectivity', 'Connect pipelines, apps, and Kubernetes workloads.'],
              ['CI/CD', 'Granular secure access to every runner and workload.'],
              ['Edge and IoT', 'Access, manage, and monitor thousands of devices.'],
              ['Securing AI', 'Unified AI governance for AI agents and users.'],
            ].map(([title, body]) => (
              <a key={title} href="#" onClick={stop} className="tsp-card"><span className="tsp-card-title">{title}</span><span className="tsp-card-body">{body}</span></a>
            ))}
          </div>
          <div className="tsp-wide">
            <Callout><p>For more information, refer to <a href="#" onClick={stop}>Tailscale Testimonials</a> and <a href="#" onClick={stop}>Tailscale Use Cases</a>!</p></Callout>
          </div>

          <h2 className="tsp-h2" id="get-started">Get started</h2>
          <div className="tsp-row" data-row="getstarted">
            <div className="tsp-txt">
            <p className="tsp-p">Getting started is as simple as creating an account, installing the Tailscale client, and logging into two or more devices. Visit the <a href="#" onClick={stop}>quickstart guide</a> to learn more.</p>
          </div>
            {side('getstarted')}
          </div>
          <div className="tsp-next">
            <a href="#" onClick={stop} className="tsp-next-card is-dark"><span className="tsp-mono">Next step</span><span className="tsp-next-title">Quickstart →</span><span className="tsp-next-body">Create an account, install the client and log in on two or more devices.</span></a>
            <a href="#" onClick={stop} className="tsp-next-card"><span className="tsp-mono">Coming from a VPN?</span><span className="tsp-next-title">Legacy VPN migration guide →</span><span className="tsp-next-body">Move your team from a traditional VPN to Tailscale.</span></a>
          </div>
          <div className="tsp-wide">
            <Callout>
              <p>To stay in touch, <a href="#" onClick={stop}>sign up for our newsletter</a>.</p>
              <p>You can also follow us on <a href="#" onClick={stop}>Twitter</a>, <a href="#" onClick={stop}>Hachyderm</a>, and <a href="#" onClick={stop}>YouTube</a>.</p>
            </Callout>
          </div>

          <section id="glossary" className="tsp-glossary">
            <h2>Glossary</h2>
            <p className="tsp-mono tsp-gloss-sub">Terms on this page · From the Tailscale glossary, or proposed for it</p>
            <dl className="tsp-gloss-grid">
              {glossary.map((g) => (
                <div key={g.num} id={`tsp-gloss-${g.num}`}>
                  <dt><sup>{g.num}</sup> {g.term}</dt>
                  <dd>
                    {g.definition}{' '}
                    {g.proposed
                      ? <span className="tsp-tag">Proposed entry</span>
                      : <span className="tsp-status">{g.status.charAt(0).toUpperCase() + g.status.slice(1)}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

        </main>
      </div>

      {toolbar && (
        <div className="tsp-toolbar" style={{ top: toolbar.top, left: toolbar.left }} role="toolbar" aria-label="Selected text">
          <button type="button" onMouseDown={stop} onClick={() => openAsk('Explain')}>Explain</button>
          <button type="button" onMouseDown={stop} onClick={() => openAsk('Ask AI')} className="is-primary">Ask about this</button>
        </div>
      )}

      <PageRail sections={SECTIONS} demo={railDemo} onReveal={() => mark('rail')} />
      <AskAIChat glossary={glossary} openSignal={chatSignal} onOpen={() => mark('chat')} />

      {!tourOpen && (
        <button type="button" className="tsp-tour-pill" onClick={() => setTourOpen(true)}>
          Try it · {triedCount}/{TOUR.length}
        </button>
      )}
    </div>
  );
}
