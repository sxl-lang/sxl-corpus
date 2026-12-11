# Contributing

Use Node.js 22 or later and .NET 8. Contributions must be original Apache-2.0 synthetic material, with no private data or held-out evaluation items. Review comprehension answers manually.

## Historical training examples (Core 0.2)

Add a directory under examples/<domain>/<id> with source.json, data.sxl, metadata.json and README.md. Metadata must contain id, domain, specVersion, license, provenance, question and answer. Keep this JSON-equivalent training format at Core 0.2; do not silently introduce native types.

## Native educational examples (Core 0.3)

Maintain separate records in [native-examples/records.json](native-examples/records.json), with id, sxl, canonical, question, answer, specVersion, license and provenance. Use explicit native canonical expectations. Native JSON projection rejects by default; string projection is lossy. These records are not part of the historical training export.

## Verify changes

```sh
npm ci --ignore-scripts
npm run generate
npm test
npm run validate
node scripts/generated.mjs --write
node scripts/generated.mjs
node scripts/canonical-check.mjs
dotnet run --project validation/Dotnet --configuration Release -- examples
```

Commit changes to the authored training export produced by npm run generate. Deterministic generated batches are build artifacts, not committed duplicates. See [validation](docs/validation.md) and [generated training](docs/generated-training.md). Publication requires explicit owner approval.
