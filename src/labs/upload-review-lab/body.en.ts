import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "upload-review-lab",
  "hints": [
    "The declared type and name are chosen by the sender.",
    "An SVG is an XML document that may contain script."
  ],
  "questions": [
    {
      "id": "url-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "f-upload-validate"
      ],
      "prompt": "Why is the “image/” check insufficient?",
      "options": [
        {
          "id": "a",
          "text": "The server always replaces this type with the right one"
        },
        {
          "id": "b",
          "text": "Only the file size should be checked"
        },
        {
          "id": "c",
          "text": "Images never have a MIME type"
        },
        {
          "id": "d",
          "text": "This type is declared by the sender and can be forged"
        }
      ]
    },
    {
      "id": "url-q2",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "f-upload-store",
        "f-upload-serve"
      ],
      "prompt": "Which storage and delivery choices are dangerous?",
      "options": [
        {
          "id": "a",
          "text": "Serving files from the application domain"
        },
        {
          "id": "b",
          "text": "Having a directory dedicated to avatars"
        },
        {
          "id": "c",
          "text": "Reusing the client-supplied file name"
        },
        {
          "id": "d",
          "text": "Storing images in a file system"
        }
      ]
    },
    {
      "id": "url-q3",
      "type": "short",
      "difficulty": 3,
      "skills": [
        "f-xxe-rfi"
      ],
      "prompt": "Which vulnerability does external entity resolution introduce? (acronym)",
      "placeholder": "acronym"
    },
    {
      "id": "url-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "f-upload-limit"
      ],
      "prompt": "With no maximum size, the service is exposed to disk or memory exhaustion."
    }
  ]
};
