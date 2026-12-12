import { demoPath, sparqlUrl, vocabularyRelease } from './site-demo.mjs'

const sstim = 'https://w3c-cg.github.io/sstim/'
const community = 'https://www.w3.org/groups/cg/sstim/'
const report = sstim + 'reports/vocabulary/'
const bsc = 'https://biosyncare.com/'
// Visible links to BioSynCare carry UTM tags, so BioSynCare's GA4 can attribute
// the visits and purchases that start here (it reads them from the landing
// address, and BioSynCare keeps the query string through its locale redirects).
// utm_content names the page the link is on. The JSON-LD and the services demo
// keep plain URLs: they identify and cite BioSynCare, they are not navigation.
const utm = page => `utm_source=aeterni&utm_medium=referral&utm_content=${page}`
const bscLink = (path, page) => {
  const [base, hash] = path.split('#')
  return bsc + base + '?' + utm(page).replaceAll('&', '&amp;') + (hash ? '#' + hash : '')
}
// Google Play hands the referrer to Firebase Analytics on first open. The App
// Store link stays plain: its campaign links need App Store Connect's provider token.
const playLink = page => 'https://play.google.com/store/apps/details?id=com.biosyncare.app&amp;referrer=' + encodeURIComponent(utm(page))
const music = 'https://ttm.github.io/music/'
const sponsor = 'https://github.com/sponsors/ttm'
const orcid = 'https://orcid.org/0000-0002-9699-629X'
const lattes = 'https://lattes.cnpq.br/1840472218825589'
const logo = '<div class="abreath" aria-hidden="true"><span class="aring"></span><span class="aring"></span><span class="aring"></span><p class="amark">Æ</p></div>'

const paragraph = text => `<p>${text}</p>`
const link = (url, label, attrs = '') => `<a href="${url}"${attrs}>${label}</a>`
const button = (url, label, primary = false, extra = '') =>
  `<a class="abtn${primary ? ' abtn--primary' : ''}${extra}" href="${url}">${label}</a>`
const cta = (...buttons) => `<div class="acta">${buttons.join('\n')}</div>`
const section = (heading, body, id = '', extra = '') =>
  `<section${id ? ` id="${id}"` : ''}${extra}><h2>${heading}</h2>\n${body}\n</section>`
const list = (...items) => `<ul class="site-link-list">${items.map(item => `<li>${item}</li>`).join('\n')}</ul>`

export const legacyManifesto = {
  en: 'https://docs.google.com/document/d/e/2PACX-1vSCJqlSpPE8OyAo-I2xdEl1DhlPwf9aHd7aRsWPHxC4WNX18YgL5oUA35G4wP8Hk6VLlfBV8a5lt16O/pub',
  pt: 'https://docs.google.com/document/d/e/2PACX-1vThmHtC_yOpTkvSU6VwNFgCxzYXlHQ8wSmjybWaO6f1IoRUaxqDORew3wuksNiYPAt7S7AKi5vyCkGU/pub',
  it: 'https://docs.google.com/document/d/e/2PACX-1vTEYxSd69ObcqKcwcs1RgTzOna7hPZfMLOkob4D-A522TADpWKZd6BK_E6hD7YpHiVx5hJIElI3n3MI/pub'
}

export const paths = {
  home: { en: '/', pt: '/pt/' },
  research: { en: '/research/', pt: '/pt/pesquisa/' },
  technology: { en: '/technology/', pt: '/pt/tecnologia/' },
  services: { en: '/services/', pt: '/pt/servicos/' },
  about: { en: '/about/', pt: '/pt/sobre/' },
  arts: { en: '/arts/', pt: '/pt/arte/' },
  manifesto: { en: '/manifesto/', pt: '/pt/manifesto/' }
}

export const copy = {
  en: {
    lang: 'en', locale: 'en_US', other: 'Português', skip: 'Skip to content',
    navLabel: 'Main navigation', support: 'Support', contact: 'Contact',
    emailSubject: 'Sensory technology consulting',
    menu: { research: 'Research', technology: 'Technology', services: 'Services', about: 'About', arts: 'Art & culture' }
  },
  pt: {
    lang: 'pt-BR', locale: 'pt_BR', other: 'English', skip: 'Ir para o conteúdo',
    navLabel: 'Navegação principal', support: 'Apoie', contact: 'Contato',
    emailSubject: 'Consultoria em tecnologia sensorial',
    menu: { research: 'Pesquisa', technology: 'Tecnologia', services: 'Serviços', about: 'Sobre', arts: 'Arte e cultura' }
  }
}

export const supportPath = lang => lang === 'pt' ? '/?angel&amp;lang=pt' : '/?angel'
const email = 'aeterni.anima@gmail.com'
const consulting = lang => 'mailto:' + email + '?subject=' + encodeURIComponent(copy[lang].emailSubject)
const mail = 'mailto:' + email

const project = (icon, url, title, text, wide = false) => `<li class="aproj aproj--link${wide ? ' aproj--wide aproj--feature' : ''}">
  ${wide ? '<svg class="awaves" aria-hidden="true" focusable="false"><use href="/assets/site/icons.svg#i-waves"/></svg>' : ''}
  <span class="aico"><svg class="aicon" aria-hidden="true" focusable="false"><use href="/assets/site/icons.svg#i-${icon}"/></svg></span>
  <h3>${link(url, title)}</h3>
  <p>${text}</p>
</li>`

function home (lang) {
  const pt = lang === 'pt'
  const tag = pt ? 'Estimulação sensorial com ciência, engenharia e arte.' : 'Advancing sensory stimulation through science, engineering and art.'
  const lead = pt
    ? 'Somos um grupo independente de pesquisa e desenvolvimento. Criamos tecnologias sensoriais e construímos infraestrutura aberta para descrever, compartilhar e investigar seus usos.'
    : 'We are an independent research and development group. We build sensory technologies and open infrastructure to describe, share and investigate how they are used.'
  const maintainers = link(paths.about[lang], pt ? 'Renato Fabbri e Riccardo Berti' : 'Renato Fabbri and Riccardo Berti')
  const preview = bscLink((pt ? 'pt/' : '') + '#landing-how-it-works', 'home')
  const projects = [
    project('sstim', paths.research[lang], pt ? 'Pesquisa e conhecimento aberto' : 'Research and open knowledge', pt
      ? 'Contribuímos para o SSTIM, vocabulário de estimulação sensorial, e publicamos código, modelos e resultados de pesquisa com referências que podem ser citadas.'
      : 'We contribute to SSTIM, the Sensory Stimulation Vocabulary, and publish code, models and citable research outputs.'),
    project('workbench', paths.technology[lang], pt ? 'Tecnologia e aplicações' : 'Technology and applications', pt
      ? 'Explore o BioSynCare, a criação audiovisual no Patch Studio e a síntese sonora com a biblioteca Python music.'
      : 'Explore BioSynCare, audiovisual authoring in Patch Studio and sound synthesis with the music Python library.'),
    project('biosyncare', paths.services[lang], pt ? 'Consultoria em tecnologia sensorial' : 'Sensory technology consulting', pt
      ? 'Ajudamos fabricantes e prestadores de serviços a documentar capacidades, estruturar catálogos e tornar seus produtos mais fáceis de encontrar e comparar.'
      : 'We help manufacturers and service providers document capabilities, structure catalogs and make their products easier to find and compare.', true)
  ].join('\n')
  return {
    title: pt ? 'Estimulação sensorial, pesquisa e tecnologia' : 'Sensory Stimulation Research and Technology',
    description: lead,
    type: 'WebPage',
    body: `<header class="ahero" id="${pt ? 'ae-home-pt' : 'ae-home'}">
  ${logo}
  <h1>Æterni Anima</h1>
  <p class="atag">${tag}</p>
  <p class="alead">${lead} ${pt ? `O grupo é mantido por ${maintainers}.` : `${maintainers} maintain the group.`}</p>
  ${cta(
    button(preview, pt ? 'Ouça uma prévia grátis do BioSynCare' : 'Try a free BioSynCare preview', true),
    button(paths.services[lang], pt ? 'Converse sobre um projeto-piloto pago de tecnologia sensorial' : 'Discuss a paid sensory technology pilot')
  )}
  <p class="acue">${pt ? 'Ouça uma prévia no navegador, sem precisar de conta.' : 'Play a short preview in your browser. No account needed.'}</p>
  <label class="site-breath-control"><input class="site-breath" type="checkbox" /> ${pt ? 'Pausar animação' : 'Pause animation'}</label>
</header>
<section class="asec" id="${pt ? 'projetos' : 'projects'}">
  <h2 class="asec-title">${pt ? 'O que fazemos' : 'Our work'}</h2>
  <ul class="agrid">${projects}</ul>
  <p>${pt
    ? `A Æterni Anima presta consultoria de forma independente. O ${link(community, 'Grupo Comunitário do SSTIM no W3C')} governa o vocabulário por meio de um processo público.`
    : `Æterni Anima provides consulting independently. The ${link(community, 'W3C SSTIM Community Group')} governs the vocabulary through a public process.`}</p>
</section>
<section class="asec">
  <h2 class="asec-title">${pt ? 'Arte, cultura e cooperação' : 'Art, culture and cooperation'}</h2>
  <p>${pt
    ? 'Nossa missão é estender e enriquecer a vida por meio do rigor científico, da abertura, da acessibilidade e da cooperação. A composição, a experimentação e nossos projetos ligados ao Santo Daime fazem parte desse trabalho.'
    : 'Our mission is to extend and enrich life through scientific rigor, openness, accessibility and cooperation. Composition, artistic experimentation and our work with the Santo Daime community are part of that mission.'}</p>
  ${link(paths.arts[lang], pt ? 'Explore os projetos de arte e cultura' : 'Explore art and culture projects')}
</section>
<section class="ainvite" id="${pt ? 'participe' : 'take-part'}">
  <h2>${pt ? 'Participe' : 'Take part'}</h2>
  <p>${pt ? 'Contribua com a pesquisa aberta, colabore em um projeto ou apoie o grupo.' : 'Contribute to open research, collaborate on a project or support the group.'}</p>
  ${cta(
    button(mail, pt ? 'Envolva-se' : 'Get involved', true, ' ae-involve'),
    button(supportPath(lang), copy[lang].support),
    button(mail, pt ? 'Escreva para nós' : 'Write to us')
  )}
</section>`
  }
}

const research = {
  en: {
    title: 'Sensory Stimulation Research and Open Knowledge',
    heading: 'Research and open knowledge',
    description: 'Explore Æterni Anima’s contributions to the SSTIM vocabulary, ontology engineering, semantic interoperability and computational sound research.',
    type: 'CollectionPage',
    lead: 'A sensory stimulus should be describable precisely enough to compare with another, reproduce where possible, and trace to the evidence behind it.',
    body: section('SSTIM and semantic interoperability',
      paragraph(`We contribute to SSTIM, the open Sensory Stimulation Vocabulary, developed through the ${link(community, 'W3C Sensory Stimulation Vocabulary Community Group')}. Its RDF ontology, controlled terms, JSON-LD contexts and SHACL validation profiles give software and researchers a shared way to describe modalities, stimulus parameters, protocols and evidence.`) +
      paragraph('A protocol can distinguish the stimulus specified by its authors, the exposure delivered by an implementation and the observations recorded afterward. This distinction helps teams compare what a study reports and what a system actually delivers.') +
      list(
        link(report, 'Community Group draft report and technical scope'),
        link(sstim + 'ontology/docs/', 'Ontology and vocabulary documentation'),
        link('https://github.com/w3c-cg/sstim', 'Source, versioned releases and contribution process'),
        link('https://doi.org/10.5281/zenodo.21286974', 'SSTIM Workbench and ontology · DOI 10.5281/zenodo.21286974')
      )) +
      section('Computational sound and selected publications', list(
        `${link('https://arxiv.org/abs/1412.6853', 'Musical elements in the discrete-time representation of sound')}. Renato Fabbri and coauthors relate musical structures to digital audio samples and provide a software toolbox for synthesis.`,
        `${link('https://doi.org/10.5281/zenodo.22151793', 'music · DOI 10.5281/zenodo.22151793')}. An open Python library for creating and analyzing computational sound structures.`,
        `${link(orcid, 'Renato Fabbri on ORCID')} and the ${link(lattes, 'Lattes curriculum')} list further research and publications.`
      )) +
      section('Contribute', paragraph(`The Community Group coordinates SSTIM in public. Review a term, share a use case or suggest a correction through ${link(sstim + 'contribute/', 'SSTIM’s contribution process')}. You can also see ${link(paths.services.en + '#demo', 'a practical use of its vocabulary for product discovery')}.`))
  },
  pt: {
    title: 'Pesquisa e conhecimento aberto em estimulação sensorial',
    heading: 'Pesquisa e conhecimento aberto',
    description: 'Conheça as contribuições da Æterni Anima ao SSTIM, à engenharia de ontologias, à interoperabilidade semântica e à pesquisa em áudio computacional.',
    type: 'CollectionPage',
    lead: 'Um estímulo sensorial deve ser descrito com precisão suficiente para permitir comparações, reprodução quando possível e consulta às evidências disponíveis.',
    body: section('SSTIM e interoperabilidade semântica',
      paragraph(`Contribuímos para o SSTIM, o Vocabulário Aberto de Estimulação Sensorial, desenvolvido no ${link(community, 'Grupo Comunitário do W3C sobre Vocabulário de Estimulação Sensorial')}. A ontologia em RDF, os termos controlados, os contextos JSON-LD e os perfis de validação SHACL oferecem a pesquisadores e sistemas uma linguagem comum para descrever modalidades, parâmetros de estímulos, protocolos e evidências.`) +
      paragraph('Um protocolo pode distinguir o estímulo especificado pelos autores, a exposição produzida por uma implementação e as observações registradas em seguida. Assim, equipes conseguem comparar o que um estudo relata e o que um sistema efetivamente produz.') +
      list(
        link(report, 'Relatório preliminar do Grupo Comunitário e escopo técnico'),
        link(sstim + 'ontology/docs/', 'Documentação da ontologia e do vocabulário'),
        link('https://github.com/w3c-cg/sstim', 'Código-fonte, versões e processo de contribuição'),
        link('https://doi.org/10.5281/zenodo.21286974', 'SSTIM Workbench e ontologia · DOI 10.5281/zenodo.21286974')
      )) +
      section('Áudio computacional e publicações selecionadas', list(
        `${link('https://arxiv.org/abs/1412.6853', 'Musical elements in the discrete-time representation of sound')}. Renato Fabbri e coautores relacionam estruturas musicais a amostras de áudio digital e disponibilizam ferramentas de síntese.`,
        `${link('https://doi.org/10.5281/zenodo.22151793', 'music · DOI 10.5281/zenodo.22151793')}. Biblioteca Python aberta para criar e analisar estruturas sonoras computacionais.`,
        `Consulte outras pesquisas e publicações no ${link(orcid, 'ORCID de Renato Fabbri')} e no ${link(lattes, 'Currículo Lattes')}.`
      )) +
      section('Como contribuir', paragraph(`O Grupo Comunitário coordena o SSTIM publicamente. Revise um termo, compartilhe um caso de uso ou sugira uma correção pelo ${link(sstim + 'contribute/', 'processo de contribuição do SSTIM')}. Veja também ${link(paths.services.pt + '#demo', 'um exemplo de uso do vocabulário para descoberta de produtos')}.`))
  }
}

const technology = {
  en: {
    title: 'Sensory Technology and Open Software',
    heading: 'Technology and applications',
    description: 'Explore BioSynCare, SSTIM Workbench, Patch Studio and the music Python library for sensory stimulation and sound synthesis.',
    type: 'CollectionPage',
    lead: 'Our work spans everyday sensory experiences, open reference software and programmable sound synthesis.',
    body: section('BioSynCare',
      paragraph('BioSynCare is an Æterni Anima application for guided breathing and composed sensory sessions for focus, relaxation, meditation and sleep preparation. Originally called Audiovisual Medicine, it is available on the web, iOS and Android.') +
      paragraph(`The project documents the techniques used in its sessions and the evidence and limitations behind them. ${link(bscLink('about-us', 'technology'), 'Read about its approach and team')}.`) +
      cta(button(bscLink('', 'technology'), 'Open BioSynCare', true), button('https://apps.apple.com/app/id6754856451', 'App Store'), button(playLink('technology'), 'Google Play')), 'biosyncare') +
      section('SSTIM Workbench and Patch Studio',
        paragraph(`The Community Group’s ${link(sstim + 'about/', 'open reference environment')} includes a graph navigator, a SPARQL workbench and Patch Studio, an in-browser editor for building and inspecting audiovisual patches. The Workbench lets people explore SSTIM and test how the vocabulary describes working examples.`) +
        cta(button(sstim, 'Explore SSTIM Workbench'), button(sstim + 'creator/', 'Open Patch Studio'), button('https://github.com/w3c-cg/sstim', 'Source code')), 'workbench') +
      section('music',
        paragraph('An open-source Python library led by Renato Fabbri for synthesis, audio signal processing and musical structures. Its sensory-stimulation functions can render sound and work with SSTIM descriptions. To support its development, you can sponsor Renato Fabbri on GitHub.') +
        cta(button(music, 'Documentation'), button('https://github.com/ttm/music', 'Source code'), button('https://pypi.org/project/music/', 'PyPI'), button(sponsor, 'Sponsor on GitHub')), 'music')
  },
  pt: {
    title: 'Tecnologia sensorial e software aberto',
    heading: 'Tecnologia e aplicações',
    description: 'Explore o BioSynCare, o SSTIM Workbench, o Patch Studio e a biblioteca Python music para estimulação sensorial e síntese sonora.',
    type: 'CollectionPage',
    lead: 'Desenvolvemos experiências sensoriais para o dia a dia, software aberto de referência e ferramentas de síntese sonora programável.',
    body: section('BioSynCare',
      paragraph('O BioSynCare é um aplicativo da Æterni Anima com sessões sensoriais e de respiração guiada para foco, relaxamento, meditação e preparação para o sono. Antes chamado Audiovisual Medicine, está disponível na web, no iOS e no Android.') +
      paragraph(`O projeto documenta as técnicas usadas nas sessões, as evidências disponíveis e suas limitações. ${link(bscLink('pt/about-us', 'technology'), 'Conheça a abordagem e a equipe')}.`) +
      cta(button(bscLink('pt/', 'technology'), 'Abra o BioSynCare', true), button('https://apps.apple.com/app/id6754856451', 'App Store'), button(playLink('technology'), 'Google Play')), 'biosyncare') +
      section('SSTIM Workbench e Patch Studio',
        paragraph(`O ${link(sstim + 'about/', 'ambiente aberto de referência')} do Grupo Comunitário reúne um navegador de grafos, uma ferramenta de consultas SPARQL e o Patch Studio, editor de patches audiovisuais que funciona no navegador. O Workbench permite explorar o SSTIM e testar como o vocabulário descreve exemplos funcionais.`) +
        cta(button(sstim, 'Explore o SSTIM Workbench'), button(sstim + 'creator/', 'Abra o Patch Studio'), button('https://github.com/w3c-cg/sstim', 'Código-fonte')), 'workbench') +
      section('music',
        paragraph('Biblioteca Python de código aberto conduzida por Renato Fabbri para síntese, processamento de sinais de áudio e estruturas musicais. Suas funções de estimulação sensorial geram sons e trabalham com descrições SSTIM. Para apoiar o desenvolvimento, você pode patrocinar Renato Fabbri no GitHub.') +
        cta(button(music, 'Documentação'), button('https://github.com/ttm/music', 'Código-fonte'), button('https://pypi.org/project/music/', 'PyPI'), button(sponsor, 'Patrocine no GitHub')), 'music')
  }
}

const about = {
  en: {
    title: 'About the Group and Its People',
    heading: 'About Æterni Anima',
    description: 'Meet the independent research and development group behind BioSynCare, its team and its work in sensory stimulation, open knowledge and the arts.',
    type: 'AboutPage',
    lead: 'Æterni Anima, also written Aeterni Anima, is an independent research and development group established in December 2020 and led by Renato Fabbri.',
    body: section('Mission',
      paragraph('We seek to extend and enrich life through scientific inquiry, technology and artistic practice. We pursue accessible tools and open, citable knowledge for work on health, performance, well-being and longevity, with claims tied to the evidence available.') +
      paragraph(`Our activities include developing ${link(bscLink('', 'about'), 'BioSynCare')}, contributing to ${link(sstim, 'SSTIM')}, creating ${link(paths.arts.en, 'artistic and cultural resources')}, and providing ${link(paths.services.en, 'technical consulting')}. We value openness and cooperation across those activities.`)) +
      section('People', `<div class="site-grid">
  <article id="renato-fabbri"><h3>Renato Fabbri, PhD</h3>
    <p>Physicist, software architect and composer. Renato leads the group’s research and systems architecture. He holds an MSc in Applied Physics and a PhD in Computational Physics. He co-chairs the W3C Sensory Stimulation Vocabulary Community Group.</p>
    <p>${link(orcid, 'ORCID')} · ${link(lattes, 'Lattes curriculum')} · ${link('https://ttm.github.io/', 'Personal site')} · ${link('https://github.com/ttm', 'GitHub')}</p>
  </article>
  <article id="riccardo-berti"><h3>Riccardo Berti</h3>
    <p>Lead developer and musician. Riccardo leads much of BioSynCare’s application development, product iteration, releases and day-to-day user support.</p>
    <p>${link(bscLink('about-us', 'about'), 'BioSynCare team profile')}</p>
  </article>
</div>`) +
      section('Earlier communities', paragraph(`The group’s history includes ${link('https://www.facebook.com/groups/arcturianart', 'Arcturian Art')}, ${link('https://www.facebook.com/groups/mentaliz', 'Mentaliz')} and an earlier WhatsApp community. Those groups are now inactive.`))
  },
  pt: {
    title: 'Sobre o grupo e a equipe',
    heading: 'Sobre a Æterni Anima',
    description: 'Conheça o grupo independente por trás do BioSynCare, sua equipe e seu trabalho em estimulação sensorial, conhecimento aberto e arte.',
    type: 'AboutPage',
    lead: 'A Æterni Anima, também grafada Aeterni Anima, é um grupo independente de pesquisa e desenvolvimento criado em dezembro de 2020 e liderado por Renato Fabbri.',
    body: section('Missão',
      paragraph('Buscamos estender e enriquecer a vida por meio da investigação científica, da tecnologia e da prática artística. Desenvolvemos ferramentas acessíveis e conhecimento aberto e citável para iniciativas de saúde, desempenho, bem-estar e longevidade, sempre com afirmações fundamentadas nas evidências disponíveis.') +
      paragraph(`Entre nossas atividades estão o desenvolvimento do ${link(bscLink('pt/', 'about'), 'BioSynCare')}, contribuições ao ${link(sstim, 'SSTIM')}, a criação de ${link(paths.arts.pt, 'recursos artísticos e culturais')} e a prestação de ${link(paths.services.pt, 'consultoria técnica')}. A abertura e a cooperação orientam essas atividades.`)) +
      section('Equipe', `<div class="site-grid">
  <article id="renato-fabbri"><h3>Renato Fabbri, PhD</h3>
    <p>Físico, arquiteto de software e compositor. Renato lidera a pesquisa e a arquitetura dos sistemas do grupo. É mestre em Física Aplicada, doutor em Física Computacional e copreside o Grupo Comunitário do W3C sobre Vocabulário de Estimulação Sensorial.</p>
    <p>${link(orcid, 'ORCID')} · ${link(lattes, 'Currículo Lattes')} · ${link('https://ttm.github.io/', 'Site pessoal')} · ${link('https://github.com/ttm', 'GitHub')}</p>
  </article>
  <article id="riccardo-berti"><h3>Riccardo Berti</h3>
    <p>Desenvolvedor líder e músico. Riccardo conduz grande parte do desenvolvimento e da evolução do BioSynCare, de seus lançamentos e do suporte cotidiano aos usuários.</p>
    <p>${link(bscLink('pt/about-us', 'about'), 'Perfil da equipe BioSynCare')}</p>
  </article>
</div>`) +
      section('Comunidades anteriores', paragraph(`A história do grupo inclui ${link('https://www.facebook.com/groups/arcturianart', 'Arcturian Art')}, ${link('https://www.facebook.com/groups/mentaliz', 'Mentaliz')} e uma comunidade de WhatsApp. Esses grupos estão inativos.`))
  }
}

const arts = {
  en: {
    title: 'Art, Culture and Daimist Initiatives',
    heading: 'Art and culture',
    description: 'Explore Æterni Anima’s work in music, sound, philosophy and the Santo Daime community, including the Daimist Science Manifesto.',
    type: 'CollectionPage',
    lead: 'Composition, scientific inquiry and spiritual practice have all shaped Æterni Anima. These projects explore how those practices can inform each other.',
    body: section('Music, sound and ideas', list(
      `${link(paths.technology.en + '#music', 'music')}. Open tools for composing and creating sound in Python.`,
      `${link('https://ttm.github.io/', 'Renato Fabbri’s writings')}. Essays on sensory stimulation, AI, spirituality, complex networks and computer music.`,
      `${link('/?aa', 'Algorithmic Autoregulation')}. An interactive experiment in tracking rhythms and personal practice. An ${link('/?ufrj', 'UFRJ edition')} is also available.`
    )) +
    section('Daimist science', list(
      `${link(paths.manifesto.en, 'Daimist Science Manifesto')}. An invitation to bring scientific inquiry and spiritual practice into conversation within the Santo Daime community.`,
      `${link('https://da1me.github.io/', 'Da1me')}. Explore the Santo Daime hymnals through vocabulary, textual similarity and networks of authors.`,
      `${link('https://saoirineu.github.io/', 'São Irineu')}. ICEFLU Europe’s portal for membership, churches, gatherings and knowledge about Santo Daime.`
    ))
  },
  pt: {
    title: 'Arte, cultura e iniciativas daimistas',
    heading: 'Arte e cultura',
    description: 'Explore os trabalhos da Æterni Anima em música, som, filosofia e na comunidade do Santo Daime, incluindo o Manifesto da Ciência Daimista.',
    type: 'CollectionPage',
    lead: 'A composição, a investigação científica e a prática espiritual fazem parte da trajetória da Æterni Anima. Estes projetos exploram o que essas práticas têm a dizer umas às outras.',
    body: section('Música, som e ideias', list(
      `${link(paths.technology.pt + '#music', 'music')}. Ferramentas abertas de composição e criação sonora em Python.`,
      `${link('https://ttm.github.io/', 'Textos de Renato Fabbri')}. Ensaios sobre estimulação sensorial, IA, espiritualidade, redes complexas e computação musical.`,
      `${link('/?aa&amp;lang=pt', 'Autorregulação Algorítmica')}. Experimento interativo de acompanhamento de ritmos e práticas pessoais, também disponível em uma ${link('/?ufrj&amp;lang=pt', 'edição para a UFRJ')}.`
    )) +
    section('Ciência daimista', list(
      `${link(paths.manifesto.pt, 'Manifesto da Ciência Daimista')}. Um convite ao diálogo entre investigação científica e prática espiritual na comunidade do Santo Daime.`,
      `${link('https://da1me.github.io/', 'Da1me')}. Explore hinários do Santo Daime por meio de vocabulário, similaridade textual e redes de autoria.`,
      `${link('https://saoirineu.github.io/', 'São Irineu')}. Portal da ICEFLU Europa para membros, igrejas, encontros e conhecimento sobre o Santo Daime.`
    ))
  }
}

function manifesto (lang) {
  const pt = lang === 'pt'
  return {
    title: pt ? 'Manifesto da Ciência Daimista' : 'Daimist Science Manifesto',
    heading: pt ? 'Manifesto da Ciência Daimista' : 'Daimist Science Manifesto',
    description: pt ? 'Leia o Manifesto da Ciência Daimista em português, inglês ou italiano.' : 'Read the Daimist Science Manifesto in English, Brazilian Portuguese or Italian.',
    type: 'WebPage',
    lead: pt
      ? 'O manifesto propõe um diálogo entre o rigor da investigação científica e a profundidade da busca espiritual. É um convite para registrar, discutir e ampliar as contribuições daimistas às ciências.'
      : 'The manifesto proposes a dialogue between the rigor of scientific inquiry and the depth of spiritual practice. It invites readers to document, discuss and build on Daimist contributions across the sciences.',
    body: section(pt ? 'Leia o manifesto' : 'Read the manifesto', list(
      link(legacyManifesto.en, 'English', ' lang="en" hreflang="en"'),
      link(legacyManifesto.pt, 'Português', ' lang="pt-BR" hreflang="pt-BR"'),
      link(legacyManifesto.it, 'Italiano', ' lang="it" hreflang="it"')
    ) + paragraph(link(pt ? '/?daimesm&amp;lang=pt' : '/?daimesm', pt ? 'Abra o leitor e acesse as versões com comentários' : 'Open the reader and access the versions with comments')))
  }
}

function services (lang, demo) {
  const pt = lang === 'pt'
  const title = pt ? 'Consultoria em tecnologia sensorial' : 'Sensory Technology Consulting'
  const lead = pt
    ? 'Ajudamos fabricantes e prestadores de serviços a descrever com precisão o que seus produtos fazem e a tornar essas descrições reutilizáveis por pesquisadores, compradores e sistemas de IA.'
    : 'We help sensory technology manufacturers and service providers describe what their products do and make those descriptions reusable by researchers, buyers and AI systems.'
  const rows = demo.matches.map(tool => `<article id="${tool.key}">
  <h3>${link(tool.url, tool.name)}</h3>
  <p>${tool[lang]}</p>
  <ul>${demo.records.filter(record => record.tool === tool).map(({ term, source }) =>
    `<li id="${tool.key}-${term.id.split('#')[1]}">${link(term.id, term[lang])} · ${link(source, pt ? 'documentação da capacidade' : 'capability documentation')}</li>`).join('')}</ul>
</article>`).join('\n')
  const escapedQuery = demo.query.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const work = pt
    ? list(
      '<strong>Consultoria científica e técnica.</strong> Revise especificações, técnicas sensoriais, parâmetros de estímulos e evidências. Registre o que a documentação sustenta e onde faltam medições.',
      '<strong>Representação de produtos.</strong> Transforme manuais, especificações e páginas de produtos em registros que associam cada capacidade a uma fonte, com identificadores estáveis e unidades explícitas quando aplicável.',
      '<strong>Interoperabilidade e implementação.</strong> Mapeie termos para vocabulários abertos, entregue dados em JSON-LD ou RDF e configure testes de validação compatíveis com seu catálogo. Integre os registros a sites, sistemas de busca e ferramentas de IA.'
    )
    : list(
      '<strong>Scientific and technical consulting.</strong> Review specifications, sensory techniques, stimulus parameters and evidence. Record what the documentation supports and where measurements are still missing.',
      '<strong>Structured product representation.</strong> Turn manuals, specifications and product pages into records that link each capability to its source, with stable identifiers and explicit units where applicable.',
      '<strong>Semantic interoperability and implementation.</strong> Map terms to open vocabularies, deliver JSON-LD or RDF, and define validation checks for your catalog. Integrate the records into websites, search tools and AI workflows.'
    )
  return {
    title, heading: title, description: lead, type: 'WebPage', lead,
    body: cta(button(consulting(lang), pt ? 'Converse sobre seu projeto' : 'Discuss your project', true),
      button('#demo', pt ? 'Veja a demonstração' : 'See the demonstration')) +
      section(pt ? 'Como podemos ajudar' : 'What we can deliver', work +
        paragraph(pt
          ? 'Uma primeira entrega pode cobrir um produto e uma pergunta de um comprador: um registro validado, as fontes consultadas, uma consulta reproduzível e um plano para aplicar o mesmo processo ao restante do catálogo.'
          : 'A pilot can cover one product and one buyer question: a validated record, its source trail, a reproducible query and a plan for applying the same process to the rest of the catalog.')) +
      section(pt ? 'Descoberta de produtos por capacidade' : 'Capability-based product discovery',
        paragraph(pt
          ? '<strong>Quais ferramentas documentam suporte tanto a batidas binaurais quanto a batidas monoaurais?</strong>'
          : '<strong>Which tools document support for both binaural and monaural beats?</strong>') +
        paragraph(pt
          ? 'Neste exemplo, duas ferramentas ligadas à Æterni Anima correspondem à consulta. Cada resultado é sustentado por documentação pública e usa os mesmos identificadores do SSTIM para as técnicas.'
          : 'In this example, two tools connected to Æterni Anima match the query. Each match is backed by public documentation and uses the same SSTIM identifiers for the techniques.') +
        `<div class="site-grid">${rows}</div>` +
        paragraph(pt
          ? `A Æterni Anima publica estes mapeamentos com base na ${link(vocabularyRelease, 'versão 0.21.0 do vocabulário SSTIM')}. As ${link(demoPath + 'capabilities.shacl.ttl', 'regras SHACL')} validam a estrutura dos registros. As fontes permitem verificar o que cada ferramenta documenta.`
          : `Æterni Anima publishes these mappings using ${link(vocabularyRelease, 'SSTIM vocabulary version 0.21.0')}. The ${link(demoPath + 'capabilities.shacl.ttl', 'SHACL shapes')} check the structure of the records. The sources let you verify what each tool documents.`) +
        cta(button(sparqlUrl, pt ? 'Abra o Workbench SPARQL' : 'Open the SPARQL workbench'),
          button(demoPath + 'capabilities.jsonld', pt ? 'Dados JSON-LD' : 'JSON-LD data'),
          button(demoPath + 'capabilities.rq', pt ? 'Consulta SPARQL' : 'SPARQL query')) +
        `<details><summary>${pt ? 'Reproduza a consulta no Workbench' : 'Reproduce the query in Workbench'}</summary>
  <p>${pt
    ? 'Cole a consulta abaixo no editor SPARQL e execute-a. A consulta inclui os mapeamentos da amostra e recupera no Workbench os nomes das técnicas a partir dos identificadores SSTIM. O resultado deve listar BioSynCare e music.'
    : 'Paste the query below into the SPARQL editor and run it. The query includes the sample mappings and looks up the technique names by SSTIM identifier in Workbench. You should see BioSynCare and music.'}</p>
  <pre><code>${escapedQuery.trimEnd()}</code></pre>
</details>`, 'demo', ' class="site-demo"') +
      section(pt ? 'Escopo e independência' : 'Scope and independence',
        paragraph(pt
          ? `A Æterni Anima presta consultoria de forma independente do ${link(community, 'Grupo Comunitário do W3C')}. As contribuições e a inclusão de registros no SSTIM seguem o processo público de governança do projeto. A visibilidade de um produto também depende de como cada buscador ou sistema de IA processa e exibe os dados publicados.`
          : `Æterni Anima provides consulting independently of the ${link(community, 'W3C Community Group')}. Contributions and inclusion in SSTIM follow the project’s public governance process. Visibility also depends on how each search engine or AI system processes and presents the published data.`) +
        paragraph(pt
          ? 'Para começar, envie o link de um produto ou serviço, as fontes técnicas disponíveis e uma pergunta que seus clientes ou pesquisadores costumam fazer.'
          : 'To get started, send a product or service link, the technical sources you have and a question that customers or researchers often ask.') +
        cta(button(consulting(lang), email, true)))
  }
}

export function sitePages (demo) {
  return Object.fromEntries(Object.keys(paths).map(key => {
    const content = { home, research, technology, services, about, arts, manifesto }[key]
    return [key, Object.fromEntries(Object.keys(copy).map(lang => [
      lang,
      typeof content === 'function' ? content(lang, demo) : content[lang]
    ]))]
  }))
}
