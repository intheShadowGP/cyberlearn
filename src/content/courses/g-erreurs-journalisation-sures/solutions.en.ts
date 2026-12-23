import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "g-erreurs-journalisation-sures",
  "practice": {
    "relire": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Different messages, form logged with the password, exception returned to the user.",
            "Account enumeration, password leak, internal details revealed.",
            "Single message, log with identifier only, central handler with a reference."
          ]
        }
      ]
    },
    "tester": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Replace the service with a double raising ServiceIndisponible.",
            "False result, one log entry, no secret in it.",
            "A double not replying before the timeout must also lead to refusal."
          ]
        }
      ]
    },
    "labo-safe-errors": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Fail open, information leak, secret and injection in the log.",
            "The test forces an exception and expects a denial."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Who, what, when, from where and with what result, without passwords or tokens.",
            "Logs are centralised, write-protected and monitored."
          ]
        }
      ]
    }
  }
};
