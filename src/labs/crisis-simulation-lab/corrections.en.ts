import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "crisis-simulation-lab",
  "questions": {
    "crisim-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Isolating limits propagation without destroying traces useful to the investigation and recovery. Reinstalling at once erases evidence, waiting lets the attack progress.",
      "whyWrong": {
        "b": "Reinstalling without a copy destroys evidence and does not fix the cause.",
        "c": "Waiting lets the attack spread.",
        "d": "Paying is not a decision to take in the heat of the moment, nor a first-intention action."
      }
    },
    "crisim-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "A structured cell (decision-maker, coordination, technical, legal, communication) avoids contradictory orders and provides traceability useful for the lessons learned.",
      "whyWrong": {
        "b": "The crisis also concerns the business, legal and communication.",
        "c": "Management must on the contrary be informed and decide.",
        "d": "A decision-maker’s role is to decide in time."
      }
    },
    "crisim-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "A claim later disproved destroys trust and may engage liability. Communicate what is certain, name what is uncertain and announce the next milestone.",
      "whyWrong": {
        "b": "Reassuring with an unverified claim is risky if it is disproved.",
        "c": "Silence leaves room for rumors and leaks.",
        "d": "Naming a culprit without evidence is counterproductive and risky."
      }
    },
    "crisim-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "You restore in business priority order, from verified backups, after eradicating the cause. Restarting everything without checks exposes you to reinfection.",
      "whyWrong": {
        "d": "Restarting without checks exposes you to reinfection and a second outage."
      }
    },
    "crisim-q5": {
      "type": "open",
      "model": "This morning we detected a ransomware attack that is encrypting part of our servers. At this stage the investigation is ongoing: we do not yet know whether data was accessed or copied. We have isolated the affected systems, activated the crisis cell and informed the competent authorities. Please do not open suspicious attachments, do not switch a powered-off computer back on, and report any unusual behaviour to the dedicated number. Next update at 2 pm, or sooner if there is new information.",
      "criteria": [
        "The established facts are announced without unnecessary technical detail.",
        "The unknown is explicitly acknowledged, with no unverified promise.",
        "The measures taken are indicated.",
        "Clear instructions are given to employees.",
        "The next communication and a contact point are announced."
      ],
      "explanation": "A crisis message is factual, honest about uncertainty, actionable and dated."
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "A cyber crisis is won by **preparation** and by **the quality of decisions under uncertainty**: isolate without destroying evidence, structure the cell, assess without waiting for certainty, decide nothing alone on the ransom, restore by priority from verified backups."
    },
    {
      "t": "list",
      "items": [
        "**Communication**: established facts, unknowns, measures, instructions, next milestone.",
        "**Notification**: the deadline runs from awareness. Check the obligations applicable to your organization (GDPR, NIS2, sector).",
        "**RETEX**: concrete lessons, actions with an owner and a deadline.",
        "**Paying a ransom**: a collective, legally framed decision, never in the heat of the moment."
      ]
    },
    {
      "t": "callout",
      "kind": "info",
      "title": "Limits of the lab",
      "text": "Fictional scenario and simplified gauges. The message rubric relies on lexical criteria: it does not replace review by a competent person. Notification obligations must be verified in the official texts."
    }
  ]
};
