import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "m-crise-cyber-resilience",
  "practice": {
    "bascule-crise": {
      "blocks": [
        {
          "t": "p",
          "text": "**Crisis**: activity stopped (tills, warehouse), several servers encrypted, ransom demand, media pressure at 9:00, possible data leak."
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Activate the cell (crisis director, technical lead, communication, legal and data protection, business units).",
            "Contain: isolate segments, preserve evidence, do not power off without technical advice.",
            "Activate degraded modes in stores and the warehouse.",
            "Set a single spokesperson; cautious message to the journalist (“investigation under way”).",
            "Assess notification obligations and open the tracking grid.",
            "Inform the insurer and response providers according to the contract."
          ]
        },
        {
          "t": "p",
          "text": "**Channels**: tools outside the affected system (phones, independent messaging, offline directory), since email and the directory may be compromised."
        }
      ]
    },
    "ordre-reprise": {
      "blocks": [
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Identity directory, rebuilt on a clean base: everything depends on it.",
            "Point of sale and warehouse: immediate business impact, dependent on the directory.",
            "Email: coordination and communication, after cleaning.",
            "Accounting, then showcase website: more deferred impact."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Checks**: integrity and date of backups verified in an isolated environment, compromise analysis, functional tests, reinforced monitoring at return to service.",
            "**To renew**: passwords, secrets, keys, certificates and privileged accounts; service accounts."
          ]
        },
        {
          "t": "p",
          "text": "Do not restore a backup without verifying that it predates the compromise and is clean."
        }
      ]
    },
    "conception-exercice": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Objectives**: test the triggering of the cell and the cadence; test communication and notifications; test the trade-off between isolation and continuity."
          ]
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "A journalist asks whether customer data leaked.",
            "A critical supplier reports a similar anomaly.",
            "It is discovered that recent backups are encrypted.",
            "A key employee falls ill, relief must be organized."
          ]
        },
        {
          "t": "p",
          "text": "**Debrief**: hot debrief, observation grid (roles, decisions, delays, communication), action plan with owners and deadlines, follow-up in management review. The exercise remains fictional and acts on no real system."
        }
      ]
    },
    "labo-crise": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "A defensible decision states what was known at the time and what will be reviewed.",
            "Lessons-learned actions have an owner and a date."
          ]
        }
      ]
    }
  }
};
