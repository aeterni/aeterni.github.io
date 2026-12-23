# Addresses

Every address the site answers. The current pages have addresses of their own. The older web
app is opened by the first parameter after `/?`; [README.md](README.md) explains how it loads.

## Current pages

| English | Portuguese |
|---|---|
| `/` | `/pt/` |
| `/research/` | `/pt/pesquisa/` |
| `/technology/` | `/pt/tecnologia/` |
| `/services/` | `/pt/servicos/` |
| `/about/` | `/pt/sobre/` |
| `/arts/` | `/pt/arte/` |
| `/manifesto/` | `/pt/manifesto/` |

Also published:

- `/about/organization.jsonld`: who the group is, as structured data.
- `/services/demo/`: the capability example from the Services page. It holds the data
  (`capabilities.jsonld`), the query (`capabilities.rq`) and the rules the data must meet
  (`capabilities.shacl.ttl`).
- `/quiet-alarm/privacy.html` and `/quiet-alarm/terms.html`: the policies of Quiet Alarm, an
  app by Riccardo Berti. `/quiet-alarm/privacyPolicy.html` and `/quiet-alarm/termsOfUse.html`
  show the same texts; GitHub Pages makes them from the Markdown files.

`404.html` forwards a few short addresses: `/support`, `/donate` and `/angel` to the support
page, `/apoie` to the support page in Portuguese, `/sobre` to `/pt/sobre/`, and `/daimesm` to
the manifesto.

## How a `/?…` address is read

1. Tracking parameters are ignored: `utm_…`, `gad_…`, `gclid`, `fbclid`, `msclkid`, `igsh`
   and others that ad networks, social sites and newsletters add. `scripts/modules/router.js`
   has the list.
2. `lang=en` or `lang=pt` sets the language. Without it, the visitor's earlier choice
   counts, then the browser's language.
3. The first parameter that is left decides what opens:

| Address | Opens |
|---|---|
| `/?name` | the page called `name`, from the lists below |
| `/?.name`, `/?-name`, `/?@name`, `/?_name` | an audiovisual session |
| `/?name=value` | a synchronized session, whatever the name is |

`/?about` now forwards to `/about/` or `/pt/sobre/`, and `/?lang=pt` to `/pt/`.

A page or session that doesn't exist opens the home page; only `/?_name` says so instead. Any
other parameter opens it too, such as `/?ref=news`: the site takes it for a synchronized
session, looks for it, and finds none.

## Pages the current site links to

| Address | What it is | Parameters |
|---|---|---|
| `/?angel` | support: the ways to donate | |
| `/?paypal`, `/?bitcoin` | donating with PayPal or Bitcoin | |
| `/?daimesm` | reader for the Daimist Science Manifesto, in English, Portuguese and Italian | |
| `/?aa` | Algorithmic Autoregulation: work in timed slots and leave short public notes, called shouts | `ws` workspace, `user` or `u` your name, `n` slots, `d` minutes per slot |
| `/?ufrj` | the same for the Federal University of Rio de Janeiro, with its shouts kept apart | the same |

The logs of the two AA pages are at `/?aalogs3` and `/?ufrj-logs2`. They take `ws`, `user`,
`session`, and `l` for shouts per page. `/?aalogs` is an earlier version.

## Audiovisual sessions

The code also calls sessions *artifacts* and *meditations*.

| Address | Opens |
|---|---|
| `/?.name` | the session with that name |
| `/?-name` or `/?~name` | the same, for sessions made with the light maker |
| `/?@name` | any session with that name; it asks which one when there are several |
| `/?_name` | a session in the first format |
| `/?id=person` | a synchronized session, made in `/?tithorea`. Each person has a link of their own |

Add to a session's address:

- `t=5` to start in 5 seconds, or `s=18:30` to start at that time today.
- `offline=1` to record the session to a sound file, and `b16=1` to make it 16-bit instead of
  32-bit.

### Making sessions

These pages ask for the admin key (see [DATA.md](DATA.md)). `login` is the maker's name.

| Address | What it is |
|---|---|
| `/?mkLight&u=login` | the short form |
| `/?mkMed2&u=login` | the full form |
| `/?doc=login` | a later version of the full form. **It creates the login if there is none by that name** |
| `/?mkMed` | the maker for sessions in the first format |

`mkLight` and `mkMed2` also take:

- `create=1&name=Name` to create the login given in `u`.
- `old=1` or `all=1` to list earlier sessions too.
- `adv=1` for the network options, with `id=person` for a network, or
  `comName=name&ssize=8` for a community in groups of 8.

## Networks

Each kind of network is named by a different parameter: `id` for a person's network from Our
Aquarium, `cid` for a community saved from `/?you`, and `whats` for a WhatsApp group.

| Address | What it is |
|---|---|
| `/?you&id=…`, `&cid=…` or `&whats=…` | explore a network and find its communities |
| `/?tithorea&id=…`, `&cid=…` or `&whats=…` | make a synchronized session that spreads through a network |
| `/?heritage&w=f` or `&w=w` | list the stored networks in the browser's console (admin key) |
| `/?netMongo` | one sample network |

Saving a community or a synchronized session needs the admin key. Add `deg=1` to `you` or
`tithorea` to include the people whose own connections were not collected.

`/?mongoUtil` and `/?mongoTranslator` are maintenance tools for whoever keeps the data. Read
their code before using them.

## Older pages

Kept as they were, and not linked from the current site. Many are in Portuguese.

| Address | What it is |
|---|---|
| `/?artifacts` | public sessions by theme |
| `/?sequences`, `/?guide` | sessions to try, and how to use them |
| `/?communion` | schedule of the group meditations |
| `/?prayer&p=name&s=18:30` | shows a prayer, and reads it aloud at the given time |
| `/?monk` | draws a Bible verse at random; prayers and themes for the week |
| `/?liturgy101`, `/?calendar` | how the group's sessions were organized |
| `/?step1`, `/?step2`, `/?step3` | notes for the three instruction sessions a new member took |
| `/?m001-elisa`, `/?m003-elisa` | the sessions one member did in 2023, in two versions of the same page |
| `/?testimonials` | what people wrote about the sessions, from January to April 2021, each on a page of its own |
| `/?publications` | texts from the group's first years |
| `/?aeterni` | on longevity |
| `/?jantunes`, `/?wiki` | on the composer Jorge Antunes, and on Brazilian composers in Wikipedia |
| `/?pagseguro` | says that PagSeguro donations have ended |
| `/?indexes`, `/?infra` | lists of the older pages |

No longer working:

- `/?losd` and `/?net&s=…`: they read a dataset on data.world that the site can no longer
  open.
- `/?vmapT`: visits are no longer logged, so it has nothing to show.

The remaining names on `/?infra` are earlier versions of pages, tests, and experiments with
sound and drawing, such as `ptest`, `net1`, `torus` and `song0`. They are kept for reference
and may not work.
