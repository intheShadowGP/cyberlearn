import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Reading PowerShell script blocks",
  "context": "Script block logging (event 4104) is enabled on an accountant’s workstation. An alert flags an unusual execution at 22:41. Commands are truncated and domains are fictitious.",
  "objective": "Tell a legitimate admin script apart from a download, execute, persist chain.",
  "steps": [
    "Sort the blocks by account and time.",
    "Describe what each block does without running it.",
    "Decide on the first action."
  ]
};
