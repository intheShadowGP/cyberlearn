import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "h-rep-q1",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-structure"
    ],
    "p": "Who is a report’s executive summary primarily for?",
    "o": [
      "Decision makers who set priorities",
      "The developer who will write the fix",
      "Automated scanning tools",
      "End customers of the tested site"
    ],
    "e": "It explains the risk and expected decisions without technical depth.",
    "w": {
      "1": "The technical detail is meant for them.",
      "2": "A tool decides nothing.",
      "3": "The report is confidential and internal."
    }
  },
  {
    "id": "h-rep-q2",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-structure"
    ],
    "p": "No finding on a system excluded from scope proves it is secure.",
    "v": false,
    "e": "It was not examined: the report must say so clearly to avoid false assurance."
  },
  {
    "id": "h-rep-q3",
    "t": "multi",
    "d": 2,
    "s": [
      "h-rep-structure"
    ],
    "p": "What should the scope and method part state? (several answers)",
    "o": [
      "The systems tested",
      "The engagement dates",
      "The limitations met",
      "The tester’s salary",
      "The weather during the test"
    ],
    "k": 3,
    "e": "These say what the results are worth and how far they reach.",
    "w": {
      "3": "Information with no bearing on result coverage.",
      "4": "Of no use to the reader."
    }
  },
  {
    "id": "h-rep-q4",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-structure"
    ],
    "p": "What belongs in the appendices?",
    "o": [
      "Bulky details and actions to undo",
      "The main conclusion intended for management",
      "Only the critical flaws found",
      "The testers’ employment contracts"
    ],
    "e": "The body stays readable; reference material is available separately.",
    "w": {
      "1": "It belongs at the beginning.",
      "2": "Critical findings are highlighted.",
      "3": "That document has no place there."
    }
  },
  {
    "id": "h-rep-q5",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-structure"
    ],
    "p": "What authorises a penetration test?",
    "o": [
      "A written agreement from the owner",
      "The tester’s sincere curiosity about the site",
      "The site being public",
      "A high CVSS score"
    ],
    "e": "Without written authorisation and a defined scope, the test is illegal.",
    "w": {
      "1": "It grants no right.",
      "2": "Public does not mean testable.",
      "3": "A score describes a flaw, not a right."
    }
  },
  {
    "id": "h-rep-q6",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-finding"
    ],
    "p": "What makes a finding verifiable?",
    "o": [
      "Reproduction steps and evidence",
      "A long theoretical reminder about the flaw",
      "Only the name of the tool used",
      "A maximum severity rating"
    ],
    "e": "Another person can redo the steps and observe the same result.",
    "w": {
      "1": "Theory does not show the site is affected.",
      "2": "A tool can be wrong.",
      "3": "A rating provides no evidence."
    }
  },
  {
    "id": "h-rep-q7",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "A screenshot shows a real user’s password. What should be done?",
    "o": [
      "Mask it and report the exposure",
      "Publish it as it is to convince management",
      "Use it for further tests",
      "Email it to the team"
    ],
    "e": "Evidence shows the flaw without reproducing the data; the account must be protected.",
    "w": {
      "1": "That would worsen the leak.",
      "2": "Out of scope and intrusive.",
      "3": "The secret would spread further."
    }
  },
  {
    "id": "h-rep-q8",
    "t": "multi",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "Which elements belong in a complete finding? (several answers)",
    "o": [
      "The location",
      "The impact",
      "The proposed fix",
      "The tester’s biography",
      "The price of the tools"
    ],
    "k": 3,
    "e": "Where, what results and how to fix make the finding actionable.",
    "w": {
      "3": "Does not help fix anything.",
      "4": "No effect on handling."
    }
  },
  {
    "id": "h-rep-q9",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "Pasting scanner output is enough to establish a finding.",
    "v": false,
    "e": "Output may be a false positive: verify and explain real impact."
  },
  {
    "id": "h-rep-q10",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "How much data should be extracted to demonstrate improper database access?",
    "o": [
      "The minimum that proves access",
      "The whole database with all of its tables",
      "All passwords",
      "The executives’ records"
    ],
    "e": "Demonstrating does not require copying: limit people’s exposure.",
    "w": {
      "1": "That would create a leak.",
      "2": "Disproportionate and dangerous collection.",
      "3": "No reason to target people."
    }
  },
  {
    "id": "h-rep-q11",
    "t": "short",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "What do you call a tool result reporting a flaw that does not exist? (two words)",
    "a": [
      "false positive",
      "a false positive"
    ],
    "e": "A false positive must be ruled out by manual verification before reporting."
  },
  {
    "id": "h-rep-q12",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-severity"
    ],
    "p": "What does the CVSS base score measure?",
    "o": [
      "The intrinsic properties of the flaw",
      "The revenue that the flaw puts under threat",
      "The time the tester spent",
      "The team’s skill"
    ],
    "e": "It ignores the organisation’s particular context, which must be added.",
    "w": {
      "1": "The score knows nothing of your finances.",
      "2": "Duration is not part of it.",
      "3": "It judges nobody."
    }
  },
  {
    "id": "h-rep-q13",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-severity"
    ],
    "p": "Two moderate weaknesses together may allow full access.",
    "v": true,
    "e": "The chain must be described, since rating them separately underestimates the risk."
  },
  {
    "id": "h-rep-q14",
    "t": "single",
    "d": 3,
    "s": [
      "h-rep-severity"
    ],
    "p": "Two flaws share a score; one is on a public page with health data, the other on an internal tool with no data. What to do?",
    "o": [
      "Prioritise the first and say why",
      "Handle them in order of discovery",
      "Handle the internal one as it is hidden",
      "Wait for the score to change"
    ],
    "e": "Exposure and data sensitivity raise real impact. Write that reason next to the rating.",
    "w": {
      "1": "Discovery date measures no risk.",
      "2": "Being hidden does not make it worse.",
      "3": "The base score will not move."
    }
  },
  {
    "id": "h-rep-q15",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-severity"
    ],
    "p": "During the test you find traces of a real intruder. What do you do?",
    "o": [
      "Alert the agreed contact at once",
      "Quietly add it at the end of the report",
      "Chase the intruder yourself",
      "Erase the traces to be safe"
    ],
    "e": "The organisation must be able to react and preserve evidence immediately.",
    "w": {
      "1": "The intrusion would continue for days.",
      "2": "That is outside your mandate and risky.",
      "3": "Evidence would be destroyed."
    }
  },
  {
    "id": "h-rep-q16",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-severity"
    ],
    "p": "On what scale is a CVSS score expressed?",
    "o": [
      "From 0 to 10",
      "From 1 to 5",
      "From 0 to 100",
      "From A to F"
    ],
    "e": "The score runs from 0 to 10 with associated qualitative levels.",
    "w": {
      "1": "That five-step scale belongs to other grids.",
      "2": "The scale is ten times shorter.",
      "3": "CVSS uses no letters."
    }
  },
  {
    "id": "h-rep-q17",
    "t": "short",
    "d": 1,
    "s": [
      "h-rep-severity"
    ],
    "p": "Which acronym names the vulnerability scoring system maintained by FIRST?",
    "a": [
      "CVSS"
    ],
    "e": "CVSS, the Common Vulnerability Scoring System, gives a common severity language."
  },
  {
    "id": "h-rep-q18",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-fix"
    ],
    "p": "Which recommendation is actionable?",
    "o": [
      "Check invoice ownership on the server",
      "Strengthen the overall security of the site",
      "Be more careful in future",
      "Buy a protection product"
    ],
    "e": "It says what to change, where, and can be verified. A developer must be able to act without calling the tester back.",
    "w": {
      "1": "Nobody knows what to do.",
      "2": "No verifiable action.",
      "3": "That does not treat the cause."
    }
  },
  {
    "id": "h-rep-q19",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-fix"
    ],
    "p": "The same authorisation flaw appears on ten pages. What to recommend?",
    "o": [
      "A shared check treating the cause",
      "Ten patches with no link between them",
      "Deleting the ten pages",
      "Hiding the links in the menu"
    ],
    "e": "A central mechanism stops the eleventh page repeating the mistake.",
    "w": {
      "1": "The cause would remain and recur.",
      "2": "The service would be lost.",
      "3": "The address remains reachable."
    }
  },
  {
    "id": "h-rep-q20",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-fix"
    ],
    "p": "The full fix will take a year. What should be proposed?",
    "o": [
      "A compensating measure right away",
      "Change nothing during that whole year",
      "Remove the finding from the report",
      "Lower the score while waiting"
    ],
    "e": "It reduces risk meanwhile: access restriction, filtering, monitoring.",
    "w": {
      "1": "The risk would remain whole.",
      "2": "The problem does not vanish.",
      "3": "The score describes the flaw, not the schedule."
    }
  },
  {
    "id": "h-rep-q21",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-rep-fix"
    ],
    "p": "A good recommendation states how to check it was applied.",
    "v": true,
    "e": "Verification enables retesting and avoids cosmetic fixes. It also gives a criterion for closing the ticket."
  },
  {
    "id": "h-rep-q22",
    "t": "short",
    "d": 2,
    "s": [
      "h-rep-fix"
    ],
    "p": "What do you call the underlying reason for a flaw? (two words)",
    "a": [
      "root cause",
      "the root cause"
    ],
    "e": "Fixing the root cause prevents the same defect reappearing elsewhere."
  },
  {
    "id": "h-rep-q23",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-follow"
    ],
    "p": "What is a retest?",
    "o": [
      "A check performed after the fix",
      "A second report identical to the first",
      "An attack on the tester",
      "A test without authorisation"
    ],
    "e": "Replay the steps and variants to confirm the flaw is gone. It conditions closing the finding.",
    "w": {
      "1": "It would verify nothing.",
      "2": "Nobody targets the tester during a retest.",
      "3": "It still requires authorisation."
    }
  },
  {
    "id": "h-rep-q24",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "A ticket marked “done” proves the flaw is fixed.",
    "v": false,
    "e": "The fix may be incomplete or not deployed: only a retest shows it."
  },
  {
    "id": "h-rep-q25",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "What is needed to accept a risk properly?",
    "o": [
      "An owner, a reason and a review date",
      "A verbal agreement between two developers",
      "Deleting the finding from the report",
      "A few weeks of silence"
    ],
    "e": "Acceptance is a recorded decision, taken at the right level and limited in time.",
    "w": {
      "1": "Nothing would be recorded or owned.",
      "2": "The risk would be hidden.",
      "3": "Saying nothing is not deciding."
    }
  },
  {
    "id": "h-rep-q26",
    "t": "multi",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "What should each finding carry in tracking? (several answers)",
    "o": [
      "An owner",
      "A due date",
      "A progress status",
      "The time spent testing",
      "A marketing slogan"
    ],
    "k": 3,
    "e": "Without owner or date, a finding does not move. The tracking table then becomes readable by all.",
    "w": {
      "3": "It does not help track the fix.",
      "4": "Helps track nothing."
    }
  },
  {
    "id": "h-rep-q27",
    "t": "single",
    "d": 3,
    "s": [
      "h-rep-follow"
    ],
    "p": "The retest no longer reproduces the exact attack but a variant still works. Conclusion?",
    "o": [
      "The flaw remains open",
      "The flaw is fully fixed",
      "The initial report was wrong",
      "The score must drop to zero"
    ],
    "e": "The fix targeted the example, not the cause: keep the finding open with the variant.",
    "w": {
      "1": "The variant proves otherwise.",
      "2": "It was right, the fix is incomplete.",
      "3": "The risk still exists."
    }
  },
  {
    "id": "h-rep-q28",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "What to do with test accounts created during the engagement?",
    "o": [
      "List them and confirm their removal",
      "Keep them active for the next time",
      "Give them to another client",
      "Forget them in the application"
    ],
    "e": "Anything added by the test is a potential door that must be closed.",
    "w": {
      "1": "They would become orphan accounts.",
      "2": "That makes no sense and would be serious.",
      "3": "That is exactly the mistake to avoid."
    }
  },
  {
    "id": "h-rep-q29",
    "t": "open",
    "d": 2,
    "s": [
      "h-rep-finding",
      "h-rep-severity"
    ],
    "p": "Draft the structure of a finding for a page showing another user’s data, and justify its priority.",
    "m": "Clear title, location, steps with two test accounts, observed result, masked evidence, confidentiality impact, server-side fix, verification; high priority because data is personal and exploitation simple.",
    "c": [
      "Reproducible steps and protected evidence",
      "Impact and priority justified by context",
      "Verifiable fix"
    ],
    "e": "The reader must be able to reproduce, understand the stakes and fix."
  },
  {
    "id": "h-rep-q30",
    "t": "open",
    "d": 3,
    "s": [
      "h-rep-fix",
      "h-rep-follow"
    ],
    "p": "Management refuses to fix an important flaw for lack of budget. How do you respond?",
    "m": "Explain the impact in business terms, propose compensating measures and a staged plan, request written acceptance by the accountable person with a review date, without dramatising or hiding the finding.",
    "c": [
      "Presents the risk in understandable terms",
      "Proposes an interim measure",
      "Obtains recorded, dated acceptance"
    ],
    "e": "The decision belongs to the organisation, but it must be informed and recorded."
  },
  {
    "id": "h-rep-q31",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-structure",
      "h-rep-finding"
    ],
    "p": "Why protect the report itself?",
    "o": [
      "It describes how to exploit the flaws",
      "It contains the full source code of the site",
      "It replaces backups",
      "It encrypts the servers"
    ],
    "e": "In the wrong hands it is a manual: limit distribution and encrypt exchanges.",
    "w": {
      "1": "It need not to be sensitive.",
      "2": "A report backs up nothing.",
      "3": "A document does nothing to servers."
    }
  },
  {
    "id": "h-rep-q32",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-severity",
      "h-rep-follow"
    ],
    "p": "Fix deadlines should be set with the organisation according to priority.",
    "v": true,
    "e": "Deadlines decided together are realistic and owned by those who fix."
  },
  {
    "id": "h-rep-q33",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-rep-fix",
      "h-rep-structure"
    ],
    "p": "Recommending “strengthen security” is enough if the flaw is well described.",
    "v": false,
    "e": "The recommendation must say what to change and how to check it."
  },
  {
    "id": "h-rep-q34",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-finding",
      "h-rep-structure"
    ],
    "p": "Which finding title is the most useful?",
    "o": [
      "A customer can read another’s invoice",
      "Problem number seven on the list of findings",
      "Vulnerability detected",
      "Security to be reviewed"
    ],
    "e": "The title says in one sentence what is possible and for whom. Management must understand just by reading it.",
    "w": {
      "1": "It tells the reader nothing.",
      "2": "Any finding could bear it.",
      "3": "Too vague to act on."
    }
  },
  {
    "id": "h-rep-q35",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-structure"
    ],
    "p": "Why send a draft to the technical team?",
    "o": [
      "To correct errors before the final version",
      "Getting the awkward findings removed from the report",
      "To avoid holding a debrief",
      "To obtain permission to test"
    ],
    "e": "The team points out misunderstood context; the tester stays responsible for conclusions.",
    "w": {
      "1": "A verified finding is not removed for comfort.",
      "2": "The meeting remains useful after the draft.",
      "3": "Permission comes before testing."
    }
  },
  {
    "id": "h-rep-q36",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-finding",
      "h-rep-structure"
    ],
    "p": "Which wording suits a finding?",
    "o": [
      "The authorisation check is missing",
      "The developer did a bad job",
      "The team understands nothing here",
      "This mistake is unforgivable"
    ],
    "e": "A finding describes a system and behaviour without judging people.",
    "w": {
      "1": "Targeting a person blocks the fix.",
      "2": "A sweeping judgement suggests no action.",
      "3": "Emotion replaces facts."
    }
  },
  {
    "id": "h-rep-q37",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-structure"
    ],
    "p": "Mentioning defences that held up is useless in a report.",
    "v": false,
    "e": "It situates the risk and avoids undoing a measure that works."
  },
  {
    "id": "h-rep-q38",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-structure",
      "h-rep-severity"
    ],
    "p": "How should a debrief usefully end?",
    "o": [
      "With dated, assigned next steps",
      "With an even more spectacular demonstration",
      "By reading all the appendices",
      "By saying nothing about priorities"
    ],
    "e": "The meeting must produce decisions that someone can then track and check.",
    "w": {
      "1": "A show leads to no fix.",
      "2": "Appendices are consulted, not read aloud.",
      "3": "Without priorities nothing moves."
    }
  },
  {
    "id": "h-rep-q39",
    "t": "single",
    "d": 3,
    "s": [
      "h-rep-severity",
      "h-rep-fix"
    ],
    "p": "A critical flaw is confirmed and the fix needs two weeks. What do you propose at the debrief?",
    "o": [
      "Close the affected function meanwhile",
      "Simply wait for the next yearly audit",
      "Delete the whole website",
      "Keep quiet until the fix"
    ],
    "e": "The immediate measure reduces exposure while the underlying fix is developed.",
    "w": {
      "1": "Data would stay exposed for long.",
      "2": "The reaction would be out of proportion.",
      "3": "Decision makers must be informed."
    }
  },
  {
    "id": "h-rep-q40",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-rep-finding"
    ],
    "p": "Dated evidence helps understand when the behaviour was observed.",
    "v": true,
    "e": "Systems keep changing: the date ties the evidence to one precise version."
  },
  {
    "id": "h-rep-q41",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "When should an accepted risk be reviewed?",
    "o": [
      "On the planned date or if context changes",
      "Never, because the decision taken is final",
      "Only after a data leak",
      "When the tester changes employer"
    ],
    "e": "Exposure, threat or usage evolve and may make acceptance untenable.",
    "w": {
      "1": "An acceptance is limited in time.",
      "2": "That would be too late to act.",
      "3": "The tester’s career does not change the risk."
    }
  },
  {
    "id": "h-rep-q42",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-fix",
      "h-rep-follow"
    ],
    "p": "How can you tell whether remediation improves across engagements?",
    "o": [
      "Track findings that keep coming back",
      "Count the total number of report pages",
      "Compare the fonts used",
      "Measure meeting length"
    ],
    "e": "A recurring defect shows that cases are fixed, not their cause.",
    "w": {
      "1": "Thickness says nothing about fixes.",
      "2": "Presentation is not a result.",
      "3": "Meeting time measures nothing here."
    }
  }
];
