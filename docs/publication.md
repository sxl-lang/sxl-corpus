# Hugging Face publication

1. Create a public dataset repository at Hugging Face, preferably sxl-lang/sxl-corpus, with Apache-2.0 licensing. Initialize its default branch.
2. Create a fine-grained Hugging Face token with write access only to that dataset.
3. In GitHub repository Settings > Environments, create huggingface. Add environment secret HF_TOKEN and environment variable HF_DATASET (owner/name). Restrict deployment to main; optionally require approval where supported. Never commit or paste the token into chat.
4. Run Publish Hugging Face dataset from Actions on main with publish unchecked. Inspect dataset-preview artifact and manifest.
5. Run again with publish checked to publish the validated snapshot. The workflow revalidates TypeScript and .NET, then pushes only the managed files. No force push or automatic publication on PRs. Hugging Face commit history and manifest source SHA identify snapshots.
6. Verify the public dataset viewer, record count and license. The dataset is training-only; no independent evaluation split.

Local packaging: npm ci --ignore-scripts; npm test; npm run validate; node scripts/package-dataset.mjs. Output is dist/dataset. No credentials are required to build. External publication is not verified until a real authenticated run succeeds.

Git HTTPS authentication uses the scoped token as a password via an ephemeral host-specific credential helper. If push returns 401 or 403, verify token write scope and organization membership. Never enable shell tracing or print credentials.
