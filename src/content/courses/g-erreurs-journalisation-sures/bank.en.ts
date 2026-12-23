import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "g-err-q1",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-failclosed"
    ],
    "p": "The authorisation service does not answer. Which response is safe?",
    "o": [
      "Refuse access and record the outage",
      "Allow access so as not to hinder the user",
      "Allow administrators only, unchecked",
      "Ignore the error and carry on processing"
    ],
    "e": "With no possible check, refuse: an outage must not become an authorisation.",
    "w": {
      "1": "The avoided inconvenience costs a security hole.",
      "2": "Their administrator status is not verified either.",
      "3": "Processing would continue with no control at all."
    }
  },
  {
    "id": "g-err-q2",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Catching every exception and carrying on is good robustness practice.",
    "v": false,
    "e": "The program then carries on in an unknown state and real defects stay invisible."
  },
  {
    "id": "g-err-q3",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-failclosed"
    ],
    "p": "What should be done with an exception the function cannot handle?",
    "o": [
      "Let it rise to the central handler",
      "Quietly replace it with a positive result",
      "Erase it with an empty block",
      "Display it as is on screen"
    ],
    "e": "A single point logs the error and returns a neutral answer consistently.",
    "w": {
      "1": "That would lie about the operation succeeding.",
      "2": "Nobody would know it ever happened.",
      "3": "Internal details would be exposed."
    }
  },
  {
    "id": "g-err-q4",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Which failed component can most reasonably be ignored?",
    "o": [
      "An optional item suggestion",
      "The password verification",
      "The permission check on a record",
      "The validation of a payment"
    ],
    "e": "The function has no security stake: the service can degrade without it.",
    "w": {
      "1": "Identity would no longer be established.",
      "2": "Data would be open to anyone.",
      "3": "Money could be lost."
    }
  },
  {
    "id": "g-err-q5",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Writing “service.verifie(u) is True” prevents an unexpected value being taken as consent.",
    "v": true,
    "e": "A non-empty string or object would evaluate as true without this strict comparison."
  },
  {
    "id": "g-err-q6",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-failclosed"
    ],
    "p": "When should the behaviour on a failed check be decided?",
    "o": [
      "When the function is designed",
      "At the very moment the outage finally happens",
      "After the first data leak",
      "At the next version upgrade"
    ],
    "e": "A considered choice is coded and tested; a choice under pressure tends to open up.",
    "w": {
      "1": "Haste pushes towards opening everything.",
      "2": "The damage would already be done.",
      "3": "The failure may happen well before then."
    }
  },
  {
    "id": "g-err-q7",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-messages"
    ],
    "p": "What should the user see when an internal error occurs?",
    "o": [
      "A neutral message with a reference",
      "The full stack trace with all its files",
      "The SQL query that failed",
      "The configuration file content"
    ],
    "e": "The reference allows the detail to be found without revealing anything.",
    "w": {
      "1": "It reveals paths and libraries.",
      "2": "It describes the database structure.",
      "3": "It often contains secrets."
    }
  },
  {
    "id": "g-err-q8",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "Why answer the same way for an unknown account and a wrong password?",
    "o": [
      "So as not to reveal which accounts exist",
      "To speed up password verification a little",
      "To avoid storing passwords",
      "To remove the need for logs"
    ],
    "e": "Distinct answers allow accounts to be enumerated. Password reset follows the same rule.",
    "w": {
      "1": "Speed is not the goal.",
      "2": "Storage is a separate matter.",
      "3": "Failures must on the contrary be logged."
    }
  },
  {
    "id": "g-err-q9",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "A very different response time can reveal whether an account exists.",
    "v": true,
    "e": "Skipping the hash computation for an unknown account can be measured from outside."
  },
  {
    "id": "g-err-q10",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "What is the danger of a framework left in debug mode in production?",
    "o": [
      "It exposes the inside of the application",
      "It encrypts every response sent twice in a row",
      "It prevents any sign-in",
      "It erases old logs"
    ],
    "e": "Some even offer a console able to execute code. Check the configuration actually deployed.",
    "w": {
      "1": "Debugging adds no encryption.",
      "2": "The application keeps working.",
      "3": "Logs are not deleted."
    }
  },
  {
    "id": "g-err-q11",
    "t": "short",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "What is the list of calls leading to an error called? (two words)",
    "a": [
      "stack trace",
      "stacktrace"
    ],
    "e": "The stack trace helps the team, but also informs an attacker."
  },
  {
    "id": "g-err-q12",
    "t": "multi",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "What can a displayed stack trace reveal? (several answers)",
    "o": [
      "File paths",
      "Libraries and versions",
      "Query fragments",
      "The server’s weather",
      "Developers’ salaries"
    ],
    "k": 3,
    "e": "These details guide the choice of a suitable attack. Keep it on the server side only.",
    "w": {
      "3": "A trace holds nothing of the kind.",
      "4": "That data is not in the code."
    }
  },
  {
    "id": "g-err-q13",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-resources"
    ],
    "p": "What does a transaction guarantee?",
    "o": [
      "Everything commits or everything rolls back",
      "The data stays encrypted for as long as it sits in memory",
      "The query runs twice as fast",
      "The user is authenticated"
    ],
    "e": "Intermediate states such as a debit without credit are avoided.",
    "w": {
      "1": "Encryption is another mechanism.",
      "2": "Performance is not what it promises.",
      "3": "Identity is checked elsewhere."
    }
  },
  {
    "id": "g-err-q14",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-resources"
    ],
    "p": "Which Python construct closes a file even when an exception occurs?",
    "o": [
      "The with block",
      "The while loop placed around the reading code",
      "The pass statement",
      "The print function"
    ],
    "e": "The context manager releases the resource on exit, for whatever reason.",
    "w": {
      "1": "A loop repeats and releases nothing.",
      "2": "It performs no action.",
      "3": "It only prints text."
    }
  },
  {
    "id": "g-err-q15",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-resources"
    ],
    "p": "A network call with no timeout can end up exhausting a service’s resources.",
    "v": true,
    "e": "Blocked requests pile up and hold connections and threads. Set a duration suited to each dependency."
  },
  {
    "id": "g-err-q16",
    "t": "single",
    "d": 3,
    "s": [
      "g-err-resources"
    ],
    "p": "Why must retrying a payment be idempotent?",
    "o": [
      "So as not to charge twice",
      "To shorten the error message",
      "To avoid logging",
      "To change currency"
    ],
    "e": "A lost reply does not say whether the operation happened: repeating it must have no double effect.",
    "w": {
      "1": "Message length is not at stake.",
      "2": "The trace remains necessary.",
      "3": "Currency is not concerned."
    }
  },
  {
    "id": "g-err-q17",
    "t": "short",
    "d": 2,
    "s": [
      "g-err-resources"
    ],
    "p": "Which adjective describes an operation that can be repeated with no extra effect?",
    "a": [
      "idempotent"
    ],
    "e": "Idempotence makes retries after errors harmless. A request identifier helps implement it."
  },
  {
    "id": "g-err-q18",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-resources"
    ],
    "p": "A temporary file holds sensitive data and processing fails. What should be planned?",
    "o": [
      "Its automatic removal even on failure",
      "Keeping it in place for public inspection",
      "Sending it to the anonymous user",
      "Renaming it to a permanent file"
    ],
    "e": "Cleanup must be written for the error path as much as for success.",
    "w": {
      "1": "The data would be exposed.",
      "2": "That would be direct disclosure.",
      "3": "The risk would become lasting."
    }
  },
  {
    "id": "g-err-q19",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-logging"
    ],
    "p": "What must never be written to a log?",
    "o": [
      "The typed password",
      "The time of the event",
      "The outcome of the operation",
      "The internal account identifier"
    ],
    "e": "Logs travel and are retained: a written secret stays exposed for long.",
    "w": {
      "1": "Time is essential to any investigation.",
      "2": "The outcome is the key information.",
      "3": "It attributes without revealing a secret."
    }
  },
  {
    "id": "g-err-q20",
    "t": "multi",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Which events deserve a security log entry? (several answers)",
    "o": [
      "Failed sign-ins",
      "Access refusals",
      "Permission changes",
      "Mouse movement",
      "Page zoom level"
    ],
    "k": 3,
    "e": "These facts allow abuse to be spotted and reconstructed. Check intermediary logs as well.",
    "w": {
      "3": "Noise with no security value.",
      "4": "Informs about no sensitive action."
    }
  },
  {
    "id": "g-err-q21",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Why avoid logging the whole request object?",
    "o": [
      "It holds secret headers and fields",
      "It is impossible to convert into a text string",
      "It always slows the network",
      "It replaces the database"
    ],
    "e": "The authorisation header or form password would be copied along.",
    "w": {
      "1": "Conversion works, which is the problem.",
      "2": "The network is not the issue.",
      "3": "A log does not hold business state."
    }
  },
  {
    "id": "g-err-q22",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-logging"
    ],
    "p": "What is the advantage of a structured log?",
    "o": [
      "Its fields are easy to search",
      "It always takes up much less disk space",
      "It encrypts the written data",
      "It removes the need for retention"
    ],
    "e": "Named fields allow reliable filtering and correlation. A common format simplifies correlation.",
    "w": {
      "1": "It is often larger.",
      "2": "Structure does not protect content.",
      "3": "Retention still has to be decided."
    }
  },
  {
    "id": "g-err-q23",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Masking a token before writing is better than restricting log access afterwards.",
    "v": true,
    "e": "What is not written can neither leak nor be copied elsewhere."
  },
  {
    "id": "g-err-q24",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "What should be recorded for a failed sign-in?",
    "o": [
      "Target account, origin, time and outcome",
      "Target account with the password that was tried",
      "Session token and address",
      "Full content of the form"
    ],
    "e": "These fields suffice to detect repeated attempts without exposing a secret.",
    "w": {
      "1": "The attempted password is often nearly the right one.",
      "2": "A token allows a session to be taken over.",
      "3": "It holds the password in clear."
    }
  },
  {
    "id": "g-err-q25",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-integrity"
    ],
    "p": "What does log injection allow?",
    "o": [
      "Forging misleading fake entries",
      "Increasing the memory of the targeted server",
      "Encrypting the database",
      "Repairing code errors"
    ],
    "e": "A newline in input creates a line that looks genuine. An investigation may then follow false facts.",
    "w": {
      "1": "No resource is added.",
      "2": "Encryption is not concerned.",
      "3": "Nothing is fixed, quite the opposite."
    }
  },
  {
    "id": "g-err-q26",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-integrity"
    ],
    "p": "How do you stop user input breaking the log format?",
    "o": [
      "Escape or strip control characters",
      "Cut every input to one hundred characters",
      "Add a space at the end",
      "Keep only the first letter"
    ],
    "e": "A structured formatter escapes newlines and keeps the data within its field.",
    "w": {
      "1": "A line break fits within the first hundred.",
      "2": "That neutralises nothing.",
      "3": "The useful information would be lost."
    }
  },
  {
    "id": "g-err-q27",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-integrity"
    ],
    "p": "The application should be able to erase centralised logs freely.",
    "v": false,
    "e": "An intruder controlling it would erase their trail: shipping must be append-only."
  },
  {
    "id": "g-err-q28",
    "t": "multi",
    "d": 2,
    "s": [
      "g-err-integrity"
    ],
    "p": "What should an authorisation outage test check? (several answers)",
    "o": [
      "Access is refused",
      "The response reveals nothing internal",
      "A log entry without secrets exists",
      "The error details are displayed",
      "The server restarts at once"
    ],
    "k": 3,
    "e": "Refusal, discretion and a trace are the three expected effects. Automate this check in the test pipeline.",
    "w": {
      "3": "That would leak internal information.",
      "4": "A handled outage needs no restart."
    }
  },
  {
    "id": "g-err-q29",
    "t": "single",
    "d": 3,
    "s": [
      "g-err-integrity"
    ],
    "p": "Thousands of identical errors fill the disk. Which measure fits?",
    "o": [
      "Rate-limit while keeping a counter",
      "Disable all of the application logging completely",
      "Delete the security trail",
      "Show errors to visitors"
    ],
    "e": "The information is kept, frequency included, without saturating storage.",
    "w": {
      "1": "You would go blind in the middle of an attack.",
      "2": "Evidence would be destroyed.",
      "3": "That exposes details without helping the disk."
    }
  },
  {
    "id": "g-err-q30",
    "t": "open",
    "d": 3,
    "s": [
      "g-err-failclosed",
      "g-err-messages"
    ],
    "p": "Review: “try: check() except: pass” before a sensitive action. Explain the risk and propose a fix.",
    "m": "The error is swallowed and the action runs without a check. Catch expected errors, refuse, log without secrets, let the rest rise, and add an outage test.",
    "c": [
      "Identifies the fail-open",
      "Refuses and logs",
      "Plans a test"
    ],
    "e": "The shortest code is the most dangerous here: it turns every failure into consent."
  },
  {
    "id": "g-err-q31",
    "t": "open",
    "d": 2,
    "s": [
      "g-err-logging",
      "g-err-integrity"
    ],
    "p": "You find session tokens in the logs. What do you do?",
    "m": "Revoke the affected sessions, fix the code to mask, purge copies according to the rules, restrict access, check for suspicious use and add an automated check.",
    "c": [
      "Revokes the tokens",
      "Fixes the source",
      "Handles copies and monitors"
    ],
    "e": "The secret has already travelled: fixing the source is not enough, it must be invalidated."
  },
  {
    "id": "g-err-q32",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-messages",
      "g-err-integrity"
    ],
    "p": "What is the reference shown with an error message for?",
    "o": [
      "Finding the matching log entry",
      "Replacing a password that was lost",
      "Encrypting the response sent",
      "Counting site visitors"
    ],
    "e": "Support links the complaint to the technical detail without exposing anything.",
    "w": {
      "1": "It grants no access.",
      "2": "It does not protect transport.",
      "3": "Traffic is tracked with separate tools."
    }
  },
  {
    "id": "g-err-q33",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-failclosed",
      "g-err-resources"
    ],
    "p": "A timeout occurs during a permission check. How should it be treated?",
    "o": [
      "As a failure: refuse access",
      "As an implicit success",
      "As an error to ignore",
      "As a signal to retry forever"
    ],
    "e": "No answer is not consent; retries stay bounded. The refusal policy applies to slowness too.",
    "w": {
      "1": "Nothing has been confirmed.",
      "2": "The check would never have happened.",
      "3": "That would exhaust resources."
    }
  },
  {
    "id": "g-err-q34",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-err-logging"
    ],
    "p": "The more personal data a log holds, the more useful and risk-free it is.",
    "v": false,
    "e": "Each extra item increases the impact of a leak and the legal obligations."
  },
  {
    "id": "g-err-q35",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-integrity",
      "g-err-failclosed"
    ],
    "p": "Why write a test for a rare error path?",
    "o": [
      "Otherwise it never runs before the incident",
      "Running tests then makes any outage impossible",
      "It removes the need for logs",
      "It speeds up the database"
    ],
    "e": "Code never executed often holds bugs, and here they affect security.",
    "w": {
      "1": "A test removes no outage.",
      "2": "Logs remain necessary in production.",
      "3": "Performance is not the point."
    }
  },
  {
    "id": "g-err-q36",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-messages",
      "g-err-failclosed"
    ],
    "p": "What is the role of a central error handler?",
    "o": [
      "Log then answer in a neutral way",
      "Hide the errors without ever recording them",
      "Allow any failed operation",
      "Show the detail to every visitor"
    ],
    "e": "It makes the safe behaviour the same for every unexpected error in the application.",
    "w": {
      "1": "With no record nothing can be analysed.",
      "2": "Failure would become a free pass.",
      "3": "Internal information would leak."
    }
  },
  {
    "id": "g-err-q37",
    "t": "multi",
    "d": 2,
    "s": [
      "g-err-failclosed",
      "g-err-messages"
    ],
    "p": "Which patterns should alert a code reviewer? (several answers)",
    "o": [
      "An empty catch block",
      "Consent returned after an error",
      "An exception sent to the client",
      "A clearly named variable",
      "A documented outage test"
    ],
    "k": 3,
    "e": "The first three patterns hide the failure, permit the action or disclose internal detail.",
    "w": {
      "3": "That is good practice instead.",
      "4": "That test protects against the problem."
    }
  },
  {
    "id": "g-err-q38",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-logging",
      "g-err-integrity"
    ],
    "p": "Filing every event at “error” level helps spot serious incidents.",
    "v": false,
    "e": "Serious events drown in the mass of entries: the levels must tell them apart."
  },
  {
    "id": "g-err-q39",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Which event justifies alerting someone immediately?",
    "o": [
      "The failure of a security component",
      "A date typed in a badly formed format",
      "A single missing page",
      "A user signing out"
    ],
    "e": "While it stays down, checks are either missing or legitimate users are blocked.",
    "w": {
      "1": "That is an ordinary input mistake.",
      "2": "An isolated case is commonplace.",
      "3": "That is normal operation."
    }
  },
  {
    "id": "g-err-q40",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-integrity",
      "g-err-failclosed"
    ],
    "p": "A static analysis tool alone correctly decides whether to refuse or degrade.",
    "v": false,
    "e": "It spots patterns but knows nothing of each function’s business stake."
  },
  {
    "id": "g-err-q41",
    "t": "single",
    "d": 3,
    "s": [
      "g-err-resources",
      "g-err-failclosed"
    ],
    "p": "A third-party service answers very slowly and requests pile up. Which measure comes first?",
    "o": [
      "Set a timeout with safe failure",
      "Wait for every reply forever",
      "Retry every call without limit",
      "Remove logging of the calls"
    ],
    "e": "The timeout frees resources and the planned refusal or degradation applies.",
    "w": {
      "1": "Resources would eventually run out.",
      "2": "The third party’s load would get worse.",
      "3": "Visibility on the incident would be lost."
    }
  },
  {
    "id": "g-err-q42",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-resources"
    ],
    "p": "What does automatic lock release protect against?",
    "o": [
      "A lasting deadlock after an error",
      "Theft of the application source code",
      "A screen failure",
      "Reading of the logs"
    ],
    "e": "Without release on the error path, later operations stay blocked.",
    "w": {
      "1": "A lock does not protect source code.",
      "2": "Hardware is not concerned.",
      "3": "Read permissions are separate."
    }
  }
];
