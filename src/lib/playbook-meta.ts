import { execSync } from 'node:child_process';
import type { Locale } from './i18n';
import type { LocalizedPlaybookEntry } from './playbook';

// Slugs flagged as recently added; surfaced with a "New" badge in the TOC.
export const NEW_PLAYBOOK_SLUGS = new Set([
  'github',
  'github-copilot',
  'copilot-fusion',
  'mcp',
  'plugins',
  'governance',
  'other',
  'secret-scanning',
  'github-advanced-security',
  'code-quality',
  'pull-requests',
  'vscode-agents-window',
  'copilot-chat',
  'copilot-memory',
  'copilot-code-review',
  'code-scanning',
  'dependabot',
  'github-actions',
  'agentic-workflow',
  'copilot-app',
  'partner-agent',
  'copilot-access',
  'github-app',
]);

export function isNewPlaybookEntry(slug: string): boolean {
  return NEW_PLAYBOOK_SLUGS.has(slug);
}

// Per-entry slide indexes that show the "New" marker pinned above the
// clickable presentation nav bar. Numbers are 0-based progress-bar segment
// positions. The renderer merges the title header into the FIRST H2 group, so
// there is no standalone title slide: index N is simply the Nth `## H2` in the
// body (0-based). The auto-generated links slide is the final index.
export const NAV_HINT_SLIDES: Record<string, number[]> = {
  'github-app': [3],
  'github': [1, 3, 4, 5, 6, 8, 9, 10],
  'mcp': [6, 7],
  'plugins': [5],
  'copilot-chat': [1, 5],
  'governance': [10],
  'other': [1, 2],
  'secret-scanning': [2, 7],
  'code-quality': [4],
  'copilot-memory': [3],
  'pull-requests': [6, 7],
  'custom-agent': [2],
  'copilot-code-review': [7, 9],
  'code-scanning': [5, 8, 9],
  'dependabot': [5, 8, 9],
  'github-actions': [10],
  'agentic-workflow': [1],
  'copilot-app': [1, 2, 3, 4, 5, 6],
  'partner-agent': [2],
};

export function navHintSlides(slug: string): number[] {
  return NAV_HINT_SLIDES[slug] ?? [];
}

const dateCache = new Map<string, string | null>();

function entryFilePath(entry: LocalizedPlaybookEntry): string {
  const fromLoader = (entry.entry as { filePath?: string }).filePath;
  return fromLoader ?? `src/content/playbook/${entry.entry.id}.md`;
}

// Last commit date (ISO 8601) for the entry's source file, or null if unavailable.
export function playbookUpdatedISO(entry: LocalizedPlaybookEntry): string | null {
  const filePath = entryFilePath(entry);
  if (dateCache.has(filePath)) return dateCache.get(filePath)!;
  let iso: string | null = null;
  try {
    const out = execSync(`git log -1 --format=%cI -- "${filePath}"`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    iso = out || null;
  } catch {
    iso = null;
  }
  dateCache.set(filePath, iso);
  return iso;
}

export function formatPlaybookUpdated(iso: string | null, locale: Locale): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return locale === 'ja' ? `${y}.${m}.${d}` : `${y}-${m}-${d}`;
}
