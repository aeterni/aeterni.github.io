# aeterni.github.io

The website of [Æterni Anima](https://aeterni.github.io/), an independent research and
development group led by Renato Fabbri. It is in English and Portuguese.

GitHub Pages serves the `master` branch as it is, so **pushing to `master` publishes the
site**.

The repository holds two things:

- **The current site**: seven pages in each language. They are plain HTML files, generated
  from the texts in `tools/site-content.mjs`.
- **An older web app**, begun in December 2020: audiovisual sessions, networks of people,
  and Algorithmic Autoregulation (AA). Its addresses start with `/?`, for example
  [`/?aa`](https://aeterni.github.io/?aa), and most old links still work.

More documentation:

- [ROUTES.md](ROUTES.md): every address the site answers.
- [DATA.md](DATA.md): the data function behind sessions, networks and shouts, with its
  access rules, backups and deployment.
- [TASKS.md](TASKS.md): what is broken or missing, most urgent first.

## See the site locally

```sh
make serve        # http://localhost:8123 (needs only Python 3)
```

Pages that read data also need the data function:

```sh
make i            # once: install the packages
make data-local   # in a second terminal, while make serve runs
```

Keep to port 8123: it is the only local port the data function answers. A new local store
is empty; [DATA.md](DATA.md) says how to fill it.

## Change something

Run `make i` once to install the packages. These steps were checked with Node 24;
`make brand` needs Node 22 or later.

| To change | Edit | Then run |
|---|---|---|
| Texts, links and descriptions of the current pages | `tools/site-content.mjs`, in both languages | `npm run build:site` |
| Page template, navigation, sitemap, structured data | `tools/build-site.mjs` | `npm run build:site` |
| The capability example on the Services page | `tools/site-demo.mjs` | `npm run build:site` |
| Where old `/?…` addresses are forwarded | `tools/site-legacy.js` | `npm run build:site` |
| Short addresses such as `/support` | `404.html` | nothing |
| Tracking parameters to ignore, such as `utm_source` | `scripts/modules/router.js` and `tools/site-legacy.js`; both hold the same list | `make b` |
| Colors and layout | `assets/site/site.css` | nothing |
| Support, PayPal and Bitcoin pages, the manifesto reader, the "Get involved" dialog | `scripts/modules/pages.js` and `ui.js` | `make b` |
| The AA page | `scripts/modules/aa.js` | `make b` |
| Older pages, sessions and networks | the other files in `scripts/modules/` | `make b` |
| The data function | `netlify/` | `make data-deploy` |
| Favicon and link-preview image | `assets/brand/ae-mark.svg` and `tools/render-brand.mjs` | `make brand` |

`make b` builds everything: the pages and the three script bundles. `make d` does that
whenever a `.js`, `.mjs` or `.json` file changes, and serves the site at
http://localhost:8080. If that port is taken, run `AETERNI_PREVIEW_PORT=8081 make d`.

## Before you commit

Run `make b`, then `git status`. Building from unchanged sources gives back the committed
files byte for byte, so the list should show only your change and what it generated. Commit
both together.

- **Don't edit generated files.** The next build overwrites them. They are every page's
  `index.html`, `sitemap.xml`, `about/organization.jsonld`,
  `services/demo/capabilities.jsonld`, `services/demo/capabilities.rq`,
  `scripts/bundle.js`, `scripts/light.bundle.js` and `scripts/aa.bundle.js`.
- **Keep the two languages in step.** Both are written by hand; nothing is translated
  automatically.
- **Keep the current pages self-contained.** Their fonts, icons and styles come from this
  repository, and they contact no other site. The manifesto reader, `/?daimesm`, is the
  exception: it shows Google Docs.
- **Keep libraries out of `router.js`, `ui.js` and `pages.js`.** They are in the script that
  both home pages load.
- **Give every new color a light and a dark value**, as a variable at the top of
  `assets/site/site.css`. `404.html` has its own copy of the colors.

## How the older web app loads

The root `index.html` answers every `/?…` address:

1. A script in its head (`tools/site-legacy.js`) picks the language, hides the home page and
   forwards the addresses that have moved.
2. `scripts/light.bundle.js` reads the first parameter. It draws the support pages and the
   manifesto reader itself.
3. For anything else it loads a second script: `scripts/aa.bundle.js` for AA, or
   `scripts/bundle.js` for all the rest. That one is 8 MB (2 MB compressed), which is why
   the current pages don't use it.

Each bundle is built from the file of the same purpose in `scripts/`: `light.js`, `aa.js`
and `main.js`. The pages themselves are in `scripts/modules/`; most of the older ones are in
`test.js`, which in spite of its name holds no tests.

## Where things are

| Path | What it holds |
|---|---|
| `index.html`, `research/`, `technology/`, `services/`, `about/`, `arts/`, `manifesto/`, `pt/` | the current pages (generated) |
| `tools/` | the pages' texts and template, and the scripts that build pages, images and data backups |
| `scripts/` | the older web app: sources in `modules/`, and the built bundles |
| `assets/site/`, `assets/fonts/`, `assets/brand/` | styles, icons, font and logo of the current site |
| `netlify/`, `netlify.toml` | the data function, deployed separately from the site |
| `_config.yml` | the files GitHub Pages leaves off the website, such as this one. Add any new document to it |
| `quiet-alarm/` | privacy policy and terms of Quiet Alarm, an app by Riccardo Berti. Each has a web page and a Markdown copy with the same text; change both, and keep the file names, since the app or its store listings may link to them |

## Contact

[Open an issue](https://github.com/aeterni/aeterni.github.io/issues) or write to
aeterni.anima@gmail.com.
