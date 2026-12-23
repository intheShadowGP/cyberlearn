import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "upload-review-lab",
  "questions": {
    "url-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Content-Type is supplied by the client and can claim anything. Check the content and an allow-list of extensions.",
      "whyWrong": {
        "a": "The code reads the received value.",
        "b": "Size says nothing about content.",
        "c": "They do."
      }
    },
    "url-q2": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "The client-chosen name allows path traversal and overwriting; serving on the same domain gives an active file access to the application’s origin.",
      "whyWrong": {
        "b": "Separation is not a flaw in itself.",
        "d": "Acceptable outside the web root with generated names."
      }
    },
    "url-q3": {
      "type": "short",
      "accepted": [
        "XXE",
        "xxe"
      ],
      "explanation": "XXE: a document can make the server read a local file or send requests. Disable DTDs and external entities."
    },
    "url-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A limit at reception, per-account quotas and a limit on decoded dimensions are needed."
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
        "Extension allow-list and content verification, image re-encoding.",
        "Generated name, storage outside the web root, separate domain and suitable headers.",
        "Reject SVG or convert it, without external entities."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Treat every received file as hostile until transformed."
    }
  ]
};
