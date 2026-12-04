const vocabulary = 'https://w3id.org/sstim/vocab#'
const terms = [
  { id: vocabulary + 'techBinauralBeats', en: 'Binaural beats', pt: 'Batidas binaurais' },
  { id: vocabulary + 'techMonauralBeats', en: 'Monaural beats', pt: 'Batidas monoaurais' }
]
const tools = [
  {
    key: 'biosyncare', name: 'BioSynCare', url: 'https://biosyncare.com/',
    sources: ['https://biosyncare.com/about-us', 'https://biosyncare.com/about-us'],
    en: 'The product documentation describes sessions that use both techniques.',
    pt: 'A documentação do produto descreve sessões que usam as duas técnicas.'
  },
  {
    key: 'music', name: 'music', url: 'https://ttm.github.io/music/',
    sources: [
      'https://ttm.github.io/music/generated/music.binaural_beats.html',
      'https://ttm.github.io/music/generated/music.monaural_beats.html'
    ],
    en: 'The Python API documents a separate synthesis function for each technique.',
    pt: 'A API Python documenta uma função de síntese para cada técnica.'
  }
]
export const demoPath = '/services/demo/'
export const vocabularyRelease = 'https://github.com/w3c-cg/sstim/blob/v0.21.0/static/ontology/0.21.0/sstim-vocab.ttl'
export const sparqlUrl = 'https://w3c-cg.github.io/sstim/sparql/'

export function discoveryDemo (site) {
  const page = site + '/services/'
  const records = tools.flatMap(tool => terms.map((term, index) => ({
    tool,
    term,
    source: tool.sources[index]
  })))
  const identifiers = new Set(records.map(({ tool, term }) => tool.key + ':' + term.id))
  if (identifiers.size !== records.length || records.some(({ source }) => new URL(source).protocol !== 'https:')) {
    throw new Error('Each capability mapping must be unique and cite an HTTPS source.')
  }
  const matches = tools.filter(tool => terms.every(term =>
    records.some(record => record.tool === tool && record.term === term)))
  const dataset = {
    '@context': {
      schema: 'https://schema.org/',
      dct: 'http://purl.org/dc/terms/'
    },
    '@id': site + demoPath + 'capabilities.jsonld',
    '@type': 'schema:Dataset',
    'schema:name': 'Documented auditory-stimulation capabilities',
    'schema:description': 'A sample of source-linked software capability mappings published by Æterni Anima.',
    'schema:publisher': { '@id': site + '/#organization' },
    'schema:isBasedOn': { '@id': vocabularyRelease },
    'dct:conformsTo': { '@id': site + demoPath + 'capabilities.shacl.ttl#CapabilityDataset' },
    'schema:url': { '@id': page + '#demo' },
    'schema:hasPart': records.map(({ tool, term, source }) => ({
      '@id': page + '#' + tool.key + '-' + term.id.split('#')[1],
      '@type': 'schema:CreativeWork',
      'schema:name': tool.name + ' · ' + term.en,
      'schema:about': { '@id': site + '/#' + tool.key },
      'schema:mentions': { '@id': term.id },
      'dct:source': { '@id': source }
    }))
  }
  const query = `PREFIX skos: <http://www.w3.org/2004/02/skos/core#>

SELECT ?tool (GROUP_CONCAT(DISTINCT ?label; separator=" | ") AS ?techniques)
       (GROUP_CONCAT(DISTINCT STR(?source); separator=" | ") AS ?sources)
WHERE {
  VALUES (?tool ?technique ?source) {
${records.map(({ tool, term, source }) => `    (${JSON.stringify(tool.name)} <${term.id}> <${source}>)`).join('\n')}
  }
  ?technique skos:prefLabel ?label .
  FILTER(LANGMATCHES(LANG(?label), "en"))
}
GROUP BY ?tool
HAVING (COUNT(DISTINCT ?technique) = ${terms.length})
ORDER BY ?tool
`
  return { matches, records, dataset, query }
}
