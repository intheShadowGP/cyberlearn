import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "ci-pipeline-review-lab",
  "hints": [
    "`pull_request_target` runs in the context of the base repository.",
    "A contribution’s title is written by its author."
  ],
  "questions": [
    {
      "id": "cipl-q1",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "l-dso-ci"
      ],
      "prompt": "What is the most serious flaw of this workflow?",
      "options": [
        {
          "id": "a",
          "text": "It uses a hosted runner rather than an internal one"
        },
        {
          "id": "b",
          "text": "It runs tests after installing packages"
        },
        {
          "id": "c",
          "text": "It also triggers on every update of the contribution"
        },
        {
          "id": "d",
          "text": "It runs a stranger’s code with the repository secrets"
        }
      ]
    },
    {
      "id": "cipl-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "l-dso-ci"
      ],
      "prompt": "What does a crafted contribution title allow?",
      "options": [
        {
          "id": "a",
          "text": "Injecting commands into the `run` step"
        },
        {
          "id": "b",
          "text": "Rewriting the main branch history without rights"
        },
        {
          "id": "c",
          "text": "Bypassing encryption of secrets at rest"
        },
        {
          "id": "d",
          "text": "Renaming the base repository"
        }
      ]
    },
    {
      "id": "cipl-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "l-dso-supply"
      ],
      "prompt": "Referencing a third-party action by `@main` guarantees the executed code is the reviewed one."
    },
    {
      "id": "cipl-q4",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "l-dso-pipeline"
      ],
      "prompt": "Which fixes really reduce the risk?",
      "options": [
        {
          "id": "a",
          "text": "Rename the secret so it is less recognisable"
        },
        {
          "id": "b",
          "text": "Add a comment asking for caution"
        },
        {
          "id": "c",
          "text": "Test outside contributions with `pull_request`, without secrets"
        },
        {
          "id": "d",
          "text": "Limit `permissions` to the strict minimum per job"
        }
      ]
    },
    {
      "id": "cipl-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "l-dso-incident"
      ],
      "prompt": "A suspicious contribution already triggered the workflow. First measure?",
      "options": [
        {
          "id": "a",
          "text": "Close the contribution and wait for a possible report"
        },
        {
          "id": "b",
          "text": "Delete the workflow run history"
        },
        {
          "id": "c",
          "text": "Change the public project description"
        },
        {
          "id": "d",
          "text": "Revoke the publishing token and check published versions"
        }
      ]
    }
  ]
};
