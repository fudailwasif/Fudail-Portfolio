import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { profile, expertise, services } from './src/data/profile.js';
import { projectsData } from './src/data/projects.js';

const site = 'https://fudailwasif.vercel.app';
const personId = `${site}/#person`;
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const list = items => `<ul>${items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;

function projectLinks(project) {
  const caseLink = project.caseStudy ? `<a href="/projects/${escapeHtml(project.slug)}">Read the ${escapeHtml(project.title)} case study</a>` : '';
  const liveLink = project.live ? `<a href="${escapeHtml(project.live)}">${escapeHtml(project.liveLabel)} — ${escapeHtml(project.title)}</a>` : '';
  const sourceLink = project.source ? `<a href="${escapeHtml(project.source)}">Source code — ${escapeHtml(project.title)}</a>` : '';
  return [caseLink, liveLink, sourceLink].filter(Boolean).join(' · ');
}

function staticProject(project) {
  return `<article id="${escapeHtml(project.id)}">
    <p class="static-meta">${escapeHtml(project.number)} — ${projectsData.length} · ${escapeHtml(project.category)}${project.status ? ` · ${escapeHtml(project.status)}` : ''}</p>
    <h3>${projectLinks(project) ? `<a href="${project.caseStudy ? `/projects/${escapeHtml(project.slug)}` : escapeHtml(project.live)}">${escapeHtml(project.title)}${project.subtitle ? ` — ${escapeHtml(project.subtitle)}` : ''}</a>` : escapeHtml(project.title)}</h3>
    <p>${escapeHtml(project.description)}</p><p><strong>Engineering focus:</strong> ${escapeHtml(project.engineering)}</p>
    <p>${escapeHtml(project.details)}</p><p><strong>Technologies and focus:</strong> ${project.tags.map(escapeHtml).join(' · ')}</p>
    <p>${projectLinks(project)}</p>
  </article>`;
}

function staticFallback() {
  const projects = projectsData.map(staticProject).join('');
  const skills = expertise.map(group => `<li><strong>${escapeHtml(group.title)}:</strong> ${group.skills.map(escapeHtml).join(', ')}</li>`).join('');
  const serviceList = services.map(service => `<li><strong>${escapeHtml(service.title)}:</strong> ${escapeHtml(service.description)}</li>`).join('');
  return `<div id="seo-fallback">
    <header id="top"><a href="#top">Fudail Wasif</a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#skills">Expertise</a><a href="#services">Services</a><a href="#contact">Contact</a></nav></header>
    <main><section class="static-intro" aria-labelledby="static-title"><p>${escapeHtml(profile.role)} · ${escapeHtml(profile.location)}</p><h1 id="static-title">Fudail Wasif builds software.</h1><p>${escapeHtml(profile.introduction)}</p><a href="#work">View selected work</a></section>
    <section id="work" aria-labelledby="static-work"><h2 id="static-work">A few things I’ve put into the world.</h2><p>Different problems. Different systems. The same attention to detail.</p>${projects}</section>
    <section id="about" aria-labelledby="static-about"><h2 id="static-about">Curiosity first. Code follows.</h2>${profile.about.map(text => `<p>${escapeHtml(text)}</p>`).join('')}<p><strong>Education:</strong> ${escapeHtml(profile.education)}</p></section>
    <section id="skills" aria-labelledby="static-skills"><h2 id="static-skills">The tools. The thinking.</h2><ul>${skills}</ul></section>
    <section id="services" aria-labelledby="static-services"><h2 id="static-services">From concept. To working product.</h2><ul>${serviceList}</ul></section>
    <section id="contact" aria-labelledby="static-contact"><h2 id="static-contact">Have something worth building?</h2><p>${escapeHtml(profile.availability)}</p><p><a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></p>${profile.socials.map(link => `<p><a href="${escapeHtml(link.url)}">${escapeHtml(link.label)} — Fudail Wasif</a></p>`).join('')}</section></main>
    <footer>© 2026 Fudail Wasif</footer>
  </div>`;
}

function personStructuredData() {
  return { '@type': 'Person', '@id': personId, name: profile.name, jobTitle: 'Frontend-focused Full-Stack Developer', url: `${site}/`, homeLocation: { '@type': 'Place', name: profile.location }, sameAs: profile.socials.map(link => link.url), knowsAbout: ['React', 'JavaScript', 'TypeScript', 'REST APIs', 'Real-time applications', 'PostgreSQL'] };
}

function structuredData(project = null) {
  const graph = project ? [
    personStructuredData(),
    { '@type': 'WebPage', '@id': `${site}/projects/${project.slug}`, name: `${project.title} — Case Study`, url: `${site}/projects/${project.slug}`, description: project.description, about: { '@id': `${site}/#${project.id}` }, author: { '@id': personId } },
    { '@type': 'CreativeWork', '@id': `${site}/#${project.id}`, name: project.title, description: project.description, creator: { '@id': personId }, keywords: project.tags.join(', ') },
  ] : [
    personStructuredData(),
    { '@type': 'WebSite', '@id': `${site}/#website`, name: 'Fudail Wasif — Frontend-focused Full-Stack Developer', url: `${site}/`, description: 'Portfolio of digital products and applications by Fudail Wasif, based in Karachi, Pakistan.', inLanguage: 'en', author: { '@id': personId } },
    ...projectsData.map(item => ({ '@type': item.id === 'gitscout' ? 'SoftwareApplication' : 'CreativeWork', '@id': `${site}/#${item.id}`, name: item.subtitle ? `${item.title} — ${item.subtitle}` : item.title, description: `${item.description} ${item.engineering}`, ...(item.caseStudy ? { url: `${site}/projects/${item.slug}` } : item.live ? { url: item.live } : {}), ...(item.image ? { image: `${site}/projects/${item.image.path}-1440.webp` } : {}), creator: { '@id': personId }, ...(item.id === 'gitscout' ? { codeRepository: item.source, operatingSystem: 'Web browser', programmingLanguage: 'JavaScript' } : {}) })),
  ];
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

function crawlablePortfolio() {
  return {
    name: 'crawlable-portfolio-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replaceAll('https://fudail-portfolio-mauve.vercel.app/', `${site}/`)
          .replaceAll('Fudail Wasif — Frontend &amp; React Developer', 'Fudail Wasif — Frontend-focused Full-Stack Developer')
          .replace('<!-- structured-data -->', structuredData())
          .replace('<div id="root"></div>', `<div id="root">${staticFallback()}</div>`);
      },
    },
    async writeBundle(options) {
      const outputDir = resolve(options.dir || 'dist');
      const baseHtml = await readFile(resolve(outputDir, 'index.html'), 'utf8');
      for (const project of projectsData.filter(item => item.caseStudy)) {
        const title = `${project.title} — Case Study | Fudail Wasif`;
        const description = project.description;
        let html = baseHtml
          .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
          .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, `<meta name="description" content="${escapeHtml(description)}" />`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/?\s*>/, `<link rel="canonical" href="${site}/projects/${project.slug}" />`)
          .replace(/<meta property="og:title" content="[^"]*"\s*\/?\s*>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
          .replace(/<meta property="og:description" content="[^"]*"\s*\/?\s*>/, `<meta property="og:description" content="${escapeHtml(description)}" />`)
          .replace(/<meta property="og:url" content="[^"]*"\s*\/?\s*>/, `<meta property="og:url" content="${site}/projects/${project.slug}" />`)
          .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?\s*>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
          .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?\s*>/, `<meta name="twitter:description" content="${escapeHtml(description)}" />`)
          .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, structuredData(project))
          .replace(/<div id="root">[\s\S]*<\/body>/, `<div id="root">${staticCaseStudy(project)}</div>\n  </body>`);
        const filePath = resolve(outputDir, 'projects', `${project.slug}.html`);
        await mkdir(dirname(filePath), { recursive: true });
        await writeFile(filePath, html);
      }
    },
  };
}

function staticCaseStudy(project) {
  const study = project.caseStudy;
  const sections = [
    ['Problem and overview', study.problem],
    ['What it does', `<p>${escapeHtml(project.description)}</p>${list(study.highlights)}`],
    ['Role', project.role],
    ['Technology stack', list(project.tags)],
    ['System architecture', `<p>High-level architecture based on the project description; private implementation details are intentionally omitted.</p>${list(study.architecture.map(layer => `${layer.label}: ${layer.nodes.join(', ')}`))}`],
    ['Engineering decisions', study.implementation],
    ['Security and privacy', study.security],
    ['Testing and results', study.testing],
    ['Current limitations', study.limitations],
    ['Future improvements', study.future],
  ].filter(([, content]) => content);
  return `<div id="seo-fallback"><a href="#static-case-content">Skip to content</a><header><a href="/">F/W. — Fudail Wasif</a><a href="/#work">Selected work</a></header><main id="static-case-content"><article><p>${escapeHtml(project.category)} / ${escapeHtml(project.status)}</p><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(study.overview)}</p>${sections.map(([heading, content], index) => `<section><p class="static-meta">${String(index + 1).padStart(2, '0')} /</p><h2>${escapeHtml(heading)}</h2>${String(content).startsWith('<') ? content : `<p>${escapeHtml(content)}</p>`}</section>`).join('')}</article></main><footer><a href="mailto:${escapeHtml(profile.email)}">Contact Fudail Wasif</a></footer></div>`;
}

export default defineConfig({
  plugins: [crawlablePortfolio(), tailwindcss(), react()],
});
