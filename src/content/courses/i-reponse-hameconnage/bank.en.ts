import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "i-phish-q1",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Someone admits clicking a suspicious link. Which reaction serves security?",
    "o": [
      "Thank them and collect the facts",
      "Scold them in front of all their colleagues",
      "Ask them to say nothing about it",
      "Wait for a problem to appear"
    ],
    "e": "Quick reporting allows action; fear of blame silences the next people.",
    "w": {
      "1": "Others will no longer dare report.",
      "2": "The team would lose precious time.",
      "3": "Damage would have all the time to spread."
    }
  },
  {
    "id": "i-phish-q2",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "In what form should the suspicious message be requested?",
    "o": [
      "Forwarded as an attachment with headers",
      "A screenshot quickly taken with a phone",
      "A short spoken summary",
      "A copy of the pasted text only"
    ],
    "e": "The original headers are needed to analyse the route and authentication.",
    "w": {
      "1": "An image holds no header.",
      "2": "Nothing could be verified.",
      "3": "The route and real links would be lost."
    }
  },
  {
    "id": "i-phish-q3",
    "t": "multi",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Which questions set the urgency of a report? (several answers)",
    "o": [
      "Was a password typed?",
      "Was an attachment run?",
      "From which device and when?",
      "What brand is the chair?",
      "What is the favourite meal?"
    ],
    "k": 3,
    "e": "Actions taken, device and time determine what to do and how fast.",
    "w": {
      "3": "No effect on the response.",
      "4": "No information useful to the incident."
    }
  },
  {
    "id": "i-phish-q4",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Replying to the person who reported encourages future reports.",
    "v": true,
    "e": "Feedback shows the alert was handled and was worth raising. A short message is enough, without sensitive details."
  },
  {
    "id": "i-phish-q5",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-examine"
    ],
    "p": "How should a suspicious link be examined?",
    "o": [
      "In an isolated environment, never elsewhere",
      "By simply clicking it on your usual work computer",
      "By sending it to colleagues for opinions",
      "By posting it on a social network"
    ],
    "e": "Isolation protects the computer and avoids spreading the threat.",
    "w": {
      "1": "The computer would be exposed to the trap.",
      "2": "The risk would multiply.",
      "3": "Distribution would reach even more people."
    }
  },
  {
    "id": "i-phish-q6",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-examine"
    ],
    "p": "Why can visiting a link inform the attacker?",
    "o": [
      "It may carry a recipient identifier",
      "It instantly encrypts the visitor’s whole disk",
      "It changes the analyst’s password",
      "It deletes the original message"
    ],
    "e": "The visit confirms the address is live and the person responds.",
    "w": {
      "1": "A link alone does not necessarily do that.",
      "2": "Visiting a page does not change that password.",
      "3": "The message stays in the mailbox."
    }
  },
  {
    "id": "i-phish-q7",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-examine"
    ],
    "p": "Why write “hxxps://site[.]invalid” in a report?",
    "o": [
      "To prevent an accidental click",
      "To encrypt the site address",
      "To make the site unreachable",
      "To hide the address from the team"
    ],
    "e": "The defanged spelling stays readable without becoming a link.",
    "w": {
      "1": "The address stays perfectly readable.",
      "2": "Writing it differently blocks nothing.",
      "3": "It must on the contrary stay understood."
    }
  },
  {
    "id": "i-phish-q8",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-examine"
    ],
    "p": "A sender’s display name guarantees their identity.",
    "v": false,
    "e": "That name is freely chosen; only the address and checks tell something."
  },
  {
    "id": "i-phish-q9",
    "t": "single",
    "d": 3,
    "s": [
      "i-phish-examine"
    ],
    "p": "A suspicious document contains the salary list. Can it be sent to a public analysis service?",
    "o": [
      "No, others might then be able to view it",
      "Yes, because these services always stay strictly private",
      "Yes, if renamed before sending",
      "Yes, since an infected file has no value"
    ],
    "e": "Submission may share the content: get approval or analyse internally.",
    "w": {
      "1": "Many share submitted files.",
      "2": "The name does not change the content.",
      "3": "The data it holds remains sensitive."
    }
  },
  {
    "id": "i-phish-q10",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "In which direction are Received lines read?",
    "o": [
      "Bottom to top, from the origin",
      "Top to bottom, from the origin",
      "In alphabetical server order",
      "Only the first line matters"
    ],
    "e": "Each relay adds its line above the previous ones. The dates on each line help check that order.",
    "w": {
      "1": "The top line is the most recent.",
      "2": "Order reflects the route, not names.",
      "3": "Every step is informative."
    }
  },
  {
    "id": "i-phish-q11",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "What does the Reply-To header state?",
    "o": [
      "The address that will receive a reply",
      "The first server that relayed the message",
      "The real sending date of the message",
      "The result of the DMARC check"
    ],
    "e": "A reply diverted to another domain is a warning sign. Always compare it with the displayed address.",
    "w": {
      "1": "That is the role of Received lines.",
      "2": "The date has its own header.",
      "3": "That result appears in Authentication-Results."
    }
  },
  {
    "id": "i-phish-q12",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "A message passing SPF, DKIM and DMARC is necessarily legitimate.",
    "v": false,
    "e": "A well-configured attacker domain or a compromised account passes them too."
  },
  {
    "id": "i-phish-q13",
    "t": "single",
    "d": 3,
    "s": [
      "i-phish-headers"
    ],
    "p": "SPF passes for envoi.invalid but DMARC fails for the displayed address. Why?",
    "o": [
      "The checked domain is not aligned with From",
      "The received message is simply far too large",
      "SPF always cancels DMARC",
      "The recipient changed their password"
    ],
    "e": "DMARC requires the authenticated domain to match the one the person sees.",
    "w": {
      "1": "Size plays no part here.",
      "2": "SPF contributes to DMARC when aligned.",
      "3": "These checks concern the sender."
    }
  },
  {
    "id": "i-phish-q14",
    "t": "short",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "Which acronym names the policy requiring alignment with the displayed domain?",
    "a": [
      "DMARC"
    ],
    "e": "DMARC relies on SPF and DKIM and requires a domain aligned with From."
  },
  {
    "id": "i-phish-q15",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-scope"
    ],
    "p": "After a report, why look for other recipients?",
    "o": [
      "A campaign often targets several people",
      "To count precisely which mailboxes are full",
      "To delete their accounts",
      "To single out the person at fault"
    ],
    "e": "Others may have clicked without saying anything. Query the logs from the very first report.",
    "w": {
      "1": "Mailbox capacity is not at stake.",
      "2": "Receiving a message is no fault.",
      "3": "Hunting for a culprit discourages reporting."
    }
  },
  {
    "id": "i-phish-q16",
    "t": "multi",
    "d": 2,
    "s": [
      "i-phish-scope"
    ],
    "p": "Where should you look for a campaign’s victims? (several answers)",
    "o": [
      "Mail logs",
      "Proxy and DNS logs",
      "Directory sign-ins",
      "Office key register",
      "Logs of the network printer"
    ],
    "k": 3,
    "e": "They show who received, visited and what then happened on accounts.",
    "w": {
      "3": "It traces no message.",
      "4": "They record neither messages nor clicks."
    }
  },
  {
    "id": "i-phish-q17",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-scope"
    ],
    "p": "Which item is a reusable indicator of compromise?",
    "o": [
      "The fake site’s domain",
      "The person’s worry",
      "The length of the meeting",
      "The urgent tone of the message"
    ],
    "e": "It lets you search other logs for the same threat and block it.",
    "w": {
      "1": "It cannot be searched for in logs.",
      "2": "It identifies no threat.",
      "3": "Too general to search for automatically."
    }
  },
  {
    "id": "i-phish-q18",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-scope"
    ],
    "p": "Someone opened the message without clicking or typing anything. What follow-up is proportionate?",
    "o": [
      "Remove the message and thank them",
      "Completely reinstall every computer in the team",
      "Close the account permanently",
      "Cut the whole team’s Internet"
    ],
    "e": "The response is proportionate to the actions actually taken.",
    "w": {
      "1": "Nothing justifies it.",
      "2": "The person would lose their tool for no reason.",
      "3": "The measure would paralyse work."
    }
  },
  {
    "id": "i-phish-q19",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-respond"
    ],
    "p": "Credentials were entered. What is done first on the account?",
    "o": [
      "Reset it and close sessions",
      "Quietly wait for the next account review",
      "Delete the whole mailbox",
      "Only change the signature"
    ],
    "e": "The password and open sessions are two separate accesses to cut.",
    "w": {
      "1": "The attacker would have all the time needed.",
      "2": "That destroys evidence and work.",
      "3": "Access would remain intact."
    }
  },
  {
    "id": "i-phish-q20",
    "t": "multi",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "What should be checked on a compromised account? (several answers)",
    "o": [
      "Mail forwarding rules",
      "Added authentication methods",
      "Authorised applications",
      "The total size of the mailbox",
      "The signature at the bottom of messages"
    ],
    "k": 3,
    "e": "These three let an attacker come back after a password change.",
    "w": {
      "3": "It reveals no persistent access.",
      "4": "It gives the attacker no access."
    }
  },
  {
    "id": "i-phish-q21",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Changing the password is enough to close all already open sessions.",
    "v": false,
    "e": "Sessions and tokens may remain valid: revoke them explicitly."
  },
  {
    "id": "i-phish-q22",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "How should an unusual transfer request be verified?",
    "o": [
      "By an already known number, not from the message",
      "By replying directly to the email that was received",
      "By calling the number in the message",
      "By waiting for a reminder"
    ],
    "e": "A channel independent of the message stops the attacker confirming their own fraud.",
    "w": {
      "1": "The reply would go to the attacker.",
      "2": "That number may belong to the fraudster.",
      "3": "A reminder proves nothing."
    }
  },
  {
    "id": "i-phish-q23",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "A phishing incident affecting personal data may create notification duties.",
    "v": true,
    "e": "Warn the data protection owners, who assess the obligations."
  },
  {
    "id": "i-phish-q24",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "What does a useful phishing playbook contain?",
    "o": [
      "Who acts, how to reach them and in what order",
      "The complete list of the passwords of every account",
      "The names of people to blame",
      "A trap ready to send to staff"
    ],
    "e": "Written calmly, it avoids hesitation when time matters. Rehearse it with an exercise from time to time.",
    "w": {
      "1": "Passwords are never written there.",
      "2": "It describes actions, not culprits.",
      "3": "The playbook is for responding, not trapping."
    }
  },
  {
    "id": "i-phish-q25",
    "t": "single",
    "d": 3,
    "s": [
      "i-phish-respond",
      "i-phish-scope"
    ],
    "p": "Two hours after a reset, mail still goes to an unknown address. Likely cause?",
    "o": [
      "A forwarding rule is still in place",
      "The new password chosen is far too long",
      "The filter removed the message",
      "The server clock is off"
    ],
    "e": "The rule acts on the server side, with no need for the attacker to sign in again.",
    "w": {
      "1": "Length sends no mail.",
      "2": "Removing a message forwards none.",
      "3": "Time does not choose recipients."
    }
  },
  {
    "id": "i-phish-q26",
    "t": "open",
    "d": 2,
    "s": [
      "i-phish-intake",
      "i-phish-respond"
    ],
    "p": "Someone typed their password on a fake page. Describe your first-hour response.",
    "m": "Thank them and collect facts, reset, close sessions and tokens, check rules and added methods, examine sign-ins, find other recipients, remove the message, block the domain and record.",
    "c": [
      "Cuts all access",
      "Looks for persistence and scope",
      "Records and informs without blame"
    ],
    "e": "The priority is cutting access, then checking what the attacker left behind."
  },
  {
    "id": "i-phish-q27",
    "t": "open",
    "d": 3,
    "s": [
      "i-phish-headers",
      "i-phish-examine"
    ],
    "p": "A message passes DMARC but asks for an unusual payment. How do you reason?",
    "m": "The checks confirm the domain, not the intent: check whether it is the right domain or a lookalike, consider a compromised account, confirm through a known channel, look for abnormal rules or sign-ins, hold the payment meanwhile.",
    "c": [
      "Distinguishes authentication from legitimacy",
      "Considers lookalike or compromised account",
      "Verifies through an independent channel"
    ],
    "e": "The unusual request is judged on substance even when the technique checks out."
  },
  {
    "id": "i-phish-q28",
    "t": "short",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "What is a deceptive message aiming to steal credentials called? (one word)",
    "a": [
      "phishing"
    ],
    "e": "Phishing imitates a trusted contact to obtain an action. It remains one of the most common ways into an organisation."
  },
  {
    "id": "i-phish-q29",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-scope",
      "i-phish-examine"
    ],
    "p": "A domain “entrepríse.invalid” with an accent imitates yours. Which measure beyond blocking?",
    "o": [
      "Search logs for who contacted it",
      "Change your whole company’s name without delay",
      "Disable all email",
      "Publish a shared password"
    ],
    "e": "Exchanges may have taken place before the block. Also check messages sent to that domain.",
    "w": {
      "1": "The measure would be absurd.",
      "2": "Work would be paralysed.",
      "3": "That would create a major flaw."
    }
  },
  {
    "id": "i-phish-q30",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-phish-respond",
      "i-phish-intake"
    ],
    "p": "Awareness centred on reporting is more useful than a campaign meant to humiliate.",
    "v": true,
    "e": "Trust brings alerts up early, which limits damage. It measures trust as much as vigilance."
  },
  {
    "id": "i-phish-q31",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Which delay measures the quality of your reaction?",
    "o": [
      "Between report and containment",
      "Between writing the trap and sending it",
      "Between two awareness campaigns",
      "Between two lunch breaks"
    ],
    "e": "It is the period during which the attacker can keep acting. Track this figure from one incident to the next.",
    "w": {
      "1": "That delay does not depend on your team.",
      "2": "It measures a schedule, not a response.",
      "3": "A lunch break limits nothing the attacker does."
    }
  },
  {
    "id": "i-phish-q32",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-intake",
      "i-phish-examine"
    ],
    "p": "A QR code on a poster asks you to sign in to email again. What do you do?",
    "o": [
      "Do not scan it and report it",
      "Scan it to check what the page looks like",
      "Share it with the whole team",
      "Type your real password to test"
    ],
    "e": "Reporting allows the poster to be removed and users of it to be found.",
    "w": {
      "1": "You would land on the trapped page.",
      "2": "Others might then follow it.",
      "3": "The secret would be handed to the attacker."
    }
  },
  {
    "id": "i-phish-q33",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-respond",
      "i-phish-headers"
    ],
    "p": "You receive a sign-in approval request you did not start. What does it probably mean?",
    "o": [
      "Someone already knows your password",
      "Your phone is celebrating an update",
      "The server is checking its own clock",
      "A colleague is sending you a file"
    ],
    "e": "Refuse the request, report it and change the password without waiting.",
    "w": {
      "1": "An update does not ask to approve a sign-in.",
      "2": "A clock asks nobody.",
      "3": "File sharing does not work that way."
    }
  },
  {
    "id": "i-phish-q34",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Approving a repeated prompt just to make it stop has no consequence.",
    "v": false,
    "e": "Approving opens the session to whoever is sending the requests."
  },
  {
    "id": "i-phish-q35",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Why provide reporting for texts and calls?",
    "o": [
      "Phishing also uses these channels",
      "To count the number of phone plans in use",
      "To replace email",
      "To listen to conversations"
    ],
    "e": "People must know where to raise the alarm whatever the route used.",
    "w": {
      "1": "Billing is not the topic.",
      "2": "Email remains.",
      "3": "No listening is involved."
    }
  },
  {
    "id": "i-phish-q36",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-phish-scope"
    ],
    "p": "DNS logs can show which devices looked up the fraudulent domain.",
    "v": true,
    "e": "A lookup of that name suggests a likely contact worth checking."
  },
  {
    "id": "i-phish-q37",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-examine"
    ],
    "p": "The link text shows the intranet address. What should be checked?",
    "o": [
      "The real destination without clicking",
      "The formatting of the link",
      "The size of the received message",
      "The number of visible recipients"
    ],
    "e": "The text is free-form: only the destination says where you would go.",
    "w": {
      "1": "A link’s appearance is easily imitated.",
      "2": "Size does not reveal the link.",
      "3": "That does not show where the link leads."
    }
  },
  {
    "id": "i-phish-q38",
    "t": "single",
    "d": 3,
    "s": [
      "i-phish-scope",
      "i-phish-respond"
    ],
    "p": "The search shows twelve people visited the fake site. How do you prioritise?",
    "o": [
      "Those who typed or ran, then sensitive accounts",
      "In alphabetical order of names",
      "By length of service",
      "No priority at all, everyone can wait until tomorrow"
    ],
    "e": "The action taken and the account’s value determine immediate risk.",
    "w": {
      "1": "A name says nothing about danger.",
      "2": "Seniority does not measure exposure.",
      "3": "Waiting lets the attacker act."
    }
  },
  {
    "id": "i-phish-q39",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "A compromised legitimate account can send phishing that passes every authentication check.",
    "v": true,
    "e": "The message really does leave from the domain with its signatures."
  },
  {
    "id": "i-phish-q40",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-intake",
      "i-phish-scope"
    ],
    "p": "What should be recorded from the very first report?",
    "o": [
      "Times, actions and observed items",
      "A personal opinion about the person involved",
      "The password they had chosen",
      "The list of their personal friends"
    ],
    "e": "The timeline serves to measure delay and scope and explain decisions.",
    "w": {
      "1": "A judgement does not help the investigation.",
      "2": "A secret is never recorded.",
      "3": "A needless intrusion into private life."
    }
  },
  {
    "id": "i-phish-q41",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-respond",
      "i-phish-scope"
    ],
    "p": "Why block the domain at DNS or proxy level?",
    "o": [
      "To stop further visits from the network",
      "To delete the message already received",
      "To reset passwords",
      "To remove the site from the Internet"
    ],
    "e": "Blocking protects those who read the message later, from the covered network.",
    "w": {
      "1": "The message stays in the mailboxes.",
      "2": "Accounts are not changed.",
      "3": "The site stays online elsewhere."
    }
  }
];
