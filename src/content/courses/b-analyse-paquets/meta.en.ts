import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Packet analysis: reading a capture with tcpdump and Wireshark",
  "summary": "Capture in the right place, filter, follow a conversation and recognise in a capture the most common faults and suspicious behaviours.",
  "objectives": [
    "Choose a capture point and understand what it lets you see.",
    "Write capture filters and display filters.",
    "Follow the opening, progress and closing of a TCP connection.",
    "Interpret DNS exchanges and the metadata of an encrypted flow.",
    "Handle a capture while respecting confidentiality and the law."
  ],
  "prerequisiteKnowledge": [
    "OSI and TCP/IP models, IP addresses and ports"
  ],
  "skills": {
    "b-pkt-capture": "Capture point and method",
    "b-pkt-filter": "Capture and display filters",
    "b-pkt-tcp": "Reading TCP connections",
    "b-pkt-proto": "DNS and encrypted flows",
    "b-pkt-ethics": "Confidentiality and legal framework"
  }
};
