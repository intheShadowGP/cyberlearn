import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  scenarioId: 'soc-intrusion-ad',
  "mission": {
    "constraints": [
      "DC01 is a production domain controller: do not propose shutting it down without addressing service continuity.",
      "No evidence may be destroyed; every statement points to a source in the file."
    ],
    "deliverables": [
      "The incident timeline, with the source of each fact.",
      "The assessment: accounts and hosts affected, techniques observed, what remains to be confirmed.",
      "The containment plan in priority order, with the effect of each measure.",
      "A five-line message for management, without jargon."
    ],
    "rubric": [
      {
        "criterion": "The timeline is accurate and each fact is tied to its source.",
        "points": 30
      },
      {
        "criterion": "The scope separates what is proven from what is assumed.",
        "points": 25
      },
      {
        "criterion": "Containment is proportionate and preserves evidence.",
        "points": 30
      },
      {
        "criterion": "The management message is understandable and promises nothing unverified.",
        "points": 15
      }
    ]
  },
  dossier: [
    {
      t: 'callout',
      kind: 'legal',
      title: 'Fictional data',
      text: 'The organization, accounts, addresses and timestamps are invented for the exercise. The Windows event IDs and the log formats are real; the values are not.',
    },
    {
      t: 'p',
      text: 'Monday, 10 a.m. The EDR raises a high-severity alert on **DC01**, the domain controller. You open the three sources below to qualify the incident before acting. **Read them: the answers are there or can be deduced from them.**',
    },
    { t: 'h', text: 'Source 1 — EDR alert summary' },
    {
      t: 'table',
      head: ['Field', 'Value'],
      rows: [
        ['Host', 'DC01 (domain controller)'],
        ['Rule triggered', 'Abnormal authentication followed by a sensitive group change'],
        ['Accounts cited', '`m.petit`, `svc_backup`'],
        ['Associated host', 'PC-COMPTA-07 — address `10.0.8.44`'],
        ['Severity', 'High'],
      ],
    },
    { t: 'h', text: 'Source 2 — DC01 security log (extract)' },
    {
      t: 'code',
      lang: 'text',
      caption: 'Time · event ID · account · source · detail',
      code: [
        '08:01:03  4625  m.petit     10.0.8.44  Failure: bad password (0xC000006A), NTLM, type 3',
        '08:01:06  4625  m.petit     10.0.8.44  Failure: bad password (0xC000006A), NTLM, type 3',
        '08:01:09  4625  m.petit     10.0.8.44  Failure: bad password (0xC000006A), NTLM, type 3',
        '08:01:12  4625  m.petit     10.0.8.44  Failure: bad password (0xC000006A), NTLM, type 3',
        '08:02:05  4624  m.petit     10.0.8.44  Logon type 3 (network), NTLM',
        '08:14:02  4769  m.petit     10.0.8.44  Service ticket requested: MSSQLSvc/app01, encryption 0x17 (RC4-HMAC)',
        '08:14:06  4769  m.petit     10.0.8.44  Service ticket requested: HTTP/intra01, encryption 0x17 (RC4-HMAC)',
        '08:14:10  4769  m.petit     10.0.8.44  Service ticket requested: CIFS/fs02, encryption 0x17 (RC4-HMAC)',
        '09:41:07  4624  svc_backup  10.0.8.44  Logon type 3 (network), NTLM',
        '09:43:30  4728  svc_backup  DC01       Member added to the group “Domain Admins”: m.petit',
      ].join('\n'),
    },
    { t: 'h', text: 'Source 3 — Proxy server log (outbound traffic from PC-COMPTA-07)' },
    {
      t: 'table',
      head: ['Time', 'Source', 'Destination', 'Action', 'Bytes'],
      rows: [
        ['09:50:00', 'PC-COMPTA-07', '`cdn-sync.example.invalid`', 'POST /u', '812'],
        ['09:55:00', 'PC-COMPTA-07', '`cdn-sync.example.invalid`', 'POST /u', '804'],
        ['10:00:00', 'PC-COMPTA-07', '`cdn-sync.example.invalid`', 'POST /u', '819'],
      ],
    },
  ],
  questions: [
    {
      id: 'sc-ad-q1',
      type: 'short',
      difficulty: 1,
      skills: ['i-triage'],
      prompt: 'Which workstation (host name) matches the address `10.0.8.44`? (cross-check source 1 and source 2)',
      placeholder: 'e.g. WORKSTATION-NAME-00',
    },
    {
      id: 'sc-ad-q2',
      type: 'short',
      difficulty: 2,
      skills: ['d-ad-attacks'],
      prompt: 'According to source 2, which account added `m.petit` to the “Domain Admins” group (event 4728)?',
      placeholder: 'e.g. an account name',
    },
    {
      id: 'sc-ad-q3',
      type: 'single',
      difficulty: 3,
      skills: ['d-ad-attacks'],
      prompt: 'In source 2, the burst of `4769` service ticket requests with `0x17 (RC4-HMAC)` encryption is the signature of which technique?',
      options: [
        { id: 'a', text: 'Kerberoasting' },
        { id: 'b', text: 'Pass-the-hash, that is, reusing a stolen NTLM hash to authenticate without the password' },
        { id: 'c', text: 'Poisoning of the domain controller’s DNS cache' },
        { id: 'd', text: 'Normal password synchronization between domain controllers' },
      ],
    },
    {
      id: 'sc-ad-q4',
      type: 'truefalse',
      difficulty: 2,
      skills: ['d-ad-attacks'],
      prompt: 'Event `4728` (addition of `m.petit` to the “Domain Admins” group) is both a privilege escalation and a means of persistence in the domain.',
    },
    {
      id: 'sc-ad-q5',
      type: 'single',
      difficulty: 2,
      skills: ['i-triage'],
      prompt: 'In source 3, what most suggests beacon-type (C2) communication?',
      options: [
        { id: 'a', text: 'The regularity of the requests (every 5 minutes) and their near-constant size' },
        { id: 'b', text: 'The fact that the destination is a domain name and not a numeric IP address' },
        { id: 'c', text: 'The use of the HTTP POST method for the requests' },
        { id: 'd', text: 'The total volume of data, which is very low' },
      ],
    },
    {
      id: 'sc-ad-q6',
      type: 'multi',
      difficulty: 2,
      skills: ['i-ir'],
      prompt: 'At this stage of the qualification, which containment measures are appropriate? (several answers)',
      options: [
        { id: 'a', text: 'Isolate PC-COMPTA-07 from the network' },
        { id: 'b', text: 'Disable the accounts used by the attacker and remove `m.petit` from “Domain Admins”' },
        { id: 'c', text: 'Block the destination `cdn-sync.example.invalid` on the proxy server' },
        { id: 'd', text: 'Shut down DC01 immediately' },
      ],
    },
    {
      id: 'sc-ad-q7',
      type: 'single',
      difficulty: 2,
      skills: ['i-ir'],
      prompt: 'On PC-COMPTA-07, which course of action best preserves the evidence?',
      options: [
        { id: 'a', text: 'Isolate it from the network, then capture the RAM and the disk' },
        { id: 'b', text: 'Shut it down immediately to stop the attack as quickly as possible' },
        { id: 'c', text: 'Reinstall the operating system without waiting, to put it back into service quickly' },
        { id: 'd', text: 'Delete the suspicious files, then leave it in service' },
      ],
    },
  ],
};
