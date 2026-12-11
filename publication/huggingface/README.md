---
license: apache-2.0
language:
- en
tags:
- sxl
- structured-data
- synthetic
- instruction-tuning
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train.jsonl
---

# SXL Corpus

Structured Exchange Language (SXL) core 0.2 training examples across infrastructure, ITSM, AI agents, finance and e-commerce.

Source and reproducible generator: https://github.com/sxl-lang/sxl-corpus

Specification: https://github.com/sxl-lang/sxl

## Format

Each record contains exampleId, specVersion, license, task, instruction, input, output and origin. Tasks cover generation, conversion, comprehension, correction and transformation. Correction inputs intentionally contain invalid syntax.

## Provenance and limitations

Original AI-assisted synthetic material under Apache-2.0. No live or personal data. Generated records share templates; they are not independent real-world scenarios. Authored answers require human review. Training only: no held-out test split, no model accuracy or training inclusion claims. Agent documents are data, not execution authority. Monetary fields use integer cents. Source code validates SXL fidelity using TypeScript and independent .NET implementations before publication.

This packaging template targets Core 0.2 training records. Current source validation uses TypeScript 0.5.0 and independent .NET 0.3.0; the manifest accompanying each published snapshot identifies its actual validator versions and source commit. Separate Core 0.3 native educational examples in the source repository are not included in this training split. Canonical encoding checks do not change the training record format.
