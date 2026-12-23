import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "i-siem-correlation",
  "practice": {
    "lire-evenements": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Password guessed, VPN login, privilege escalation then a large data transfer out.",
            "Repeated failures followed by a success at 02:14.",
            "Suspend the account and its sessions, revert the group addition, preserve logs and trigger the incident procedure."
          ]
        }
      ]
    },
    "regle-silence": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Alert if no event is received from this source during the window.",
            "Fifteen minutes, high priority, since the source is critical.",
            "Stopped agent, network, expired transport certificate, full disk or deliberate disabling."
          ]
        }
      ]
    },
    "labo-siem-tuning": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Current precision: 1/6.",
            "Failures then success from outside; one source towards many accounts."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Silence may come from a broken source or renamed field, not absence of attack.",
            "A regular test proves the chain works."
          ]
        }
      ]
    }
  }
};
