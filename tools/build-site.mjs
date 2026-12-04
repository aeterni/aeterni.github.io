import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { copy, paths, sitePages, supportPath } from './site-content.mjs'
import { demoPath, discoveryDemo } from './site-demo.mjs'

const host = 'https://aeterni.github.io'
const file = path => fileURLToPath(new URL('../' + path.replace(/^\//, ''), import.meta.url))
const legacy = (await readFile(file('/tools/site-legacy.js'), 'utf8')).trimEnd()
const id = key => host + '/#' + key
const ref = key => ({ '@id': id(key) })
const name = 'Æterni Anima'
const image = host + '/assets/imgs/og-aeterni.jpg'
const email = 'aeterni.anima@gmail.com'
const html = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const json = value => JSON.stringify(value, null, 2).replaceAll('<', '\\u003c')
const demo = discoveryDemo(host)
const pages = sitePages(demo)
const languages = Object.keys(copy)

const organization = {
  '@type': 'Organization', '@id': id('organization'), name, alternateName: 'Aeterni Anima',
  url: host + '/', email,
  description: 'An independent research and development group working in sensory stimulation, open knowledge, technology and the arts.',
  logo: host + '/assets/apple-touch-icon.png',
  image,
  sameAs: ['https://github.com/aeterni', 'https://w3id.org/sstim/organization/aeterni-anima'],
  member: [ref('renato-fabbri'), ref('riccardo-berti')],
  knowsAbout: ['Sensory stimulation', 'Ontology engineering', 'Semantic interoperability', 'Sound synthesis']
}

const website = {
  '@type': 'WebSite', '@id': id('website'), name, alternateName: 'Aeterni Anima',
  url: host + '/', inLanguage: languages.map(lang => copy[lang].lang), publisher: ref('organization')
}

const people = [
  {
    '@type': 'Person', '@id': id('renato-fabbri'), name: 'Renato Fabbri',
    url: 'https://ttm.github.io/', affiliation: ref('organization'),
    sameAs: ['https://orcid.org/0000-0002-9699-629X', 'https://lattes.cnpq.br/1840472218825589', 'https://github.com/ttm']
  },
  {
    '@type': 'Person', '@id': id('riccardo-berti'), name: 'Riccardo Berti',
    affiliation: ref('organization'), jobTitle: 'Lead developer',
    subjectOf: { '@type': 'WebPage', url: 'https://biosyncare.com/about-us' }
  }
]

const community = {
  '@type': 'Organization', '@id': 'https://www.w3.org/groups/cg/sstim/',
  name: 'W3C Sensory Stimulation Vocabulary Community Group',
  url: 'https://www.w3.org/groups/cg/sstim/'
}

const sstim = {
  '@type': 'CreativeWork', '@id': 'https://doi.org/10.5281/zenodo.21286974',
  name: 'SSTIM', alternateName: 'Sensory Stimulation Vocabulary',
  url: 'https://w3c-cg.github.io/sstim/', identifier: '10.5281/zenodo.21286974',
  publisher: { '@id': community['@id'] }, contributor: ref('organization'),
  subjectOf: { '@type': 'Report', name: 'SSTIM: Sensory Stimulation Vocabulary and Ontology', url: 'https://w3c-cg.github.io/sstim/reports/vocabulary/' }
}

const software = [
  {
    '@type': 'SoftwareApplication', '@id': id('biosyncare'), name: 'BioSynCare',
    alternateName: 'Audiovisual Medicine', url: 'https://biosyncare.com/',
    operatingSystem: 'Web, iOS, Android', publisher: ref('organization')
  },
  {
    '@type': 'SoftwareApplication', '@id': id('workbench'), name: 'SSTIM Workbench',
    url: 'https://w3c-cg.github.io/sstim/about/',
    isBasedOn: { '@id': sstim['@id'] },
    hasPart: { '@type': 'SoftwareApplication', name: 'Patch Studio', url: 'https://w3c-cg.github.io/sstim/creator/' }
  },
  {
    '@type': 'SoftwareSourceCode', '@id': id('music'), name: 'music',
    url: 'https://ttm.github.io/music/', codeRepository: 'https://github.com/ttm/music',
    programmingLanguage: 'Python', identifier: '10.5281/zenodo.22151793', author: ref('renato-fabbri')
  }
]

function service (lang) {
  return {
    '@type': 'Service', '@id': id('consulting'), name: pages.services[lang].heading,
    url: host + paths.services[lang], provider: ref('organization'),
    serviceType: 'Scientific and technical consulting for sensory technology',
    audience: { '@type': 'BusinessAudience', audienceType: 'Sensory technology manufacturers and service providers' }
  }
}

function graph (...nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes }
}

function structuredPage (key, lang, page, title) {
  const url = host + paths[key][lang]
  const node = {
    '@type': page.type, '@id': url + '#webpage', url, name: title,
    description: page.description, inLanguage: copy[lang].lang,
    isPartOf: ref('website'), publisher: ref('organization')
  }
  const dataset = {
    '@type': 'Dataset', '@id': demo.dataset['@id'], name: demo.dataset['schema:name'],
    url: url + '#demo', publisher: ref('organization'),
    distribution: { '@type': 'DataDownload', contentUrl: demo.dataset['@id'], encodingFormat: 'application/ld+json' }
  }
  const topics = {
    home: [organization],
    about: [organization, ...people],
    research: [sstim, community, software[2]],
    technology: software,
    services: [service(lang), dataset],
    arts: [],
    manifesto: []
  }[key]
  if (topics.length) node.about = topics.map(topic => ({ '@id': topic['@id'] }))
  return graph(node, website, organization, ...topics.filter(topic => topic !== organization))
}

function switchLanguage (key, lang) {
  const other = lang === 'en' ? 'pt' : 'en'
  return `<a class="site-lang" href="${paths[key][other]}" lang="${copy[other].lang}" hreflang="${copy[other].lang}">${copy[lang].other}</a>`
}

function navigation (key, lang) {
  const words = copy[lang]
  const current = item => key === item ? ' aria-current="page"' : ''
  return `<nav class="site-nav site-chrome" aria-label="${words.navLabel}">
      <a class="site-brand" href="${paths.home[lang]}"${current('home')}>${name}</a>
      <ul>${Object.entries(words.menu).map(([item, label]) => `<li><a href="${paths[item][lang]}"${current(item)}>${html(label)}</a></li>`).join('')}</ul>
      ${switchLanguage(key, lang)}
    </nav>`
}

function render (key, lang, page) {
  const words = copy[lang]
  const other = lang === 'en' ? 'pt' : 'en'
  const isHome = key === 'home'
  const legacyEntry = isHome && lang === 'en'
  const title = html(page.title + ' · ' + name)
  const desc = html(page.description)
  const url = host + paths[key][lang]
  const imageAlt = lang === 'pt' ? 'Identidade visual da Æterni Anima' : 'Æterni Anima visual identity'
  const body = isHome ? page.body : `<header class="apage-head">
        <p class="amark" aria-hidden="true">Æ</p>
        <h1>${page.heading}</h1>
        <p class="apage-lead">${page.lead}</p>
      </header>
      ${page.body}`
  const organizationData = key === 'about'
    ? `<li><a href="/about/organization.jsonld">${lang === 'pt' ? 'Dados do grupo (JSON-LD)' : 'Organization data (JSON-LD)'}</a></li>`
    : ''
  return `<!doctype html>
<!-- Generated by npm run build:site. Content lives in tools/site-content.mjs. -->
<html lang="${words.lang}" class="ae-curated lang-${lang}${isHome ? ' ae-static-home ae-home' : ''}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${host + paths[key].en}" />
    <link rel="alternate" hreflang="pt-BR" href="${host + paths[key].pt}" />
    <link rel="alternate" hreflang="x-default" href="${host + paths[key].en}" />
    <meta name="theme-color" content="#f7f4ee" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#121117" media="(prefers-color-scheme: dark)" />
    <link id="favicon" rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${name}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="${words.locale}" />
    <meta property="og:locale:alternate" content="${copy[other].locale}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${imageAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preload" href="/assets/fonts/cormorant-garamond-latin.woff2" as="font" type="font/woff2" crossorigin />
    ${isHome ? '<link rel="preload" href="/assets/fonts/cormorant-garamond-italic-latin.woff2" as="font" type="font/woff2" crossorigin />' : ''}
    <link rel="stylesheet" href="/assets/site/site.css" />
    <script type="application/ld+json">
${json(structuredPage(key, lang, page, page.title + ' · ' + name))}
    </script>
    ${legacyEntry ? `<script>
${legacy}
    </script>` : ''}
  </head>
  <body>
    <a class="site-skip site-chrome" href="#content">${words.skip}</a>
    ${navigation(key, lang)}
    ${legacyEntry ? '<div id="loading" role="status"><div class="aeglyph">Æ</div><div class="aename">Æterni Anima</div><div class="aering"></div></div>' : ''}
    <main id="content" class="acard ${isHome ? 'acard--home ae-landing' : 'apage site-body'}">
      ${body}
    </main>
    <footer class="site-footer site-chrome">
      <ul>
        <li><a href="mailto:${email}">${words.contact}</a></li>
        <li><a href="${supportPath(lang)}">${words.support}</a></li>
        <li><a href="https://github.com/aeterni">GitHub</a></li>
        ${organizationData}
      </ul>
    </footer>
    ${isHome ? '<script type="module" src="/scripts/light.bundle.js"></script>' : ''}
    ${legacyEntry ? '<input id="file-input" type="file" name="name" style="display: none;" />' : ''}
  </body>
</html>
`
}

async function save (path, content) {
  const target = file(path)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, content)
}

const entries = []
for (const [key, variants] of Object.entries(pages)) {
  const alternates = [`<xhtml:link rel="alternate" hreflang="en" href="${host + paths[key].en}"/>`,
    `<xhtml:link rel="alternate" hreflang="pt-BR" href="${host + paths[key].pt}"/>`,
    `<xhtml:link rel="alternate" hreflang="x-default" href="${host + paths[key].en}"/>`]
  for (const [lang, page] of Object.entries(variants)) {
    const path = paths[key][lang]
    await save(path + 'index.html', render(key, lang, page).replace(/[ \t]+$/gm, ''))
    entries.push(`  <url>
    <loc>${host + path}</loc>
    ${alternates.join('\n    ')}
  </url>`)
  }
}

await save('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`)
await save('/about/organization.jsonld', json(graph(organization, website, ...people, sstim, community, ...software, service('en'))) + '\n')
await save(demoPath + 'capabilities.jsonld', json(demo.dataset) + '\n')
await save(demoPath + 'capabilities.rq', demo.query)
