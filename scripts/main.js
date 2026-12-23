/* global wand */
// to facilitate debug in mobile:
// window.onerror = function (msg, url, lineNo, columnNo, error) {
//   const string = msg.toLowerCase()
//   const substring = 'script error'
//   if (string.indexOf(substring) > -1) {
//     window.alert('Script Error: See Browser Console for Detail')
//   } else {
//     const message = [
//       'Message: ' + msg,
//       'URL: ' + url,
//       'Line: ' + lineNo,
//       'Column: ' + columnNo,
//       'Error object: ' + JSON.stringify(error)
//     ].join(' - ')
//     window.alert('SEND THIS ERROR MESSAGE TO ADMINS:', message)
//   }
// }
window.wand = {
  router: require('./modules/router.js'),
  net: require('./modules/net.js'),
  maestro: require('./modules/maestro.js'),
  transfer: require('./modules/transfer.js'),
  med: require('./modules/med'),
  conductor: require('./modules/conductor'),
  monk: require('./modules/monk'),
  utils: require('./modules/utils.js'),
  test: require('./modules/test.js'),
  $: require('jquery'),
  unloadFuncs: []
}

// Ad networks, social sites and newsletters add tracking parameters to links (?fbclid=…,
// &utm_source=…). The router reads the first parameter as the page (and key=value as a
// sync session), so they must go before it looks.
const kept = window.location.search.slice(1).split('&').filter(p => p && !wand.router.isTracking(p))
const cleanSearch = kept.length ? '?' + kept.join('&') : ''
if (cleanSearch !== window.location.search) {
  window.history.replaceState(null, '', window.location.pathname + cleanSearch + window.location.hash)
}

const uargs = wand.router.urlAllArguments()
// ?lang= picks the language (in index.html's head), not the page
const langAt = uargs.keys.indexOf('lang')
if (langAt !== -1) {
  uargs.keys.splice(langAt, 1)
  uargs.values.splice(langAt, 1)
}

// The address names nothing that exists: open the home page, in the same language. It
// takes this address's place in the history, so that Back does not return here.
const goHome = () => window.location.replace(document.documentElement.classList.contains('lang-pt') ? '/pt/' : '/')

// page is first arg key without value
// meditation is the same, but starts with _ (version 1)
// or @ or . (version 2),
// ~ or - (version 2 through mkLight)
// sync is specified with <sync id>=<participant ref>
// else just welcome page
let found = false
wand.$('<div/>', { id: 'canvasDiv' }).appendTo('body')
if (uargs.keys[0] === 'doc') {
  const userRef = uargs.values[0]
  console.log(`lab/user with id: ${userRef}`)
  wand.currentMed = new wand.med.Doc()
  found = true
} else if (uargs.values[0] === '') {
  const k = uargs.keys[0]
  found = true
  if (k[0] === '_') { // meditation model 1:
    wand.currentMed = wand.med.model(k.slice(1))
    wand.utils.confirmExit()
  } else if ('~-@.'.includes(k[0])) { // meditation model 2 or 3
    const query = { 'header.med2': k.slice(1) }
    if ('~-'.includes(k[0])) query['header.ancestral'] = { $exists: true } // created by mkLight. todo: remove '~' ?
    else if (k[0] !== '@') {
      query['header.onlyOnce'] = { $exists: true }
      query._id = { $gt: wand.utils.objectIdWithTimestamp('2021/06/05') }
    }
    //  , $or: [{ 'header.datetime': { $gte: new Date('2021-04-29') } }, { 'header.onlyOnce': { $exists: true } }] }
    wand.transfer[k[0] === '@' ? 'findAll' : 'findAny'](query).then(r => {
      if (!r || r.length === 0) return goHome() // findAll answers with a list
      wand.currentSet = r
      // use r.lemniscate to decide model2 or 3
      // if (r.visSetting.lemniscate > 30) wand.currentMed = new wand.med.Model3(r, Boolean(r.header.ancestral))
      // else wand.currentMed = new wand.med.Model2(r, Boolean(r.header.ancestral))
      wand.currentMed = new wand.med.Model2(r)
      wand.utils.confirmExit()
    })
  } else if (k in wand.test) { // standard page:
    wand.test[k]() // if k[0] === '-': k is an article
  } else {
    found = false
  }
} else if (uargs.values.length !== 0) { // sync:
  found = true
  const syncId = uargs.keys[0]
  const userRef = uargs.values[0]
  console.log(`sync with id: ${syncId}, user: ${userRef}`)
  wand.transfer.fAll.of4b({ syncId }).then(r => {
    if (!r) return goHome()
    console.log('data', r)
    wand.currentSync = new wand.conductor.Sync(r, userRef)
  })
}
if (!found) { // includes empty/no URL parameters:
  if (uargs.keys.length === 0) {
    wand.test.welcome()
  } else {
    goHome()
  }
}

if (uargs.keys.includes('stay')) wand.utils.confirmExit()

window.onbeforeunload = e => wand.unloadFuncs.forEach(f => f(e))

wand.router.mkFooter()
