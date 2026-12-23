# Æterni Anima — aeterni.github.io
# npm run build:site renders the bilingual pages, sitemap and example data from
# tools/site-content.mjs and tools/site-demo.mjs. Commit those generated files
# alongside their sources: GitHub Pages serves the files directly from master.
# The site is self-contained: scripts/ holds the sources. browserify builds
# scripts/light.js into scripts/light.bundle.js, the small bundle index.html loads
# for the curated pages; scripts/aa.js into scripts/aa.bundle.js, the AA page's own,
# which the small one loads for ?aa and ?ufrj; and scripts/main.js into
# scripts/bundle.js, the full one it loads for every other route.

# install dependencies (uses package-lock.json for reproducible builds):
i:
	npm ci

# build the pages and the three bundles from their sources:
b:
	npm run build

# rebuild on change and serve through app.js (port 8080). For now it rebuilds in a loop,
# and stopping it can leave an empty bundle (see TASKS.md); prefer make b and make serve:
d:
	npm run dev

# static preview without node, on the only local port the data function answers (8123):
serve:
	python3 -m http.server 8123 -d .

# lint the source modules:
lint:
	npm run lint

# redraw the favicon (and /favicon.ico), touch icon and link-preview image from
# assets/brand/ae-mark.svg (needs Google Chrome and the network; see tools/render-brand.mjs):
brand:
	node tools/render-brand.mjs

# fix the code style with standard (doesn't run for now; see TASKS.md):
fix:
	npm run fixme

# ---- the data function (netlify/functions/data.mjs; see DATA.md)
# ~/.zshrc exports BioSynCare's NETLIFY_AUTH_TOKEN and NETLIFY_SITE_ID. The data
# function lives on renato.fabbri@'s own Netlify account instead, which is the
# CLI's saved login, so these commands drop that token and name the Æterni site.
DATA_SITE = 38c489fa-54a9-487a-9d9c-bbbeedacde26
DATA_API = https://aeterni-data.netlify.app/api/data
NETLIFY = env -u NETLIFY_AUTH_TOKEN NETLIFY_SITE_ID=$(DATA_SITE) netlify
ADMIN_KEY_FILE = $(HOME)/.config/aeterni/admin-key
BACKUPS = $(HOME)/repos/generalDataBackup/backups

# deploy the function to aeterni-data.netlify.app:
data-deploy:
	$(NETLIFY) deploy --prod

# load the February 2024 exports into the deployed function. This hides everything made
# since then: run make data-dump first (see DATA.md):
data-seed:
	node tools/seed-data.mjs --api $(DATA_API) --key-file $(ADMIN_KEY_FILE) --backups $(BACKUPS)

# run the function locally on port 8788, with its data in .data/ (use with make serve):
data-local:
	AETERNI_DATA_DIR=.data ADMIN_KEY=local node tools/data-server.mjs

# load the backups into the local function (while make data-local runs):
data-seed-local:
	ADMIN_KEY=local node tools/seed-data.mjs --backups $(BACKUPS)

# copy the live store into ~/repos/generalDataBackup/aeterni-store/<date>/
# (DATA.md says how to restore one):
data-dump:
	node tools/dump-data.mjs --api $(DATA_API) --key-file $(ADMIN_KEY_FILE)
