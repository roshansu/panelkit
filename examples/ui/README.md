# React example catalog

Run `npm ci` and `npm run build` here to regenerate the static site assets using the pinned public SDK. Serve the repository’s docs directory over HTTP, then run `npm test -- http://127.0.0.1:8328/` with Edge installed. Set BROWSER_CHANNEL to chromium to run with Playwright Chromium.

Each catalog entry contains the description, control defaults and one JSX expression. For stateful examples, put declarations above a line containing `//view`. Array values become dropdowns, booleans become switches and strings become inputs. The build generates the preview and downloadable React component from the same snippet and checks coverage against all SDK exports. No user code is evaluated.

Edit site.js and site.css here. The HTML shell lives in docs/components.html. Commit the generated JS, CSS and notices with source changes. Use a new SDK version only after updating the pinned dependency, install instructions and any changed examples.

## JVM and .NET UI

The v1.9 hosts embed the React renderer and CSS in sdk/ui/panelkit-ui.html. The component tree comes from Java or C# and is encoded as Base64 JSON in the document. Protect application endpoints and project only fields the user may see. The examples do not persist changes. Actions dispatch panelkit:action browser events. Native HTML form submission uses a same-origin action path. Attach server validation, antiforgery and authorization policies in the application.

The build generates the embedded asset and notices, which must be committed alongside the site. Run node native-docs-test.mjs with the docs URL to verify both languages. Set PK_STARTERS to an empty output directory to save the two sample ZIP contents. The component-hosts job in .github/workflows/native.yml builds both packages and runs the entire component catalog against real servers.
