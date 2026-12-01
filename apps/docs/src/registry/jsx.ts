import React from 'react';

/** Serialize a React element tree to JSX source, so examples show the exact code that renders them. */
function nameOf(type: unknown): string {
  if (typeof type === 'string') return type;
  if (type === React.Fragment) return '';
  const t = type as { displayName?: string; name?: string; render?: { name?: string; displayName?: string } };
  return t.displayName || t.name || t.render?.displayName || t.render?.name || 'Component';
}
function propVal(v: unknown, used: Set<string>): string | null {
  if (v === undefined) return null;
  if (v === true) return '';
  if (typeof v === 'string') return /["\n{}]/.test(v) ? `={\`${v.replace(/`/g, '\\`')}\`}` : `="${v}"`;
  if (typeof v === 'number' || typeof v === 'boolean') return `={${v}}`;
  if (typeof v === 'function') return '={() => {}}';
  if (React.isValidElement(v)) return `={${toJsx(v, 0, used).trim()}}`;
  if (Array.isArray(v) && v.some(x => React.isValidElement(x))) return `={<>${v.map(x => toJsx(x, 0, used).trim()).join('')}</>}`;
  try { return `={${JSON.stringify(v, (_k, x) => (typeof x === 'function' ? '__fn__' : React.isValidElement(x) ? '__el__' : x)).replace(/"__fn__"/g, '() => {}').replace(/"__el__"/g, '<… />').replace(/"(\w+)":/g, '$1: ').replace(/,(?=\S)/g, ', ')}}`; } catch { return '={…}'; }
}
export function toJsx(node: React.ReactNode, indent = 0, used: Set<string> = new Set()): string {
  const pad = '  '.repeat(indent);
  if (node === null || node === undefined || node === false || node === true) return '';
  if (typeof node === 'string' || typeof node === 'number') return pad + String(node) + '\n';
  if (Array.isArray(node)) return node.map(n => toJsx(n, indent, used)).join('');
  if (!React.isValidElement(node)) return '';
  const el = node as React.ReactElement<Record<string, unknown>>;
  const name = nameOf(el.type); if (name && /^[A-Z]/.test(name)) used.add(name);
  const { children, ...props } = el.props as Record<string, unknown> & { children?: React.ReactNode };
  const attrs = Object.entries(props).filter(([k]) => k !== 'key').map(([k, v]) => { const s = propVal(v, used); return s === null ? null : `${k}${s}`; }).filter(Boolean) as string[];
  const open = attrs.join(' ').length > 70 ? `<${name}\n${attrs.map(a => pad + '  ' + a).join('\n')}\n${pad}` : `<${name}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  const kids = React.Children.toArray(children as React.ReactNode);
  if (!kids.length) return `${pad}${open} />\n`.replace(/\n(\s*) \/>/, '\n$1/>');
  if (kids.length === 1 && (typeof kids[0] === 'string' || typeof kids[0] === 'number') && String(kids[0]).length < 60) return `${pad}${open}>${kids[0]}</${name}>\n`;
  return `${pad}${open}>\n${kids.map(k => toJsx(k, indent + 1, used)).join('')}${pad}</${name}>\n`;
}
/** Full snippet with an import line for the @lumberfi/ui names used. */
export function snippet(node: React.ReactNode): string {
  const used = new Set<string>();
  const body = toJsx(node, 0, used).trimEnd();
  const names = [...used].filter(n => !/^(Demo|Stateful|[A-Z]\w*Demo)$/.test(n)).sort();
  return (names.length ? `import { ${names.join(', ')} } from '@lumberfi/ui';\n\n` : '') + body;
}
