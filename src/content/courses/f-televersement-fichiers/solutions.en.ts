import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "f-televersement-fichiers",
  "practice": {
    "photo": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Size, allowed extension, signature, re-encoding, dimensions.",
            "Separate storage outside the web root, random identifier.",
            "Separate domain, nosniff, access according to site rules."
          ]
        }
      ]
    },
    "audit": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Announced type trusted, name used as path, storage in web root, no size limit.",
            "Allow list and signature, random name, storage outside root, limit.",
            "Text file announced as image refused; name containing ../ has no effect on the path."
          ]
        }
      ]
    },
    "labo-upload-review": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Type, name, location, domain and size are all wrong.",
            "Re-encode, rename, isolate, limit."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Check content, rename, and store outside the served root.",
            "Delivery forces download and a retention period is set."
          ]
        }
      ]
    }
  }
};
