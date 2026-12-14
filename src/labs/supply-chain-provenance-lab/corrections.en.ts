import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "supply-chain-provenance-lab",
  "questions": {
    "scprov-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "A signature attests the signer’s identity and the integrity of the signed content. It does not say where or how the artifact was built. Provenance and the pipeline’s expected identity bring that information.",
      "whyWrong": {
        "b": "Nothing links a personal key to the build pipeline.",
        "c": "A signature says nothing about vulnerabilities: that is the role of the SBOM and analysis.",
        "d": "Code review is another control, not covered by the signature."
      }
    },
    "scprov-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The SBOM is the inventory of components. The VEX (statuses such as not affected, affected, under investigation) specifies the exploitability of a vulnerability in a given product, which avoids treating all alerts alike.",
      "whyWrong": {
        "b": "Both can be signed; signature is not what distinguishes them.",
        "c": "Both concern software and its components.",
        "d": "The SBOM is not a list of vulnerabilities: it is an inventory."
      }
    },
    "scprov-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Provenance describes the content produced by the build. A different digest means the deployed image is not the attested one: substitution, untracked rebuild or deployment error. Reject and investigate.",
      "whyWrong": {
        "b": "Two different digests designate different contents.",
        "c": "A digest difference breaks the link between provenance and image.",
        "d": "A VEX concerns vulnerabilities, not the identity of the content."
      }
    },
    "scprov-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "A name nearly identical to a popular library, published by a publisher with no history, is a classic sign of impersonation. A common licence or a README prove nothing: a malicious package can have them too.",
      "whyWrong": {
        "c": "A common licence says nothing about the package’s legitimacy.",
        "d": "A README is easy to copy and attests nothing."
      }
    },
    "scprov-q5": {
      "type": "open",
      "model": "Decision: reject admission of auth-gw:3.1.0 to production. Reason: the openssl-wrap 1.2.0 library carries critical vulnerability CVE-2099-0002 and the VEX is “under investigation”: the risk of exploitation is not ruled out. Signature and provenance are compliant, which does not change this finding. Action: ask the supplier for a conclusive VEX or a fixed version, update the dependency, reassess admission on receipt; record the decision, its date and its author.",
      "criteria": [
        "The decision (reject or suspend) is clear and motivated by the vulnerability without a conclusive VEX.",
        "Valid signature and provenance are distinguished from the vulnerability risk.",
        "A next action (conclusive VEX, fix, reassessment) is proposed.",
        "The decision is traced (date, author)."
      ],
      "explanation": "An admission decision is recorded: decision, evidence, reason, next action."
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "No single piece of evidence is enough. The **signature** attests the signer’s identity, the **provenance** attests how and where the artifact was built, the **SBOM** inventories the components and the **VEX** says which vulnerabilities are actually exploitable. The admission decision combines this evidence."
    },
    {
      "t": "list",
      "items": [
        "**Signature without provenance**: you know who, not how.",
        "**Different digest**: the deployed artifact is not the attested one.",
        "**Listed vulnerability**: to be confronted with a justified VEX before rejecting or accepting.",
        "**Suspicious dependency name**: check the publisher and history before any admission."
      ]
    },
    {
      "t": "callout",
      "kind": "info",
      "title": "Limits of the lab",
      "text": "The checks are simulated on fictional data. SLSA levels, SBOM and VEX formats and signing tools evolve: check them in their official documentation."
    }
  ]
};
