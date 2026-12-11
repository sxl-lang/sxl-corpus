# SXL Corpus

**Teaching humans and machines to speak Structured Exchange Language.**

The SXL Corpus is an open, validated collection of practical Structured Exchange Language (SXL) examples, datasets, instructional material, and evaluation resources spanning multiple industries and technical domains.

Its mission is to make SXL understandable, discoverable, and usable by developers, applications, AI agents, and large language models.

## Objectives

- Demonstrate practical SXL usage across diverse real-world domains.
- Provide high-quality, openly licensed AI training material.
- Enable reproducible instruction tuning and fine-tuning.
- Improve AI model comprehension and generation of SXL.
- Establish representative datasets for comparative evaluation.
- Support human learning through practical examples and tutorials.
- Promote interoperability across programming languages and platforms.

## About SXL

Structured Exchange Language (SXL) is an experimental, open-specification, AI-native structured exchange language designed for communication between humans, AI agents, applications, and distributed systems.

**Beyond JSON. Built for an intelligent world.**

```sxl
{
  servers:@table(hostname,cpu,ramGB,status)[
    web01|8|32|online
    web02|8|32|online
    db01|16|64|offline
  ]
}
```

Learn more at the [official SXL repository](https://github.com/sxl-lang/sxl).

## Corpus Domains

The corpus is intended to cover a growing range of practical domains, including:

- IT infrastructure and operations
- IT service management
- Artificial intelligence and agents
- Cybersecurity
- Software engineering
- Finance and accounting
- E-commerce
- Healthcare
- Manufacturing
- Logistics and transportation
- Scientific research
- Government and public data
- Education
- Agriculture
- Energy
- Real estate

## Corpus Categories

| Category | Purpose |
|---|---|
| Examples | Practical, human-readable SXL documents |
| Parallel datasets | Equivalent representations in SXL and other formats |
| Generation | Natural-language instructions paired with valid SXL outputs |
| Conversion | Transformations between SXL and other data formats |
| Comprehension | Questions and answers based on SXL documents |
| Correction | Malformed examples paired with valid corrections |
| Transformation | Filtering, aggregation, and modification tasks |
| Evaluation | Public evaluation resources and reproducible methodologies |

## Quality Standards

Corpus contributions must:

- Conform to an explicitly identified SXL specification version.
- Pass automated validation against official SXL implementations.
- Preserve information fidelity across equivalent representations.
- Include documented provenance and licensing.
- Avoid personally identifiable, confidential, or improperly licensed data.
- Clearly identify synthetic and real-world source material.
- Distinguish implemented language features from experimental proposals.
- Be reproducible wherever practical.

Quality, diversity, and correctness take precedence over dataset volume.

## AI and Machine Learning

The corpus is designed to support:

- Foundation-model training
- Supervised fine-tuning
- Instruction tuning
- Retrieval-augmented generation
- Few-shot learning
- Structured output generation
- Model comprehension evaluation
- AI agent interoperability

Public availability does not guarantee inclusion in any particular model's training data.

## Evaluation Integrity

Training material and evaluation resources must be clearly distinguished.

Controlled evaluation datasets should remain separate from published training material where necessary to reduce contamination and measure generalization.

Benchmark results must be reproducible and include unfavorable findings.

## SXL Ecosystem

| Project | Description |
|---|---|
| [sxl](https://github.com/sxl-lang/sxl) | Official specification and research |
| [sxl-typescript](https://github.com/sxl-lang/sxl-typescript) | TypeScript and JavaScript SDK |
| [sxl-dotnet](https://github.com/sxl-lang/sxl-dotnet) | Independent .NET implementation |
| [sxl-powershell](https://github.com/sxl-lang/sxl-powershell) | PowerShell integration |
| sxl-corpus | Examples, datasets, and AI learning resources |

## Contributing

Contributions are welcome from developers, researchers, domain experts, and organizations.

We particularly encourage:

- Practical domain-specific examples
- Openly licensed datasets
- Reproducible data generators
- Instruction-tuning examples
- Validation improvements
- Comparative evaluations
- Educational material

See [contribution guidelines](CONTRIBUTING.md) and [automated validation](docs/validation.md).

## Project Status

The historical training export targets Core 0.2 and is validated with TypeScript 0.5.0 and independent .NET 0.3.0. Separate Core 0.3 native examples are in [native-examples](native-examples/records.json). The historical export contains 25 authored synthetic examples and 100 generated batches (675 training records); the four native records are separate. See the [dataset card](DATASET_CARD.md) and [published snapshots](https://huggingface.co/datasets/sxl-lang/sxl-corpus). Canonical Profile 1 is checked for interoperability, not substituted for compact training examples.

## License

Original repository code and documentation are licensed under the Apache License, Version 2.0.

Individual datasets may have separate licensing requirements, documented in their accompanying metadata. Dataset-specific terms take precedence for the associated data.

## Mission

Make SXL a language that humans and intelligent systems can reliably understand, generate, exchange, and use.

Native examples are separately versioned synthetic educational records with explicit canonical expectations and comprehension answers. They are not included in the historical 675-record training export or published snapshots. Native JSON export must reject by default; string projection is lossy. Both SDKs check native canonical fidelity and round trips. Repository validation and documentation updates do not change published snapshots. Publication requires explicit owner authorization.
