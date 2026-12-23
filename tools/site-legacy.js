// GitHub Pages serves the same root file for every query URL. Keep the
// historical router for apps and sessions, and move only the old landing
// and About addresses to their static counterparts.
(function () {
  const params = location.search.slice(1).split('&').filter(Boolean)
  // the same list as in scripts/modules/router.js
  const isTracking = part => /^(?:utm_[a-z_]+|gad_[a-z]+|(?:fb|g|d|tt|tw)clid|[gw]braid|msclkid|igsh(?:id)?|mc_[ce]id|li_fat_id)=/i.test(part)
  const route = params.filter(part => !part.startsWith('lang=') && !isTracking(part))
  const explicit = new URLSearchParams(location.search).get('lang')
  const root = document.documentElement
  const [key, value = ''] = (route[0] || '').split('=')

  let lang = explicit
  try {
    if (explicit === 'pt' || explicit === 'en') localStorage.setItem('aeterni.lang', explicit)
    else lang = localStorage.getItem('aeterni.lang')
  } catch {
    // Shared browsers can disable storage.
  }
  if (lang !== 'pt' && lang !== 'en') {
    lang = /^pt\b/i.test(navigator.languages?.[0] || navigator.language || '') ? 'pt' : 'en'
  }

  const landingLanguageLink = !key && explicit === 'pt'
  if (landingLanguageLink || (key === 'about' && !value)) {
    const target = key === 'about' && lang === 'en' ? '/about/' : key === 'about' ? '/pt/sobre/' : '/pt/'
    const tracking = params.filter(isTracking).join('&')
    location.replace(target + (tracking ? '?' + tracking : '') + location.hash)
    return
  }
  if (!key) return

  const portuguese = lang === 'pt'
  root.lang = portuguese ? 'pt-BR' : 'en'
  root.classList.remove('lang-en', 'ae-home')
  root.classList.add('lang-' + lang, 'ae-route')
  if (portuguese && !explicit) {
    history.replaceState(null, '', location.pathname + '?' + params.concat('lang=pt').join('&') + location.hash)
  }

  const pages = new Map([
    ['daimesm', ['Daimist Science Manifesto', 'Manifesto da Ciência Daimista']],
    ['angel', ['Support', 'Apoie']],
    ['paypal', ['Donate with PayPal', 'Doe com PayPal']],
    ['bitcoin', ['Donate with Bitcoin', 'Doe com Bitcoin']],
    ['aa', ['Algorithmic Autoregulation', 'Autorregulação Algorítmica']],
    ['ufrj', ['Algorithmic Autoregulation', 'Autorregulação Algorítmica']]
  ])
  const page = !value && pages.get(key)
  const localizedMetadata = document.querySelectorAll('link[rel="canonical"], link[rel="alternate"]')
  if (!page) {
    root.classList.remove('ae-curated')
    document.querySelector('meta[name=theme-color][media*=dark]').content = '#f7f4ee'
    localizedMetadata.forEach(link => link.remove())
    return
  }

  const title = page[portuguese ? 1 : 0] + ' · Æterni Anima'
  const en = key === 'daimesm' ? '/manifesto/' : '/?' + key
  const pt = key === 'daimesm' ? '/pt/manifesto/' : '/?' + key + '&lang=pt'
  document.title = title
  localizedMetadata.forEach(link => {
    const local = link.rel === 'canonical' ? portuguese : link.hreflang === 'pt-BR'
    link.href = 'https://aeterni.github.io' + (local ? pt : en)
  })
  document.querySelector('meta[property="og:title"]').content = title
  document.querySelector('meta[property="og:url"]').content = 'https://aeterni.github.io' + (portuguese ? pt : en)

  if (key === 'aa' || key === 'ufrj') {
    const aa = document.createElement('link')
    aa.rel = 'preload'
    aa.as = 'script'
    aa.href = '/scripts/aa.bundle.js'
    document.head.appendChild(aa)
  }
})()
