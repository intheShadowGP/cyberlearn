import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "j-forensique-windows",
  "lesson": {
    "intro": "After an incident precise questions arise: what happened, when, through which account, and what was touched? The answer lies in traces the system leaves in order to work, not for the investigator. This course presents the main ones and above all their limits. Practise on lab images and never examine a device without authorisation.",
    "sections": [
      {
        "id": "preserver",
        "title": "Preserve before analysing",
        "blocks": [
          {
            "t": "p",
            "text": "Data does not live equally long. **Memory**, connections and processes vanish at shutdown; disk persists. So collect from the most volatile to the most stable, deciding with the incident lead before powering off or isolating."
          },
          {
            "t": "def",
            "term": "Order of volatility",
            "text": "A ranking of sources by how fast their content is lost, guiding the order of collection."
          },
          {
            "t": "p",
            "text": "Work on a **copy**, never the original. A hash, for instance SHA-256, computed at acquisition and again later, shows the copy has not changed."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-FileHash .\\poste01.E01 -Algorithm SHA256",
            "caption": "Compute an image hash"
          },
          {
            "t": "def",
            "term": "Chain of custody",
            "text": "A record of who held an item, when, where and what was done with it."
          },
          {
            "t": "p",
            "text": "Every tool run on a live machine alters it slightly. That is no reason to do nothing, but it must be **recorded**: what, at what time, by whom."
          }
        ]
      },
      {
        "id": "journaux",
        "title": "Event logs",
        "blocks": [
          {
            "t": "p",
            "text": "The **Security** log records, depending on audit policy, sign-ins and sensitive actions. The **System** log covers services, and specialised logs cover PowerShell, scheduled tasks or Remote Desktop."
          },
          {
            "t": "table",
            "caption": "Common event identifiers",
            "head": [
              "ID",
              "Meaning"
            ],
            "rows": [
              [
                "4624",
                "Successful logon"
              ],
              [
                "4625",
                "Failed logon"
              ],
              [
                "4688",
                "Process creation"
              ],
              [
                "4720",
                "User account creation"
              ],
              [
                "7045",
                "Service installation (System log)"
              ],
              [
                "1102",
                "Security log cleared"
              ]
            ]
          },
          {
            "t": "p",
            "text": "For a logon the **type** matters: 2 at the keyboard, 3 over the network, 10 by Remote Desktop. A type 10 4624 at three in the morning does not mean what a keyboard logon at nine does."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Absence proves nothing",
            "text": "An event is missing if auditing was off, if the log rolled over or was cleared."
          }
        ]
      },
      {
        "id": "execution",
        "title": "Execution and persistence",
        "blocks": [
          {
            "t": "p",
            "text": "Several artefacts suggest a program ran: **Prefetch** files, mostly on workstations, with run count and dates; **Amcache** and **Shimcache**, listing files the system came across; event 4688 or Sysmon if configured."
          },
          {
            "t": "p",
            "text": "They do not all say the same. A Shimcache entry shows the system **knew** of the file, not necessarily that it ran it. Seek agreement across several sources before asserting execution."
          },
          {
            "t": "def",
            "term": "Persistence",
            "text": "A mechanism letting a program come back after a reboot or a new session."
          },
          {
            "t": "list",
            "items": [
              "`Run` and `RunOnce` registry keys.",
              "Installed services and scheduled tasks.",
              "Startup folders.",
              "WMI subscriptions."
            ]
          }
        ]
      },
      {
        "id": "chronologie",
        "title": "Build a timeline",
        "blocks": [
          {
            "t": "p",
            "text": "A timeline lines up events from different sources in the **same time zone**, preferably UTC, noting the source of each. Gaps and contradictions are information."
          },
          {
            "t": "p",
            "text": "On NTFS each file has creation, modification, access and metadata change times, recorded in two places of the **MFT**. A tool may forge some of these; a mismatch between the two sets is a clue to examine."
          },
          {
            "t": "def",
            "term": "MFT",
            "text": "The NTFS master file table, describing every file and folder on the volume."
          },
          {
            "t": "p",
            "text": "Access time is not always updated, and copying or extracting an archive transforms dates. Reading a date requires knowing which action changes it."
          }
        ]
      },
      {
        "id": "conclure",
        "title": "Conclude without over-reading",
        "blocks": [
          {
            "t": "p",
            "text": "An account used is not a person identified: it may have been stolen. Write “account X opened a session”, not “Mr X did”. Separate **observed facts**, **inferences** and **hypotheses**, with a confidence level."
          },
          {
            "t": "p",
            "text": "Also look for what would contradict your scenario. A conclusion never put to the test is only a first impression."
          },
          {
            "t": "example",
            "title": "A short timeline",
            "blocks": [
              {
                "t": "p",
                "text": "08:02 UTC, repeated 4625 on account `svc_sauvegarde`; 08:05, type 10 4624 from an internal address; 08:07, 7045 unknown service installed; 08:09, Prefetch of an archiving tool; 08:30, large transfer seen by the proxy. Theft then exfiltration is plausible; what was transferred remains to be established."
              }
            ]
          },
          {
            "t": "p",
            "text": "The report must let another analyst retrace the path: sources, tools and versions, hashes, filters used."
          }
        ]
      },
      {
        "id": "collecter",
        "title": "Organising collection and inquiry",
        "blocks": [
          {
            "t": "p",
            "text": "Before digging, write down the **questions** the inquiry must answer: how did the intruder get in, which accounts were used, did data leave? They steer collection and prevent getting lost in millions of irrelevant entries."
          },
          {
            "t": "p",
            "text": "You often start from a **pivot event**, for instance the detection of a file, then look at what happened minutes before and after. Each discovery gives a new pivot: an account, an address, a file name, then searched on other machines."
          },
          {
            "t": "def",
            "term": "Pivot event",
            "text": "A known, dated item from which the search widens."
          },
          {
            "t": "p",
            "text": "A **targeted** collection gathers in minutes the logs, registry hives and execution artefacts of many machines. A full disk image takes more time and space but can recover deleted items. The choice depends on severity, deadline and possible legal follow-up."
          },
          {
            "t": "p",
            "text": "Protect what you gathered. A collection holds in-memory passwords, mail and personal documents: limited access, encrypted storage, defined retention and recorded destruction. Only examine what the mission requires."
          }
        ]
      },
      {
        "id": "artefacts-execution",
        "title": "Reading execution artefacts without confusing them",
        "blocks": [
          {
            "t": "p",
            "text": "Several artefacts talk about programs but do not prove the same thing. A **Prefetch** file is created at launch and keeps a name, a path hash, a run counter and execution dates; it may be disabled, notably on servers. **Amcache** and **ShimCache** record information on executables the system has encountered, without their presence being enough to establish execution."
          },
          {
            "t": "def",
            "term": "Artefact",
            "text": "a trace left by the system or an application, interpreted according to the conditions under which it is produced."
          },
          {
            "t": "p",
            "text": "Interpretation depends on the Windows version and configuration. Before writing “the program was executed”, look for two independent traces, for example a Prefetch file and a process creation event. Event 4688 only exists if the matching audit is enabled, and the command line requires an extra setting; Sysmon, if deployed, records these creations in more detail."
          }
        ]
      },
      {
        "id": "persistance-emplacements",
        "title": "Persistence locations to check",
        "blocks": [
          {
            "t": "p",
            "text": "An attacker wants to survive a reboot. The most common locations are the `Run` and `RunOnce` registry keys, services, scheduled tasks, the startup folder and WMI subscriptions. None is suspicious in itself: most serve legitimate software."
          },
          {
            "t": "p",
            "text": "What draws attention is the combination: a user-writable path, a name imitating a system component, a creation date close to the incident, no signature, an unknown publisher. Compare with a reference workstation of the same build, which removes noise quickly."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-ScheduledTask | Where-Object State -ne 'Disabled' | Select-Object TaskPath, TaskName\nGet-CimInstance Win32_Service | Where-Object PathName -notmatch 'System32' | Select-Object Name, PathName, StartMode\nGet-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run'"
          },
          {
            "t": "p",
            "text": "Run these commands on a test machine or as part of a decided collection: any action on the examined system changes traces and must be recorded."
          },
          {"t":"p","text":"Also record the locations checked with no result: they are part of the conclusion and avoid suggesting everything was examined when only a few places were."},
          {"t":"p","text":"One persistence found often calls for a second: do not stop at the first."}
        ]
      },
      {
        "id": "anti-forensique",
        "title": "Erased traces, clocks and traps",
        "blocks": [
          {
            "t": "p",
            "text": "The absence of a trace is ambiguous information. A cleared security log produces event 1102, but logs may also have been overwritten by rotation, or never configured. Check the oldest available entry before stating that nothing happened."
          },
          {
            "t": "p",
            "text": "NTFS timestamps can be altered by a tool. A file whose creation date looks very old while it appears in a recent folder deserves a comparison between the `$STANDARD_INFORMATION` and `$FILE_NAME` attributes of the file table, without concluding from that gap alone, since normal operations produce it too."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Method",
            "text": "convert all times to UTC, note the machine’s clock drift, and keep for every timeline line the artefact that justifies it."
          }
        ]
      },
      {
        "id": "triage-rapide",
        "title": "Triaging before deep analysis",
        "blocks": [
          {
            "t": "p",
            "text": "When several workstations are suspect, imaging every disk is not always possible in time. A **triage** collects a targeted subset: event logs, registry hives, Prefetch, file table, browser histories, scheduled tasks, and if possible RAM before any shutdown."
          },
          {
            "t": "def",
            "term": "Order of volatility",
            "text": "collection starting with the data that vanishes fastest, memory and connections before disk."
          },
          {
            "t": "p",
            "text": "Triage answers precise questions: did this workstation run the same file, contact the same server, use the same account? Indicators found on the first machine serve as the reading grid for the others. A workstation without indicators is not declared clean: it is declared free of the indicators searched for, which is different."
          },
          {
            "t": "p",
            "text": "Each collection is recorded with the tool, its version, the time, the operator and the hash of the files produced, so it remains usable if the matter leads to disciplinary or legal action."
          },
          {"t":"p","text":"Automate collection with a proven script, tested beforehand on a reference machine: improvising during the incident leads to forgotten sources or writes on the examined disk. Provide an encrypted destination medium, large enough, and a signed handover sheet at each custody transfer. Central logs must be exported in parallel."},
          {"t":"p","text":"Decide from the outset who may shut down or isolate a workstation, since shutting down destroys memory and isolating too late lets activity continue. The decision depends on the current risk and must be recorded with its author and time."},
          {"t":"p","text":"Protect the collection itself: it holds passwords, messages and personal data. Limit access to the investigators, encrypt the media and set a deletion date compatible with the retention duties applying to the case."},
          {"t":"p","text":"Hash each collected file and record it immediately, to show later that nothing changed."}
        ]
      }
    ],
    "useCases": [
      "Build the timeline of an abnormal logon.",
      "Search for persistence mechanisms after an infection.",
      "Preserve a computer before handing it to a specialist."
    ],
    "commonMistakes": [
      "Analysing the original instead of a copy.",
      "Asserting execution from a single artefact.",
      "Mixing time zones.",
      "Confusing an account with a person."
    ],
    "bestPractices": [
      "Record every action and compute hashes.",
      "Collect volatile data first when decided.",
      "Cross several sources.",
      "Write limits and confidence level."
    ],
    "keyPoints": [
      "Preserve before analysing.",
      "The logon type changes the meaning of a 4624.",
      "Knowing a file is not running it.",
      "One time reference for the timeline.",
      "Conclusions follow the evidence."
    ]
  },
  "practice": [
    {
      "id": "lire",
      "kind": "analysis",
      "title": "Interpret events",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "02:11 4625 x23 compte=admin type=3\n02:14 4624 compte=admin type=3\n02:16 4720 nouveau compte=support2\n02:17 1102 journal de sécurité effacé"
        }
      ],
      "steps": [
        "Describe what probably happened.",
        "State what remains unknown.",
        "Propose other sources."
      ]
    },
    {
      "id": "preserver",
      "kind": "scenario",
      "title": "A computer still on",
      "context": [
        {
          "t": "p",
          "text": "A computer shows signs of intrusion and is still on."
        }
      ],
      "steps": [
        "What must be decided before acting?",
        "What to collect first?",
        "What to record?"
      ]
    },
      {
        "id": "labo-windows-triage",
        "kind": "analysis",
        "title": "Timeline of a Windows workstation",
        "labId": "windows-triage-lab",
        "context": [
          {
            "t": "p",
            "text": "Build a timeline from heterogeneous artefacts."
          }
        ],
        "steps": [
          "Open the lab and order the facts.",
          "Write a five-line conclusion."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "A program run then deleted",
        "context": [
          {
            "t": "p",
            "text": "An unknown executable is gone from disk but was reportedly run."
          }
        ],
        "steps": [
          "List possible execution artefacts.",
          "Cross-check their timestamps.",
          "State a cautious conclusion."
        ]
      }
  ],
  "resources": [
    {
      "title": "NIST SP 800-86 — integrating forensics into incident response",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/86/final"
    },
    {
      "title": "RFC 3227 — evidence collection and archiving",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc3227"
    },
    {
      "title": "Microsoft Learn — events to monitor (appendix L)",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor"
    },
    {
      "title": "Microsoft Sysinternals — Sysmon",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
