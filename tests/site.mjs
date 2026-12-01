import path from 'path';
/** The docs under test: an http(s) URL (vite preview, a Vercel preview) or a built HTML file. Routes are appended as #route; the site redirects them to paths. */
export const site = f => /^https?:\/\//.test(f) ? f.replace(/\/$/, '') + '/' : 'file://' + path.resolve(f);
