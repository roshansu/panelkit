# React example catalog

Run `npm ci` and `npm run build` here to regenerate the static site assets using the pinned public SDK. Serve the repository’s docs directory over HTTP, then run `npm test -- http://127.0.0.1:8328/` with Edge installed. Set BROWSER_CHANNEL to chromium to run with Playwright Chromium.

Each catalog entry contains the description, control defaults and one JSX expression. For stateful examples, put declarations above a line containing `//view`. Array values become dropdowns, booleans become switches and strings become inputs. The build generates the preview and downloadable React component from the same snippet and checks coverage against all SDK exports. No user code is evaluated.

Edit site.js and site.css here. The HTML shell lives in docs/components.html. Commit the generated JS, CSS and notices with source changes. Use a new SDK version only after updating the pinned dependency, install instructions and any changed examples.
