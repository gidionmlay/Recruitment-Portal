import { writeFile } from 'node:fs/promises';
const packages = ['react', 'react-dom', 'vite', '@vitejs/plugin-react', 'typescript', 'tailwindcss', '@tailwindcss/vite', 'react-router', 'react-hook-form', '@hookform/resolvers', 'zod', 'motion', 'lucide-react', 'eslint', '@eslint/js', 'typescript-eslint', 'eslint-plugin-react-hooks', 'eslint-plugin-react-refresh', 'globals', 'prettier', 'vitest', '@testing-library/react', '@testing-library/jest-dom', '@testing-library/user-event', 'happy-dom', '@testing-library/dom', '@playwright/test', '@axe-core/playwright', '@types/react', '@types/react-dom', '@types/node'];
const majors = { tailwindcss: 4, '@tailwindcss/vite': 4, 'react-router': 7, 'typescript': 6, '@types/node': 24 };
const results = await Promise.all(packages.map(async name => {
 const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, { signal: AbortSignal.timeout(20000) });
 if (!response.ok) throw new Error(`${name}: ${response.status}`);
 const data = await response.json();
 const version = majors[name] ? Object.keys(data.versions).filter(v => new RegExp(`^${majors[name]}\\.\\d+\\.\\d+$`).test(v)).sort((a,b) => a.localeCompare(b, undefined, {numeric:true})).at(-1) : data['dist-tags'].latest;
 const meta = data.versions[version];
 return { name, version, peerDependencies: meta.peerDependencies ?? {}, engines: meta.engines ?? {}, peerDependenciesMeta: meta.peerDependenciesMeta ?? {} };
}));
await writeFile('docs/dependency-audit.json', JSON.stringify({ source: 'https://registry.npmjs.org', verifiedDate: '2026-12-07', packages: results }, null, 2) + '\n');
console.log(JSON.stringify(results, null, 2));
