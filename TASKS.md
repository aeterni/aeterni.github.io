# Tasks

What is broken, missing or overdue, by area, with the most urgent first in each. Checked on
22 December 2026 at commit `a621c81`. *Tested* means the fix was tried in a copy of the
repository and worked.

Delete a task when it is done; git keeps the history.

## Visitors run into these

- [ ] **A link with an unfamiliar parameter never finishes loading.** Examples are
  `/?gad_source=1`, `/?msclkid=…` and `/?ref=…`, which ad networks, newsletters and other
  sites add to links. The site takes any `/?name=value` for a synchronized session, and when
  there is none, `scripts/main.js` fails with the loading screen still up.
  *Fix (tested):* where `main.js` receives the result of `of4b`, open the home page if it is
  empty, as already happens for unknown page names.

- [ ] **A link to a session that doesn't exist never finishes loading** (`/?.name`,
  `/?-name`, `/?@name`). The error message in `scripts/modules/med/baseModel.js` ("Failed to
  retrieve the session artifact") reads the name from the missing session and fails itself.
  *Fix (tested):* the same check in `main.js`, where it receives the result of `findAny` or
  `findAll`. Telling the visitor that the session doesn't exist would be better still.

- [ ] **Three lists of tracking parameters disagree.** `tools/site-legacy.js` accepts names
  such as `utm_source_platform`; `scripts/light.js` and `scripts/main.js` don't. With that
  parameter, the home page loads the 8 MB bundle and shows a second footer.
  *Fix:* use the pattern from `site-legacy.js` in all three.

- [ ] **Old pages make offers that look out of date.** `/?communion` invites people to three
  daily video meetings. `/?wiki` asks for donations to the Pix key `compowiki`, which can't be
  one: a key is a CPF or CNPJ number, an e-mail address, a phone number or a random code.
  *Fix:* correct them, or say on the page that the offer has ended.

- [ ] **The link preview shows the old tagline.** Shared links say "Where science, art and
  technology converge for well-being"; the home page says "Advancing sensory stimulation
  through science, engineering and art".
  *Fix:* change the text in `tools/render-brand.mjs` and run `make brand`. The script also
  fetches its font from Google; `assets/fonts/` has the same one.

- [ ] **Two small faults in the AA logs.** East of Greenwich their heading says "GMT+-1",
  and in `/?aalogs` the names and sessions link to `/?ufrj-logs`, which doesn't exist.
  *Fix:* replace `tz_` in `scripts/modules/test.js` with the browser's own label
  (`Intl.DateTimeFormat` with `timeZoneName: 'shortOffset'`), which also gets half-hour zones
  right, and make `/?aalogs` open `/?aalogs3`, which replaced it.

- [ ] **São Irineu has a new address.** `saoirineu.github.io` now forwards to
  `portal.santodaime.it`. Update both links in `tools/site-content.mjs`.

## Building and checking

- [ ] **`make d` rebuilds in a loop**: 10 restarts in 45 seconds. `nodemon` sees
  `scripts/aa.bundle.js` change and builds again.
  *Fix (tested):* add that file to `ignore` in `nodemon.json`.

- [ ] **An interrupted build leaves an empty bundle.** The shell empties the file before
  browserify writes to it. Together with the loop above, stopping `make d` can leave
  `scripts/aa.bundle.js` at 0 bytes.
  *Fix (tested):* in `package.json`, write each bundle with `-o scripts/aa.bundle.js` instead
  of `> scripts/aa.bundle.js`. The old file then stays until the new one is complete.

- [ ] **`make lint` always fails**, so nobody can use it. Of its 841 errors, 794 are in
  `scripts/bundleBack.js`, an old build. The other 47 are unused arguments in older modules.
  *Fix (tested, no errors left):* in `eslint.config.mjs`, ignore `scripts/bundleBack.js` and
  set `args: 'none'` for `no-unused-vars`.

- [ ] **`make fix` doesn't run.** `standard` 16 doesn't work with ESLint 9.
  *Fix:* remove the target, the `fixme` script, and `standard` with its settings from
  `package.json`. `npm run lint:fix` remains for what ESLint can correct by itself.

- [ ] **Nothing checks a push.** A GitHub Actions workflow could run:
  - `npm ci`, `npm run build` and `git diff --exit-code`, which fails when someone forgot to
    rebuild or committed an empty bundle;
  - `npm run lint`, once it passes;
  - `services/demo/capabilities.jsonld` against its rules in `capabilities.shacl.ttl`, for
    example with pySHACL. The data meets them today, but the build never checks.

## Data

- [ ] **Make backups regular.** What people have made since the last `make data-dump` exists
  only in the live store. Run it monthly, or from a scheduled job.

- [ ] **Stop `make data-seed` from hiding newer data.** It replaces the live lists with the
  February 2024 exports, and everything made since disappears from the site (see
  [DATA.md](DATA.md)).
  *Fix:* have `tools/seed-data.mjs` compare its documents with the live ones (the `ids`
  operation), and stop unless told to go on.

- [ ] **Limit how often one visitor can call the data function.** Anyone can post shouts, and
  some queries make the function read a whole collection. Both can use up the Netlify quota.

## The older web app

- [ ] **Mark the older pages as an archive.** They look current, and search engines may list
  them beside the current site. `tools/site-legacy.js` already knows which addresses are
  older pages: it could add a `noindex` tag to them, and a line saying that the page is kept
  as a record.

- [ ] **Retire the earlier About page.** `/?about` forwards to the new one, but `/?about2`
  still shows the old text, which describes the group differently. That text is also
  about a quarter of the script both home pages load: `aboutEn`, `aboutPt` and `about2` in
  `scripts/modules/pages.js`, and the `about` entry in `scripts/light.js`.

- [ ] **Stop telling ipinfo.io who opens an older page.** `scripts/modules/router.js` sends
  every such visit there to learn the country, and only synchronized sessions use the answer,
  to choose between English and Portuguese. The page already knows its language (`lang-pt` on
  the `html` element). Two stylesheets, flatpickr's and paginationjs's, also come from
  jsDelivr and cdnjs; serve copies from here instead.

## Repository

- [ ] **Delete leftover files**, 9.3 MB of the 21.1 MB published:
  - `scripts/bundleBack.js`, an old build;
  - `assets/you/`, `assets/you 2/` and the eight `assets/you*.zip`, versions of an old browser
    extension. First check that nobody still links to them;
  - images that no source file names: `qrPaypal.png` and `qrBitcoin.png` in
    `assets/donation/`, `assets/flags/`, everything in `assets/imgs/` except
    `og-aeterni.jpg`, and `aafav2.png`, `faviconGeneral.ico`, `fish8.png` and `loading.gif`
    in `assets/`.

- [ ] **Remove packages that nothing uses.** Tested: the three bundles come out identical
  without them.
  ```sh
  npm uninstall bcryptjs color-scheme distinct-colors encodeurl fast-sha256 graphology-types \
    lz-string pixi-projection react react-dom scribbletune tinycolor2 uglify-js
  ```

- [ ] **Choose a license.** There is none, so others may read the code but not reuse it.

- [ ] **Update the GitHub page of the repository.** Its description, "home for the Aeterni
  initiative", is not how the group describes itself now, and its website field is empty.
  GitHub Pages also puts that description in the two Quiet Alarm pages it makes from Markdown.

## From time to time

- **When SSTIM publishes a new version** (0.21.0 is the latest today): update
  `vocabularyRelease` in `tools/site-demo.mjs`, check that the query on the Services page
  still answers, and run `npm run build:site`.
- **Check the links to other sites.** All 47 on the current pages worked on 22 December 2026.
