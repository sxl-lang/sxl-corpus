# Contributing

Add a directory under examples/<domain>/<id> with source.json, data.sxl, metadata.json and README.md. Use core 0.2 only. Metadata must contain id, domain, specVersion, license, provenance, question and answer. Initial corpus accepts original Apache-2.0 synthetic material only. Review answers manually. Run npm install, npm run generate, npm test and npm run validate. Commit generated training records. Do not include private data or held-out evaluation items.
