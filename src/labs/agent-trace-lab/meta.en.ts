import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "The trace of an agent that did too much",
  "context": "An internal assistant must summarise customer tickets. It has document search and an email sending tool. The execution trace shows an unexpected email. All content is fictitious.",
  "objective": "Identify the indirect injection and the controls that would have stopped it outside the model.",
  "steps": [
    "Follow each step: input, retrieved document, tool call.",
    "Find where the followed instruction comes from.",
    "Place the controls."
  ]
};
