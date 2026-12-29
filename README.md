# fishy

A chess guessing game in progress. Play against a mystery bot, work out its rule, and try to win.

The site currently shows a temporary page.

## Preview locally

Run `python3 -m http.server 8000 --bind 127.0.0.1 --directory site` and open [the preview](http://127.0.0.1:8000/).

## Test and deploy

Run `node --test tests/page.test.mjs` with Node.js 22 or newer. No dependencies are required.

GitHub Actions checks pull requests to `main` and pushes to `main`. After a push passes, GitHub Pages publishes only the contents of `site/`. The page uses relative paths so the project can move without a rebuild.
