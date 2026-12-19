import fs from 'node:fs';
import path from 'node:path';

// Reads content/tailscale-glossary.md, the single source for every definition
// used by the Tailscale case study and prototype. Runs at build time only.

export type GlossaryEntry = {
  num: number;
  term: string;
  status: string;      // e.g. 'proposed entry', 'in Tailscale glossary (under "Full tunnel")'
  proposed: boolean;
  definition: string;
};

export function getTailscaleGlossary(): GlossaryEntry[] {
  const file = path.join(process.cwd(), 'content', 'tailscale-glossary.md');
  const md = fs.readFileSync(file, 'utf8');

  return md.split(/^## /m).slice(1).map((block) => {
    const [heading, ...lines] = block.trim().split('\n').map((l) => l.trim());
    const match = heading.match(/^(\d+)\.\s+(.+)$/);
    if (!match) throw new Error(`tailscale-glossary.md: bad heading "${heading}"`);

    const statusLine = lines.find((l) => l.startsWith('Status:'));
    if (!statusLine) throw new Error(`tailscale-glossary.md: "${heading}" has no Status line`);
    const status = statusLine.slice('Status:'.length).trim();

    const definition = lines.filter((l) => l && !l.startsWith('Status:')).join(' ');
    if (!definition) throw new Error(`tailscale-glossary.md: "${heading}" has no definition`);

    return {
      num: Number(match[1]),
      term: match[2].trim(),
      status,
      proposed: /^proposed/i.test(status),
      definition,
    };
  });
}
