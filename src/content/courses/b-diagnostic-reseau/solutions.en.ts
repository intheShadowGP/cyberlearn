import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-diagnostic-reseau",
  "practice": {
    "enonce": {
      "blocks": [
        {
          "t": "p",
          "text": "Who, what, since when, from where, what still works, and what recent change."
        },
        {
          "t": "p",
          "text": "Ping the gateway (link and neighbourhood), resolve a name (DNS), TCP connection to an external service (path and filtering)."
        }
      ]
    },
    "etage": {
      "blocks": [
        {
          "t": "p",
          "text": "Start from successful tests to bound the area, then read the configuration handed to affected machines and compare it with a healthy one."
        }
      ]
    },
    "cas": {
      "blocks": [
        {
          "t": "p",
          "text": "Hypothesis: MTU reduced by the tunnel and ICMP messages filtered. Prediction: small packets pass, large unfragmentable ones fail."
        },
        {
          "t": "p",
          "text": "Test with `ping -M do -s`, reducing the size. Fix the tunnel interface MTU, or clamp the maximum segment size and let the needed ICMP messages through."
        }
      ]
    }
  }
};
