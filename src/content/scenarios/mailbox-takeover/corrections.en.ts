import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mailbox-takeover",
  "questions": {
    "sc-mbt-q1": {
      "type": "short",
      "accepted": [
        "docs-partage.example.invalid",
        "https://docs-partage.example.invalid/connexion"
      ],
      "explanation": "The button link points to **docs-partage.example.invalid**, a domain that is not the mail service’s but displays an identical sign-in page: this is the first phishing clue.",
      "refs": [
        "Source 1 (email received)"
      ]
    },
    "sc-mbt-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "At 16:40, the victim entered her credentials and approved the MFA on the fake page, which relayed the real sign-in. The attacker captured the **session token** and replayed it at 16:52: MFA is not requested again since it is already “satisfied” in the session.",
      "whyWrong": {
        "a": "No password is requested at 16:52: it was not guessed.",
        "b": "`192.0.2.55` is a never-seen address, not the usual network.",
        "d": "The log shows an MFA approved at 16:40: it was not disabled."
      },
      "refs": [
        "MITRE ATT&CK T1539 (Steal Web Session Cookie); adversary-in-the-middle phishing"
      ]
    },
    "sc-mbt-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "An OAuth consent with offline access delivers a **refresh token**: the application keeps access to the mail until the consent is revoked, even if the password changes. It is a persistence mechanism.",
      "whyWrong": {
        "a": "A consent does not touch the MFA.",
        "b": "Offline access means precisely that it acts without an open session.",
        "c": "The permissions granted include reading and writing mail, not just the profile."
      },
      "refs": [
        "MITRE ATT&CK T1528 (Steal Application Access Token); T1098.003 (Additional Cloud Roles)"
      ]
    },
    "sc-mbt-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Resetting the password revokes neither the **sessions** already open, nor the application’s **consent**, nor the **mailbox rules** (forwarding). You must also revoke sessions and tokens, remove the consent and delete the rules.",
      "refs": [
        "Sources 2 and 3"
      ]
    },
    "sc-mbt-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Moving messages containing “invoice” or “transfer” to a rarely consulted folder, marked as read, **hides customers’ replies**; forwarding all mail to an external address lets the attacker **follow billing exchanges**. It is the preparation of a transfer fraud (business email compromise).",
      "whyWrong": {
        "a": "The rules delete no message: they move or copy them.",
        "c": "The “RSS Feeds” folder and marking as read hide messages: this is not useful sorting.",
        "d": "These rules block nothing: they redirect legitimate mail."
      },
      "refs": [
        "MITRE ATT&CK T1114.003 (Email Forwarding Rule); T1564.008 (Email Hiding Rules)"
      ]
    },
    "sc-mbt-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Remediation cuts **all** access (sessions, tokens, consent, rules), then handles the impact: informing recipients and checking transfer requests. Disabling the MFA would weaken the account when it is most exposed.",
      "whyWrong": {
        "a": "Disabling the MFA exposes the account more: on the contrary, you reset and strengthen the factors."
      },
      "refs": [
        "NIST SP 800-61r2, “Eradication” and “Recovery” phases"
      ]
    },
    "sc-mbt-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "Factors bound to the legitimate site (security keys, passkeys) do not work on a fake page, and limiting consents prevents persistence through applications. Longer passwords do not help (the session is stolen), blocking countries can be bypassed, and training alone is not enough.",
      "whyWrong": {
        "a": "The password was not guessed: the bypass comes from session theft.",
        "b": "Training helps but cannot be the only defense against a very convincing fake page.",
        "c": "An attacker can use a local address; country blocking is bypassable and penalizes travelers."
      },
      "refs": [
        "Good practice: phishing-resistant authentication (FIDO2)"
      ]
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstruction.** A phishing email leads `c.moreau` to a fake sign-in page (source 1). The page relays the real sign-in: the MFA is approved, the attacker replays the **stolen session** (16:52), obtains a durable **OAuth consent** (17:03) and sets two **mailbox rules** (17:10) before sending 214 fake emails the next morning."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Initial access**: phishing by link (T1566.002).",
        "**MFA bypass**: theft and replay of a session token (T1539).",
        "**Persistence**: application consent with offline access (T1528).",
        "**Concealment and collection**: hiding and forwarding rules (T1564.008, T1114.003).",
        "**Impact**: mass sending of fake emails, risk of transfer fraud."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "The approach: understand **how the MFA was bypassed**, then look for **all** persistence mechanisms (sessions, consents, rules) before handing the account back to its owner. A simple password change leaves the attacker in place."
    },
    {
      "t": "p",
      "text": "**Prevention**: phishing-resistant factors, restricted or approval-based application consent, alerts on forwarding rules and on sign-ins from a new device, targeted awareness about fake document shares."
    }
  ]
};
