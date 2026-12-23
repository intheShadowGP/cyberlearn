import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Securing file uploads",
  "summary": "Accept files without opening a door: validate the type, rename, store outside the web root, limit size, inspect content and serve files carefully.",
  "objectives": [
    "List the risks of an upload feature.",
    "Validate a file on the server with several checks.",
    "Store and name files safely.",
    "Serve files without them running in the browser.",
    "Control access, size and retention."
  ],
  "prerequisiteKnowledge": [
    "Basics of HTTP and web applications"
  ],
  "skills": {
    "f-upload-risk": "Risks",
    "f-upload-validate": "Validation",
    "f-upload-store": "Storage and naming",
    "f-upload-serve": "Serving and access",
    "f-upload-limit": "Limits and inspection"
  }
};
