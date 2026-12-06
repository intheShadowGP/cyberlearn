import type { ActivityMetaText } from '../../types';

export const metaText: ActivityMetaText = {
  "title": "Approach exercise — Unexpected Modbus writes at a pumping station",
  "context": "You are the industrial security lead of a fictional organization (the utility “Marnel”). On a Tuesday at 8:15, a pumping station’s passive sensor reports writes on a controller. You have three sources to qualify the event, protect the process and decide on measures with operations. All data is fictional and synthetic.",
  "objective": "Follow the approach for an alert in an industrial environment: read a passive sensor’s alerts, link the event to a remote access, measure the potential impact on the process, then choose measures that favor safety and availability.",
  "steps": [
    "Read the file (sensor alerts, remote access log, zones and firewall).",
    "Answer the questions in order: each one builds on the reasoning of the previous one.",
    "The detailed correction and the debriefing are shown after submission (pass mark 70%)."
  ]
};
