import raw from './trang.json';
export type Block = { t: 'h' | 'p' | 'li' | 'sub' | 'note' | 'img' | 'bieuphi'; x?: string; src?: string; em?: boolean };
export type Trang = { path: string; title: string; goc: string; parent: string | null; blocks: Block[] };
export const trang = raw as Trang[];
export const byPath = Object.fromEntries(trang.map((t) => [t.path, t])) as Record<string, Trang>;
export const tomTat = (t: Trang, n = 2) => t.blocks.filter((b) => b.t === 'li' || (b.t === 'p' && !b.em)).slice(0, n).map((b) => b.x!);
