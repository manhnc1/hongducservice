import raw from './trang.json';
import type { Lang } from '../i18n';
export type Block = { t: 'h' | 'p' | 'li' | 'sub' | 'note' | 'img' | 'bieuphi'; x?: string; xe?: string; src?: string; em?: boolean };
export type Trang = { path: string; title: string; titleEn: string; goc: string; parent: string | null; blocks: Block[] };
export const trang = raw as Trang[];
export const byPath = Object.fromEntries(trang.map((t) => [t.path, t])) as Record<string, Trang>;
export const ten = (p: Trang, lang: Lang) => (lang === 'en' ? p.titleEn : p.title);
export const txt = (b: Block, lang: Lang) => (lang === 'en' ? b.xe ?? b.x : b.x) ?? '';
export const tomTat = (t: Trang, lang: Lang, n = 2) => t.blocks.filter((b) => b.t === 'li' || (b.t === 'p' && !b.em)).slice(0, n).map((b) => txt(b, lang));
