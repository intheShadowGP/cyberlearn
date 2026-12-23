import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "g-git-securite",
  "practice": {
    "relire-diff": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Hard-coded token, concatenated query (injection) and no ownership check.",
            "Revoke the token immediately, then fix injection and authorisation before merging.",
            "Ask for a parameterised query filtered on the account, reading the token from the environment and a denial test."
          ]
        }
      ]
    },
    "regles-branche": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Merge through requests, one approval, required tests, no force push.",
            "Secrets in the platform, limited to the deploy step from the protected branch.",
            "Emergency: fix reviewed by a second person as soon as possible, exception recorded and reviewed afterwards."
          ]
        }
      ]
    },
    "labo-git-leak": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Revoke, look for usage, clean up, prevent.",
            "History rewriting never replaces revocation."
          ]
        }
      ]
    }
  }
};
