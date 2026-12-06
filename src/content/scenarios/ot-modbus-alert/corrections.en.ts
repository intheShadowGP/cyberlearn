import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "ot-modbus-alert",
  "questions": {
    "sc-otm-q1": {
      "type": "short",
      "accepted": [
        "10.30.0.5"
      ],
      "explanation": "Both alerts point to **10.30.0.5**, which is the engineering workstation `EWS-02` (source 3). Source 2 shows a remote session open on it: the link between the remote access and the writes is the first correlation.",
      "refs": [
        "Sources 1 and 3"
      ]
    },
    "sc-otm-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Modbus/TCP has neither authentication nor encryption: the controller executes any valid command received. Setting a **pressure setpoint** to 0 can have a physical effect (stop, surges, damage). The passive sensor sees this traffic in clear, hence the alert.",
      "whyWrong": {
        "a": "Writes exist in operation; it is these ones that are abnormal (source, time).",
        "b": "Function 6 writes into the controller, not the sensor.",
        "d": "Modbus encrypts nothing: that is why the sensor can read the commands."
      },
      "refs": [
        "MITRE ATT&CK for ICS T0836 (Modify Parameter); T0855 (Unauthorized Command Message)"
      ]
    },
    "sc-otm-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "The gap with the **operations calendar** (Friday 14:00–16:00) and the lack of a second factor are the clearest signs of diverted account use. The account name or use of a configuration tool are normal for a contractor; acceptance of the sign-in proves nothing.",
      "whyWrong": {
        "a": "An accepted sign-in is also what legitimate use looks like.",
        "b": "A contractor account is legitimate in itself; it is its use outside the window that raises questions.",
        "c": "Configuration tools are precisely those of legitimate maintenance."
      },
      "refs": [
        "Source 2 cross-checked with the operations calendar"
      ]
    },
    "sc-otm-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Restarting a controller can **interrupt the process** (a pumping station supplies users), lose state and traces, and the program or parameters may not be restored as expected. In OT, you decide with operations: safe state, switch to manual, then controlled restoration.",
      "refs": [
        "OT priorities: safety and availability before information security"
      ]
    },
    "sc-otm-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "The business need is **reading**; allowing all functions lets **writes** through. An industrial firewall must filter function codes (least privilege). Port 502 is the normal Modbus/TCP port and zones must communicate through controlled conduits.",
      "whyWrong": {
        "a": "Zones communicate through conduits: it is their filtering that is at fault.",
        "c": "Port 502 is the usual Modbus/TCP port.",
        "d": "The rule imposes no encryption; the problem is function filtering."
      },
      "refs": [
        "IEC 62443: zones and conduits; function code filtering"
      ]
    },
    "sc-otm-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "You cut the attacker’s access, **protect the process** with operations (safe state, manual) and reduce the surface (write filtering). Shutting the station down without coordination can deprive users of water and creates a risk: it is disproportionate.",
      "whyWrong": {
        "a": "An abrupt, uncoordinated shutdown creates a risk for the service and for safety."
      },
      "refs": [
        "OT incident response principles: safety first, coordination with operations"
      ]
    },
    "sc-otm-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "The incident combines weak remote access, overly broad filtering and the need to detect deviations: a **bastion** with MFA and on-demand authorization, **function filtering** and **baseline detection** address it. Replacing controllers fixes neither access nor filtering, turning off the sensor removes detection, and Modbus has no password.",
      "whyWrong": {
        "a": "Changing controllers fixes neither remote access nor filtering.",
        "b": "Modbus has no password mechanism.",
        "c": "Disabling the sensor removes the visibility that spotted the incident."
      },
      "refs": [
        "IEC 62443-3-3; OT remote access good practice"
      ]
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstruction.** The `maint_sous_traitant` account signs in through VPN without a second factor (07:55), opens a session on the engineering workstation `EWS-02` (07:56) then launches the configuration tool (08:11). From 08:12, `EWS-02` writes to `API-PUMP1`: the pressure setpoint goes to 0, then four regulation parameters are modified (08:14)."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Initial access**: a third party’s remote access account used outside the planned window (T0859, valid accounts).",
        "**Pivot**: session on the engineering workstation of the Supervision zone.",
        "**Potential impact**: modification of setpoints and regulation parameters (T0836).",
        "**Enabling cause**: firewall rule allowing all Modbus functions."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "In OT, the approach puts **safety** and **availability** first: cut access, have **operations check the process**, filter writes, and avoid abrupt reactions (restart, general shutdown) without coordination."
    },
    {
      "t": "p",
      "text": "**Prevention**: remote access through a bastion with a second factor, on-demand authorization and recording; function code filtering between zones; baseline detection of traffic; regular review of rules and contractor accounts."
    }
  ]
};
