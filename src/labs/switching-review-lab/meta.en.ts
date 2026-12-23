import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Reviewing an access switch",
  "context": "Before an office floor goes live, you review an access switch configuration and its MAC address table. The syntax is a simplified Cisco IOS-like one.",
  "objective": "Spot the settings that open a layer 2 door and propose a fix for each.",
  "steps": [
    "Read each interface and deduce its role.",
    "Look for ports that can negotiate a trunk or accept a switch.",
    "Cross-check with the MAC table."
  ]
};
