import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Troubleshooting a network failure: method, tools and evidence",
  "summary": "Go from “it does not work” to a demonstrated cause: bound the symptom, test layer by layer, read tool output and document the resolution.",
  "objectives": [
    "State a precise symptom and bound its scope.",
    "Choose a testing strategy and isolate the faulty layer.",
    "Interpret the output of `ping`, `traceroute`, `ss`, `dig` and `curl`.",
    "Recognise MTU, DNS, addressing and filtering failures.",
    "Write a report that separates facts, hypotheses and actions."
  ],
  "prerequisiteKnowledge": [
    "IPv4 address, mask and gateway",
    "Role of TCP, UDP and DNS"
  ],
  "skills": {
    "diag-methode": "Troubleshooting method",
    "diag-local": "Link and addressing diagnosis",
    "diag-chemin": "Path and filtering diagnosis",
    "diag-service": "DNS, transport and application diagnosis"
  }
};
