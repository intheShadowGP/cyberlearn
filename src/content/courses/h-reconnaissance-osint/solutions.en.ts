import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "h-reconnaissance-osint",
  "practice": {
    "classer": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Passive: certificate log and job advert; active: scan; trying a password: unauthorised authentication.",
            "Only the scan and the attempt send traffic to the target.",
            "Written approval covering the scan, ranges and hours."
          ]
        }
      ]
    },
    "recouper": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Low: single, old source.",
            "Compare with current DNS and ask the address owner.",
            "“According to a source dated [date], to be confirmed” until corroborated."
          ]
        }
      ]
    }
  }
};
