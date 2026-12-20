'use client';

import { useEffect, useRef, useState } from 'react';
import type { GlossaryEntry } from '@/lib/tailscaleGlossary';

/* Tailscale's Ask AI, reworked: it opens docked in the right margin so the page
   stays readable, and can expand into the large modal the current docs use.
   Answers are scripted (illustrative) and mark jargon with the same numbered
   terms as the page, defined inline from the shared glossary. */

type Msg = { role: 'user'; text: string } | { role: 'ai'; kind: 'example' | 'generic' };

const SUGGESTION = 'What does “replaces your legacy VPN, SASE, and PAM” mean?';
const stop = (e: React.MouseEvent) => e.preventDefault();

const Logo = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true"><g fill="currentColor"><circle cx="3" cy="3" r="2.4" opacity=".35" /><circle cx="11" cy="3" r="2.4" opacity=".35" /><circle cx="19" cy="3" r="2.4" opacity=".35" /><circle cx="3" cy="11" r="2.4" /><circle cx="11" cy="11" r="2.4" /><circle cx="19" cy="11" r="2.4" /><circle cx="3" cy="19" r="2.4" opacity=".35" /><circle cx="11" cy="19" r="2.4" /><circle cx="19" cy="19" r="2.4" opacity=".35" /></g></svg>
);

export default function AskAIChat({ glossary, openSignal = 0, onOpen }: { glossary: GlossaryEntry[]; openSignal?: number; onOpen?: () => void }) {
  const byNum = Object.fromEntries(glossary.map((g) => [g.num, g])) as Record<number, GlossaryEntry>;
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [def, setDef] = useState<string | null>(null); // `${msgIndex}-${termNum}`

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // Opened from outside (the "Try it" bar)
  useEffect(() => { if (openSignal > 0) setOpen(true); }, [openSignal]);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;
  useEffect(() => { if (open) onOpenRef.current?.(); }, [open]);

  // Focus the input when the panel opens or changes size; return focus to the button on close.
  useEffect(() => {
    if (open) inputRef.current?.focus();
    else if (wasOpen.current) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open, expanded]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing, def]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (expanded) setExpanded(false);
      else setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, expanded]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { role: 'user', text: q }]);
    setDraft('');
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: 'ai', kind: /sase|pam|legacy vpn/i.test(q) ? 'example' : 'generic' }]);
    }, 700);
  };

  const term = (i: number, n: number, label: string) => {
    const key = `${i}-${n}`;
    return (
      <button type="button" className={`tsp-term${def === key ? ' is-open' : ''}`} aria-expanded={def === key}
        onClick={() => setDef(def === key ? null : key)}>
        {label}<sup>{n}</sup>
      </button>
    );
  };

  const inlineDef = (i: number) => {
    if (!def?.startsWith(`${i}-`)) return null;
    const g = byNum[Number(def.split('-')[1])];
    if (!g) return null;
    return (
      <p className="tsp-note tsp-chat-def">
        <sup>{g.num}</sup> <b>{g.term}</b> — {g.definition}{' '}
        {g.proposed && <span className="tsp-tag">Proposed entry</span>}
      </p>
    );
  };

  return (
    <>
      {!open && (
        <button type="button" ref={buttonRef} className="tsp-askbtn" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <Logo size={20} />
          <span>Ask AI</span>
        </button>
      )}

      {open && expanded && <div className="tsp-chat-backdrop" onClick={() => setExpanded(false)} aria-hidden="true" />}

      {open && (
        <section className={`tsp-chat${expanded ? ' is-expanded' : ''}`} role="dialog" aria-modal={expanded} aria-labelledby="tsp-chat-title">
          <header className="tsp-chat-head">
            <span className="tsp-chat-logo"><Logo size={16} /></span>
            <h2 id="tsp-chat-title">Tailscale Ask AI</h2>
            <button type="button" className="tsp-chat-icon" onClick={() => setExpanded((x) => !x)}
              aria-label={expanded ? 'Dock to the side' : 'Expand'} title={expanded ? 'Dock to the side' : 'Expand'}>
              {expanded
                ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" /></svg>
                : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>}
            </button>
            <button type="button" className="tsp-chat-icon" onClick={() => { setExpanded(false); setOpen(false); }} aria-label="Close Ask AI" title="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </header>

          <div className="tsp-chat-body" ref={listRef} aria-live="polite">
            <p className="tsp-chat-intro">This is a custom LLM for Tailscale with access to all <a href="#" onClick={stop}>documentation</a> and our Get Started <a href="#" onClick={stop}>YouTube playlist</a>.</p>

            {msgs.length === 0 && (
              <div className="tsp-chat-suggest">
                <p className="tsp-mono">Try asking</p>
                <button type="button" className="tsp-chip" onClick={() => send(SUGGESTION)}>{SUGGESTION}</button>
              </div>
            )}

            {msgs.map((m, i) => m.role === 'user' ? (
              <p key={i} className="tsp-chat-user">{m.text}</p>
            ) : (
              <div key={i} className="tsp-chat-ai">
                {m.kind === 'example' ? (
                  <>
                    <p>Many companies use separate tools for remote access: a VPN to reach internal networks, {term(i, 2, 'SASE')} services to secure remote access, and {term(i, 3, 'PAM')} tools to control admin access to servers. Tailscale&rsquo;s approach is one private network where access is based on who you are, not where you connect from, so it can cover those jobs in one place.</p>
                    {inlineDef(i)}
                    <p className="tsp-mono tsp-ask-label">Sources</p>
                    <div className="tsp-ask-sources">
                      <a href="#" onClick={stop}>Zero Trust Networking (ZTN) →</a>
                      <a href="#" onClick={stop}>What is Tailscale PAM? →</a>
                    </div>
                  </>
                ) : (
                  <p>This chat is illustrative, so it isn&rsquo;t connected to a model. Try the suggested question, or highlight text on the page and choose &ldquo;Ask about this&rdquo; to get an answer in the margin.</p>
                )}
              </div>
            ))}

            {typing && <p className="tsp-chat-typing" aria-label="Answering"><i /><i /><i /></p>}
          </div>

          <form className="tsp-chat-form" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
            <label htmlFor="tsp-chat-input" className="tsp-sr">Ask me a question about Tailscale</label>
            <textarea
              id="tsp-chat-input" ref={inputRef} rows={2} value={draft} placeholder="Ask me a question about Tailscale..."
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(draft); } }}
            />
            <button type="submit" className="tsp-chat-send" aria-label="Send" disabled={!draft.trim() || typing}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            </button>
          </form>
          <p className="tsp-chat-foot tsp-mono">Illustrative prototype · Answers are scripted</p>
        </section>
      )}
    </>
  );
}
