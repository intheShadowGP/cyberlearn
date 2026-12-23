import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "h-rapport-remediation",
  "practice": {
    "reecrire": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Location, steps, evidence, impact and fix.",
            "Title, location, reproduction with a harmless demonstration value, result, impact, fix, verification.",
            "It depends on who can be targeted, what session could be stolen and page exposure."
          ]
        }
      ]
    },
    "prioriser": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "B, then far behind A and C.",
            "B exposes health data; A helps an attacker without opening anything; C has very limited impact on a static page.",
            "B, without waiting for report delivery."
          ]
        }
      ]
    },
    "labo-report-review": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Title, evidence, impact and fix all need rework.",
            "Minimise data and add a retest criterion."
          ]
        }
      ]
    }
  }
};
