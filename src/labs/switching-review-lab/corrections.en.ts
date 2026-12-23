import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "switching-review-lab",
  "questions": {
    "swl-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "The “dynamic desirable” mode actively offers a trunk: a machine answering the negotiation gets access to every allowed VLAN. A meeting room port must be fixed in access mode.",
      "whyWrong": {
        "a": "No 802.1X authentication is configured.",
        "b": "Plain switching encrypts nothing.",
        "d": "The port is active: four addresses are learned on it."
      }
    },
    "swl-q2": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A single workstation usually shows one address. Several addresses on an access port call for a physical check; virtualisation can also explain it."
    },
    "swl-q3": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "An untagged native VLAN 1 eases VLAN hopping, and “allowed vlan all” carries VLANs this floor does not need. Pick an unused native VLAN and list only the required VLANs.",
      "whyWrong": {
        "b": "Setting the mode statically is precisely what avoids negotiation.",
        "c": "A description has no effect on traffic."
      }
    },
    "swl-q4": {
      "type": "short",
      "accepted": [
        "bpduguard",
        "bpdu guard",
        "bpdu-guard"
      ],
      "explanation": "BPDU Guard puts the port in error state on receiving a BPDU, which prevents an added switch from disturbing the topology."
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What you needed to see"
    },
    {
      "t": "list",
      "items": [
        "Gi0/2: access mode, guest or user VLAN, portfast and BPDU Guard, limit on the number of addresses.",
        "Gi0/3: add BPDU Guard and an address limit, as the printer is easy to unplug and replace.",
        "Gi0/24: unused native VLAN and explicit VLAN list."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "An access port is configured explicitly: mode, VLAN, protections. Unused ports are shut and placed in a dead-end VLAN."
    }
  ]
};
