# URL fetch receipt — Hide This (content-addressed trust graph)

| Field | Value |
| --- | --- |
| **URL** | https://docs.google.com/document/d/1t7n6JRSwjFtuxPG2HtPM5uVTYyGLqP5Sme3jblZtTjY/mobilebasic |
| **Fetched** | 2026-11-18 |
| **Method** | Read-only HTTP fetch (mobilebasic); sponsor browser tab attached |
| **Authors** | **not observed** in fetch metadata (essay title: *Hide This*) |

## Themes observed (paraphrase only — no article body stored)

- Trust is social; full reproducibility and bounded correctness are often unattainable; systems can refuse to hide missing guarantees.
- Content-addressed **unit graph**: artifacts, builds, reviews, identities, scores as nodes; hash identity + signatures.
- **Provable vs attributed** partition: hashes/integrity/signatures vs reviews/judgments/identity claims; attributed must never masquerade as proven.
- Core problem: **silent gaps** in supply chain (unreviewed deps, unaudited axioms, binary≠source) passing as examined.
- **Provenance** chains (PROV, in-toto, SLSA, Sigstore) separate from **reproducibility**; axiom roots typed (process / asserted-root / unknown).
- **Attestation** pools review labor via content hash join; scoped non-monotonic audit claims; AI audits need checkable artifacts and diverse reviewers.
- **Identity**: OIDC-style (issuer, subject); proof of origin ≠ trust in competence; pseudonymous accountable identities first-class.
- **Scoring**: swappable walker over graph; measures **coverage** not safety; exposure-weighted blast radius; decomposable scores carry walker id.
- Risks: trust relocated not removed; visibility requires someone to gate; default lens soft power; correlated AI blind spots.
- Adoption: start from Nix/Guix derivation graphs; AI vendor as **bootstrapper** not substrate owner; federated plural attribution over shared grammar.

## Proof boundary

Themes are for Wave 2 comparison traceability only. **Not** TIED methodology proof. Full essay remains **off-repo** at the URL above.