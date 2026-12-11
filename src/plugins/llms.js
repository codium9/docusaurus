// Génère /llms.txt (sommaire pour IA, format https://llmstxt.org) et /llms-full.txt (tout le wiki en un fichier).
// Ordre = celui de la sidebar ; les catégories listées dans EXCLUDED (contenu obsolète) sont ignorées.
const fs = require('fs');
const path = require('path');

const EXCLUDED = ['Archive'];
const SUMMARY =
  "Wiki technique personnel : aide-mémoires et commandes d'administration système, scripting, conteneurs, sécurité et IaC. " +
  'Chaque page a un en-tête YAML (description, tags, type, last_reviewed).';

// --- Collecte des pages ---

function collectSections(sidebar, docsById) {
  return sidebar
    // Un dossier ne contenant qu'une page homonyme (ex. Terraform/Terraform) devient un simple item "doc".
    .map((item) => ({ ...item, label: item.label ?? docsById[item.id].title }))
    .filter((item) => !EXCLUDED.includes(item.label))
    .map((item) => ({ label: item.label, docs: flattenDocs([item], docsById) }));
}

// YAML transforme 2026-12-11 en Date : on le remet au format AAAA-MM-JJ.
function formatDate(value) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
}

// Une catégorie peut aussi pointer vers une page (cas d'un dossier dont la page porte le même nom, ex. Terraform/Terraform).
function flattenDocs(items, docsById) {
  return items.flatMap((item) => {
    if (item.type !== 'category') return [docsById[item.id]];
    const index = item.link?.type === 'doc' ? [docsById[item.link.id]] : [];
    return [...index, ...flattenDocs(item.items, docsById)];
  });
}

function readBody(siteDir, doc) {
  const raw = fs.readFileSync(path.join(siteDir, doc.source.replace('@site/', '')), 'utf8');
  return raw.replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '').trim();
}

// --- Rendu ---

function renderIndex(title, url, sections) {
  const lines = [`# ${title}`, '', `> ${SUMMARY}`, '', `Version complète : ${url}/llms-full.txt`];
  for (const { label, docs } of sections) {
    lines.push('', `## ${label}`, '');
    for (const doc of docs) lines.push(`- [${doc.title}](${url}${doc.permalink})${doc.description ? `: ${doc.description}` : ''}`);
  }
  return lines.join('\n') + '\n';
}

function renderFull(title, url, sections, siteDir) {
  const parts = [`# ${title}`, `> ${SUMMARY}`];
  for (const { label, docs } of sections) {
    for (const doc of docs) {
      const meta = [`Source: ${url}${doc.permalink}`, `Catégorie: ${label}`, `Tags: ${doc.tags.map((t) => t.label).join(', ')}`];
      if (doc.frontMatter.last_reviewed) meta.push(`Relu le: ${formatDate(doc.frontMatter.last_reviewed)}`);
      parts.push(`---\n\n# ${doc.title}\n\n${meta.join('\n')}\n\n${readBody(siteDir, doc)}`);
    }
  }
  return parts.join('\n\n') + '\n';
}

// --- Plugin ---

module.exports = function llmsPlugin(context) {
  return {
    name: 'wiki-llms-txt',
    async postBuild({ plugins, outDir }) {
      const version = plugins.find((p) => p.name === 'docusaurus-plugin-content-docs').content.loadedVersions[0];
      const docsById = Object.fromEntries(version.docs.map((doc) => [doc.id, doc]));
      const sections = collectSections(version.sidebars.tutorialSidebar, docsById);
      const title = 'Wiki technique';
      const url = context.siteConfig.url;
      fs.writeFileSync(path.join(outDir, 'llms.txt'), renderIndex(title, url, sections));
      fs.writeFileSync(path.join(outDir, 'llms-full.txt'), renderFull(title, url, sections, context.siteDir));
    },
  };
};
