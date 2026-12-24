import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "API security: authorization, tokens and logic abuse",
  "summary": "Protect a programmatic interface: inventory its endpoints, check permissions object by object, validate tokens, bound consumption and detect abuse in logs.",
  "objectives": [
    "Build the endpoint inventory of an API from its contract and its traffic.",
    "Distinguish object-level, property-level and function-level authorization.",
    "Validate an access token without trusting it beyond what it proves.",
    "Choose rate and size limits that protect resources and sensitive business flows.",
    "Recognise object enumeration or logic abuse in logs."
  ],
  "prerequisiteKnowledge": [
    "HTTP requests and responses, status codes, headers",
    "Reading a JSON document"
  ],
  "skills": {
    "api-inventaire": "API inventory and contract",
    "api-autorisation": "API authorization checks",
    "api-jetons": "API authentication and tokens",
    "api-abus": "Limiting, validating and detecting abuse"
  }
};
