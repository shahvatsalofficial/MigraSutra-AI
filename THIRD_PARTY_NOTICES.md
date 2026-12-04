# Third-party notices

MigraSutra AI 0.2.1 has **zero runtime dependencies** (`dependencies` is empty). It uses only the Node.js standard library (`node:fs`, `node:path`, `node:os`, `node:crypto`, `node:http`, `node:test`).

GitHub Actions used in CI (not shipped in the npm package): `actions/checkout`, `actions/setup-node`, `actions/upload-artifact`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`, `actions/dependency-review-action`, `github/codeql-action`, `ossf/scorecard-action`, `zizmorcore/zizmor-action` and `rhysd/actionlint`, each under its own license.

Verify with `npm ls --all` and `npm pack --dry-run`.
