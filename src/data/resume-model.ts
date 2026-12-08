export const sections = ['experience', 'projects', 'education'] as const;
export const fields = ['name','title','email','linkedin','github','summary','skills'] as const;
export type Section = typeof sections[number];
export type Field = typeof fields[number];
export type Entry = { title: string; detail: string; description: string; url: string };
export type Resume = Record<Field, string> & Record<Section, Entry[]>;
export const emptyEntry = (): Entry => ({ title:'', detail:'', description:'', url:'' });
export const text = (value: unknown) => typeof value === 'string' ? value : '';
export const lines = (value: string) => value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
export function httpsUrl(value: string): string | undefined {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined;
  } catch { return undefined; }
}
export function emailLink(value: string): string | undefined {
  const s=value.trim();
  return /^[^@\s<>"?#&:]+@[^@\s<>"?#&:]+\.[^@\s<>"?#&:]+$/.test(s) ? 'mailto:'+s : undefined;
}
export function parseResume(value: unknown): Resume {
  if (!value || typeof value !== 'object') throw new Error('Choose a résumé JSON backup.');
  const data=value as Record<string, unknown>;
  if (typeof data.name !== 'string' || typeof data.title !== 'string' || !sections.every(k=>Array.isArray(data[k]))) throw new Error('This file does not match the résumé format.');
  const model={} as Resume;
  for (const field of fields) model[field]=text(data[field]).slice(0,10000);
  for (const section of sections) model[section]=(data[section] as unknown[]).slice(0,40).filter(x=>x && typeof x==='object').map(x=>{
    const item=x as Record<string,unknown>;
    return { title:text(item.title).slice(0,240), detail:text(item.detail).slice(0,400), description:text(item.description).slice(0,4000), url:text(item.url).slice(0,1200) };
  });
  return model;
}
