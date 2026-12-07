# FB-01 — Maintenance review

Baseline: 56f17cde21a2323c5a2c94dbdf5623c721bee40b.

The repository includes Angular ~13.2, a package lock, 47,864 tracked node_modules blobs and 53 tracked Angular cache blobs. The application source and lockfile, rather than generated dependencies, should be the reproducible source of truth. Existing PR #1 changes only a file in the vendored node-gyp distribution; applying it directly does not establish that a clean installation would use the change.

Recommendation: do not merge PR #1 as a standalone maintenance solution. Propose removing generated directories from the tracked tree (without rewriting history), adding ignore rules, reviewing the lockfile and migrating to a supported Angular/Node combination. Use a clean isolated install and build before any claim of successful remediation. No exploitability or comprehensive security verdict is claimed here.

The front end has login/registration routes but the inspected components and environment configuration do not wire them to a back-end API. See the companion BlogPessoal review. The build has not been executed. Given the migration cost and incomplete integration, archival after owner review is a reasonable alternative to modernization. No archival or closure is performed by this PR.
