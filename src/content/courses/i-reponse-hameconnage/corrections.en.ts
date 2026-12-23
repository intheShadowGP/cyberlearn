// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "i-reponse-hameconnage",
  questions: {
    "i-phish-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Quick reporting allows action; fear of blame silences the next people.",
      "whyWrong": {
        "a": "Others will no longer dare report.",
        "b": "The team would lose precious time.",
        "c": "Damage would have all the time to spread."
      }
    },
    "i-phish-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The original headers are needed to analyse the route and authentication.",
      "whyWrong": {
        "b": "An image holds no header.",
        "d": "Nothing could be verified.",
        "c": "The route and real links would be lost."
      }
    },
    "i-phish-q3": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Actions taken, device and time determine what to do and how fast.",
      "whyWrong": {
        "c": "No effect on the response.",
        "b": "No information useful to the incident."
      }
    },
    "i-phish-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Feedback shows the alert was handled and was worth raising. A short message is enough, without sensitive details."
    },
    "i-phish-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "Isolation protects the computer and avoids spreading the threat.",
      "whyWrong": {
        "d": "The computer would be exposed to the trap.",
        "a": "The risk would multiply.",
        "b": "Distribution would reach even more people."
      }
    },
    "i-phish-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "The visit confirms the address is live and the person responds.",
      "whyWrong": {
        "a": "A link alone does not necessarily do that.",
        "c": "Visiting a page does not change that password.",
        "d": "The message stays in the mailbox."
      }
    },
    "i-phish-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "The defanged spelling stays readable without becoming a link.",
      "whyWrong": {
        "d": "The address stays perfectly readable.",
        "a": "Writing it differently blocks nothing.",
        "b": "It must on the contrary stay understood."
      }
    },
    "i-phish-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "That name is freely chosen; only the address and checks tell something."
    },
    "i-phish-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "Submission may share the content: get approval or analyse internally.",
      "whyWrong": {
        "a": "Many share submitted files.",
        "c": "The name does not change the content.",
        "b": "The data it holds remains sensitive."
      }
    },
    "i-phish-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Each relay adds its line above the previous ones. The dates on each line help check that order.",
      "whyWrong": {
        "d": "The top line is the most recent.",
        "c": "Order reflects the route, not names.",
        "b": "Every step is informative."
      }
    },
    "i-phish-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "A reply diverted to another domain is a warning sign. Always compare it with the displayed address.",
      "whyWrong": {
        "c": "That is the role of Received lines.",
        "a": "The date has its own header.",
        "d": "That result appears in Authentication-Results."
      }
    },
    "i-phish-q12": {
      "type": "truefalse",
      "correct": false,
      "explanation": "A well-configured attacker domain or a compromised account passes them too."
    },
    "i-phish-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "DMARC requires the authenticated domain to match the one the person sees.",
      "whyWrong": {
        "c": "Size plays no part here.",
        "a": "SPF contributes to DMARC when aligned.",
        "b": "These checks concern the sender."
      }
    },
    "i-phish-q14": {
      "type": "short",
      "accepted": [
        "DMARC"
      ],
      "explanation": "DMARC relies on SPF and DKIM and requires a domain aligned with From."
    },
    "i-phish-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Others may have clicked without saying anything. Query the logs from the very first report.",
      "whyWrong": {
        "d": "Mailbox capacity is not at stake.",
        "a": "Receiving a message is no fault.",
        "b": "Hunting for a culprit discourages reporting."
      }
    },
    "i-phish-q16": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "They show who received, visited and what then happened on accounts.",
      "whyWrong": {
        "c": "It traces no message.",
        "b": "They record neither messages nor clicks."
      }
    },
    "i-phish-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "It lets you search other logs for the same threat and block it.",
      "whyWrong": {
        "d": "It cannot be searched for in logs.",
        "b": "It identifies no threat.",
        "c": "Too general to search for automatically."
      }
    },
    "i-phish-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "The response is proportionate to the actions actually taken.",
      "whyWrong": {
        "c": "Nothing justifies it.",
        "d": "The person would lose their tool for no reason.",
        "a": "The measure would paralyse work."
      }
    },
    "i-phish-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "The password and open sessions are two separate accesses to cut.",
      "whyWrong": {
        "a": "The attacker would have all the time needed.",
        "c": "That destroys evidence and work.",
        "b": "Access would remain intact."
      }
    },
    "i-phish-q20": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "These three let an attacker come back after a password change.",
      "whyWrong": {
        "e": "It reveals no persistent access.",
        "b": "It gives the attacker no access."
      }
    },
    "i-phish-q21": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sessions and tokens may remain valid: revoke them explicitly."
    },
    "i-phish-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "A channel independent of the message stops the attacker confirming their own fraud.",
      "whyWrong": {
        "c": "The reply would go to the attacker.",
        "a": "That number may belong to the fraudster.",
        "d": "A reminder proves nothing."
      }
    },
    "i-phish-q23": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Warn the data protection owners, who assess the obligations."
    },
    "i-phish-q24": {
      "type": "single",
      "correct": "c",
      "explanation": "Written calmly, it avoids hesitation when time matters. Rehearse it with an exercise from time to time.",
      "whyWrong": {
        "a": "Passwords are never written there.",
        "b": "It describes actions, not culprits.",
        "d": "The playbook is for responding, not trapping."
      }
    },
    "i-phish-q25": {
      "type": "single",
      "correct": "a",
      "explanation": "The rule acts on the server side, with no need for the attacker to sign in again.",
      "whyWrong": {
        "b": "Length sends no mail.",
        "c": "Removing a message forwards none.",
        "d": "Time does not choose recipients."
      }
    },
    "i-phish-q26": {
      "type": "open",
      "model": "Thank them and collect facts, reset, close sessions and tokens, check rules and added methods, examine sign-ins, find other recipients, remove the message, block the domain and record.",
      "criteria": [
        "Cuts all access",
        "Looks for persistence and scope",
        "Records and informs without blame"
      ],
      "explanation": "The priority is cutting access, then checking what the attacker left behind."
    },
    "i-phish-q27": {
      "type": "open",
      "model": "The checks confirm the domain, not the intent: check whether it is the right domain or a lookalike, consider a compromised account, confirm through a known channel, look for abnormal rules or sign-ins, hold the payment meanwhile.",
      "criteria": [
        "Distinguishes authentication from legitimacy",
        "Considers lookalike or compromised account",
        "Verifies through an independent channel"
      ],
      "explanation": "The unusual request is judged on substance even when the technique checks out."
    },
    "i-phish-q28": {
      "type": "short",
      "accepted": [
        "phishing"
      ],
      "explanation": "Phishing imitates a trusted contact to obtain an action. It remains one of the most common ways into an organisation."
    },
    "i-phish-q29": {
      "type": "single",
      "correct": "d",
      "explanation": "Exchanges may have taken place before the block. Also check messages sent to that domain.",
      "whyWrong": {
        "a": "The measure would be absurd.",
        "b": "Work would be paralysed.",
        "c": "That would create a major flaw."
      }
    },
    "i-phish-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Trust brings alerts up early, which limits damage. It measures trust as much as vigilance."
    },
    "i-phish-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "It is the period during which the attacker can keep acting. Track this figure from one incident to the next.",
      "whyWrong": {
        "c": "That delay does not depend on your team.",
        "b": "It measures a schedule, not a response.",
        "d": "A lunch break limits nothing the attacker does."
      }
    },
    "i-phish-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "Reporting allows the poster to be removed and users of it to be found.",
      "whyWrong": {
        "b": "You would land on the trapped page.",
        "a": "Others might then follow it.",
        "d": "The secret would be handed to the attacker."
      }
    },
    "i-phish-q33": {
      "type": "single",
      "correct": "b",
      "explanation": "Refuse the request, report it and change the password without waiting.",
      "whyWrong": {
        "a": "An update does not ask to approve a sign-in.",
        "c": "A clock asks nobody.",
        "d": "File sharing does not work that way."
      }
    },
    "i-phish-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Approving opens the session to whoever is sending the requests."
    },
    "i-phish-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "People must know where to raise the alarm whatever the route used.",
      "whyWrong": {
        "d": "Billing is not the topic.",
        "b": "Email remains.",
        "c": "No listening is involved."
      }
    },
    "i-phish-q36": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A lookup of that name suggests a likely contact worth checking."
    },
    "i-phish-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "The text is free-form: only the destination says where you would go.",
      "whyWrong": {
        "b": "A link’s appearance is easily imitated.",
        "a": "Size does not reveal the link.",
        "c": "That does not show where the link leads."
      }
    },
    "i-phish-q38": {
      "type": "single",
      "correct": "c",
      "explanation": "The action taken and the account’s value determine immediate risk.",
      "whyWrong": {
        "b": "A name says nothing about danger.",
        "d": "Seniority does not measure exposure.",
        "a": "Waiting lets the attacker act."
      }
    },
    "i-phish-q39": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The message really does leave from the domain with its signatures."
    },
    "i-phish-q40": {
      "type": "single",
      "correct": "b",
      "explanation": "The timeline serves to measure delay and scope and explain decisions.",
      "whyWrong": {
        "a": "A judgement does not help the investigation.",
        "c": "A secret is never recorded.",
        "d": "A needless intrusion into private life."
      }
    },
    "i-phish-q41": {
      "type": "single",
      "correct": "a",
      "explanation": "Blocking protects those who read the message later, from the covered network.",
      "whyWrong": {
        "d": "The message stays in the mailboxes.",
        "b": "Accounts are not changed.",
        "c": "The site stays online elsewhere."
      }
    }
  },
};
