import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as UI from '../../../packages/ui/src';
import { CATALOG, LEVELS } from './catalog';
import { go, useHash, routeHref } from './shared';
import { Home, GetStarted, Foundations, ThemePage, LevelPage, ComponentPage, Iconography, WhatsNew } from './pages';
import { Fixtures } from './fixtures';
import './docs.css';

/** Every built docs page, for the test suite (collapsed nav sections don't render their links). */
(window as unknown as { __LDS_ROUTES: string[] }).__LDS_ROUTES = ['home', 'get-started', 'whats-new', 'foundations', 'iconography', 'theme',
  ...LEVELS.map(([lv]) => `level-${lv}`), ...CATALOG.filter(c => c.status === 'ready').map(c => `c-${c.id}`)];

declare const __LOGO__: string;

function SideNav({ route, onNavigate }: { route: string; onNavigate: () => void }) {
  const [open, setOpen] = useState<Record<string, boolean>>({ atom: true, foundations: true });
  const leaf = (id: string, label: string, depth: number, extra?: React.ReactNode) => (
    <a key={id} href={routeHref(id)} onClick={onNavigate} className={'ds-tree__leaf' + (route.split('--')[0] === id ? ' is-active' : '')} style={{ paddingLeft: `${0.75 + depth}rem` }} aria-current={route === id ? 'page' : undefined}><span>{label}</span>{extra}</a>
  );
  const branch = (id: string, label: string, children: React.ReactNode, href?: string) => (
    <div key={id} className="ds-tree__branch">
      <div className={'ds-tree__head is-top' + (href && route === href ? ' is-active' : '')} style={{ paddingLeft: '0.25rem' }}>
        <button type="button" className="ds-tree__toggle" aria-label={(open[id] ? 'Collapse ' : 'Expand ') + label} aria-expanded={!!open[id]} onClick={() => setOpen(o => ({ ...o, [id]: !o[id] }))}><UI.Icon name="chevron-right" size={16} className={open[id] ? 'is-open' : ''} /></button>
        {href ? <a href={routeHref(href)} onClick={onNavigate}>{label}</a> : <span>{label}</span>}
      </div>
      {open[id] && <div role="group">{children}</div>}
    </div>
  );
  return (
    <nav className="ds-tree" aria-label="Design system">
      {leaf('home', 'Home', 0)}
      {leaf('get-started', 'Get started', 0)}
      {leaf('whats-new', "What's new", 0)}
      {branch('foundations', 'Foundations', [leaf('foundations', 'Design tokens', 1), leaf('iconography', 'Iconography', 1), leaf('theme', 'MUI theme', 1)])}
      {LEVELS.map(([lv, name]) => branch(lv, name, CATALOG.filter(c => c.level === lv).map(c => leaf('c-' + c.id, c.name, 1, c.status === 'planned' ? <span className="ds-small" style={{ marginLeft: 'auto' }}>B{c.batch}</span> : undefined)), 'level-' + lv))}
    </nav>
  );
}

function Shell() {
  const route = useHash(); const [menu, setMenu] = useState(false);
  // Desktop: the navigation can be hidden so the page uses the full width. Remembered per browser; Ctrl/Cmd + \ toggles it.
  const [navHidden, setNavHidden] = useState(() => { try { return localStorage.getItem('lds-docs-nav') === 'hidden'; } catch { return false; } });
  const toggleNav = () => setNavHidden(h => { const n = !h; try { localStorage.setItem('lds-docs-nav', n ? 'hidden' : 'shown'); } catch { /* private mode */ } return n; });
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key === '\\') { e.preventDefault(); toggleNav(); } };
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key);
  }, []);
  if (route === 'fixtures') return <Fixtures />;
  let page: React.ReactNode;
  if (route === 'home') page = <Home />;
  else if (route === 'get-started') page = <GetStarted />;
  else if (route === 'whats-new') page = <WhatsNew />;
  else if (route === 'foundations') page = <Foundations />;
  else if (route === 'theme') page = <ThemePage />;
  else if (route === 'iconography' || route.startsWith('c-icon--') || route === 'c-icon') page = <Iconography />;
  else if (route.startsWith('level-')) page = <LevelPage level={route.slice(6) as never} />;
  else if (route.startsWith('c-')) page = <ComponentPage route={route} />;
  else page = <div><h1>Page not found</h1><UI.Button onClick={() => go('home')}>Go home</UI.Button></div>;
  return (
    <div className="ds-app">
      <header className="ds-head">
        <button type="button" className="ds-head__menu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(m => !m)}><UI.Icon name="menu" size={20} /></button>
        <button type="button" className="ds-head__collapse" aria-controls="ds-nav" aria-expanded={!navHidden} onClick={toggleNav}
          title={`${navHidden ? 'Show' : 'Hide'} navigation (Ctrl + \\)`} aria-label={navHidden ? 'Show navigation' : 'Hide navigation'}>
          <UI.Icon name={navHidden ? 'chevron-right-double' : 'chevron-left-double'} size={20} /></button>
        <a href="/" className="ds-head__brand">{__LOGO__ ? <img src={__LOGO__} alt="Lumber" /> : <strong>Lumber</strong>}<span className="ds-head__rule" /><span>Design system v2</span></a>
        <span className="ds-head__spacer" />
        <span className="ds-small" style={{ color: '#fff', opacity: .8 }}>v{__LDS_VERSION__} · MUI 9 · MUI X 9 Premium</span>
      </header>
      <div className={'ds-body' + (navHidden ? ' is-nav-hidden' : '')}>
        <aside id="ds-nav" className={'ds-side' + (menu ? ' is-open' : '')} aria-label="Documentation" {...({ inert: navHidden && !menu ? '' : undefined } as object)}><SideNav route={route} onNavigate={() => setMenu(false)} /></aside>
        <main className="ds-main" id="main"><div className={'ds-page' + (route.startsWith('c-') ? ' ds-page--wide' : '')} key={route.split('--')[0]}>{page}</div></main>
      </div>
    </div>
  );
}

declare const __MUI_X_LICENSE__: string;
declare const __LDS_VERSION__: string;
createRoot(document.getElementById('root')!).render(<UI.LumberProvider muiXLicenseKey={__MUI_X_LICENSE__ || undefined}><Shell /></UI.LumberProvider>);
