// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "f-securite-api",
  questions: {
    "apis-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "A route that is exposed but absent from the inventory escapes tests, monitoring and fixes.",
      "whyWrong": {
        "c": "That is a removal candidate, but it is known.",
        "b": "The authentication mode does not make a route invisible.",
        "d": "A local test exposes nothing in production."
      }
    },
    "apis-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Logs record what is called in production, including what nobody documented.",
      "whyWrong": {
        "d": "Mockups describe screens, not real calls.",
        "a": "It describes an intention, often outdated.",
        "b": "It represents components, not traffic."
      }
    },
    "apis-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The contract only contains what was written or generated: cross-check it with the gateway, code and logs."
    },
    "apis-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A forgotten version keeps its flaws and rarely receives fixes; retiring it removes that risk."
    },
    "apis-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Without an identified owner, the report has no recipient responsible for the fix.",
      "whyWrong": {
        "c": "It has no effect on handling.",
        "d": "The size of the service designates nobody.",
        "a": "Age does not assign responsibility."
      }
    },
    "apis-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "The server serves the object without checking it belongs to the caller: this is BOLA.",
      "whyWrong": {
        "a": "The value is still a number, no SQL syntax is injected.",
        "c": "No script runs in a browser.",
        "b": "The user acts themselves, with their own session."
      }
    },
    "apis-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Binding the lookup to the server-verified identity prevents serving an out-of-scope object.",
      "whyWrong": {
        "b": "Guessing gets hard, but a known identifier is still accepted.",
        "c": "The request can be replayed outside the app.",
        "d": "A client-supplied value can be forged."
      }
    },
    "apis-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An identifier leaks through logs, links or exports; only the server-side check protects the object."
    },
    "apis-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "Received fields are bound automatically to the object, including those the client should not control.",
      "whyWrong": {
        "c": "No session identifier is forced on the victim.",
        "a": "No file path is manipulated.",
        "d": "A single request is enough, with no race."
      }
    },
    "apis-q10": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Explicit input and output lists prevent a sensitive field from being written or disclosed by default.",
      "whyWrong": {
        "d": "Compression changes size, not the disclosed content.",
        "a": "A different name prevents neither reading nor writing."
      }
    },
    "apis-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "Deny by default turns an oversight into a visible failure rather than a silent hole.",
      "whyWrong": {
        "a": "Any account could then call a sensitive function.",
        "d": "Monitoring notices abuse after the fact.",
        "b": "The network alone does not distinguish roles."
      }
    },
    "apis-q12": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The client is free to send any request: only the server can refuse the operation."
    },
    "apis-q13": {
      "type": "open",
      "model": "With written authorisation and a test environment: two fictitious organisations, one object each, then every inventoried route replayed with the other’s token, for read, update, delete and export. Refusal is expected everywhere and the tests are kept in the pipeline.",
      "criteria": [
        "Authorised scope and fictitious data",
        "Two identities with distinct scopes",
        "All methods and routes, not only reads"
      ],
      "explanation": "The two-account cross test reveals forgotten filters reproducibly."
    },
    "apis-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "No extra proof of possession is asked: a stolen token is directly usable.",
      "whyWrong": {
        "a": "An access token must contain no password.",
        "b": "A plain bearer token is bound to no address.",
        "c": "Transport confidentiality comes from TLS."
      }
    },
    "apis-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "The audience names the intended recipient: accepting a token meant for another service lets it be replayed.",
      "whyWrong": {
        "a": "Character shape has no security value.",
        "b": "The subject is a free identifier.",
        "d": "An asymmetric signature is common and sound."
      }
    },
    "apis-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "An expired token must be rejected; otherwise its short lifetime protects nothing.",
      "whyWrong": {
        "d": "Compression plays no part in validity.",
        "c": "Field order has no effect.",
        "b": "A cookie is not required for a bearer token."
      }
    },
    "apis-q17": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The signature protects integrity, not confidentiality: the content is merely encoded."
    },
    "apis-q18": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The server imposes the list of expected algorithms: the header is controlled by whoever builds the token."
    },
    "apis-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "An embedded key sits inside the app and can be extracted: at best it identifies a program.",
      "whyWrong": {
        "a": "That requires user authentication.",
        "c": "The key can be copied into another program.",
        "b": "The key says nothing about the device."
      }
    },
    "apis-q20": {
      "type": "short",
      "accepted": [
        "aud"
      ],
      "explanation": "`aud` (audience) names the recipient and must match the API receiving the token."
    },
    "apis-q21": {
      "type": "single",
      "correct": "b",
      "explanation": "The scope bounds the client program; ownership of each object still has to be checked.",
      "whyWrong": {
        "a": "That would ignore object-level authorization.",
        "d": "A read scope does not allow writing.",
        "c": "The scope says nothing about the network."
      }
    },
    "apis-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "429 Too Many Requests means a limit is reached, possibly with `Retry-After`.",
      "whyWrong": {
        "a": "401 means missing or invalid authentication.",
        "b": "404 means resource not found.",
        "d": "502 signals a problem with an upstream server."
      }
    },
    "apis-q23": {
      "type": "single",
      "correct": "d",
      "explanation": "Each account sees only one failure: a per-source and a global view are needed.",
      "whyWrong": {
        "c": "It reacts if attempts come from few addresses.",
        "a": "The global rise remains visible.",
        "b": "It prevents that password from existing."
      }
    },
    "apis-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "These bounds limit the work one call can trigger, which a notice does not.",
      "whyWrong": {
        "a": "A warning stops no request."
      }
    },
    "apis-q25": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Stock hoarding or mass accounts respect the format but subvert the business intent."
    },
    "apis-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "This is server-side request forgery: the request leaves from the server’s network position.",
      "whyWrong": {
        "d": "No third-party browser is involved.",
        "c": "Downloading does not touch the signing key.",
        "a": "An outbound request does not change a zone."
      }
    },
    "apis-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "The partner may be compromised or change format: its responses are validated like any input.",
      "whyWrong": {
        "b": "A contract does not guarantee the content.",
        "d": "TLS protects transport, not correctness.",
        "c": "Running received data opens an injection."
      }
    },
    "apis-q28": {
      "type": "single",
      "correct": "b",
      "explanation": "Anyone reading the log could replay a token written in clear.",
      "whyWrong": {
        "d": "It is needed to analyse traffic.",
        "c": "It allows actions to be attributed.",
        "a": "It tells success from refusal."
      }
    },
    "apis-q29": {
      "type": "single",
      "correct": "c",
      "explanation": "Consecutive identifiers are requested by one account and several objects of another organisation are served.",
      "whyWrong": {
        "b": "Responses are successes, not 5xx errors.",
        "d": "No 429 status appears.",
        "a": "No 401 status appears."
      }
    },
    "apis-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A series of refusals is an early signal, before an attempt succeeds."
    },
    "apis-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is bypassed with many sources and penalises users sharing an address."
    },
    "apis-q32": {
      "type": "short",
      "accepted": [
        "bola"
      ],
      "explanation": "BOLA, *Broken Object Level Authorization*, first risk of the 2023 edition."
    },
    "apis-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "A different response depending on whether the object exists informs the attacker.",
      "whyWrong": {
        "c": "On the contrary the refusal must be logged.",
        "b": "The status code does not change the lookup.",
        "d": "The 404 comes precisely from that check."
      }
    },
    "apis-q34": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Signature, issuer, audience and expiry establish validity; length proves nothing.",
      "whyWrong": {
        "b": "Length is not a security property."
      }
    },
    "apis-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Short-lived, service-specific identities are attributable and renew automatically.",
      "whyWrong": {
        "b": "It leaks with the code and is never rotated.",
        "a": "An attacker on the network could call everything.",
        "c": "It leaves with the person and blurs attribution."
      }
    },
    "apis-q36": {
      "type": "single",
      "correct": "b",
      "explanation": "Query flexibility requires field-level authorization and cost bounds.",
      "whyWrong": {
        "c": "Authorization remains essential, per field.",
        "a": "It is most often carried over HTTP.",
        "d": "A typed schema is at the heart of GraphQL."
      }
    },
    "apis-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "Only successes on out-of-scope objects correspond to disclosed data.",
      "whyWrong": {
        "c": "Total volume does not say what leaked.",
        "a": "That would destroy the evidence.",
        "b": "That says nothing about the past."
      }
    },
    "apis-q38": {
      "type": "single",
      "correct": "a",
      "explanation": "OpenAPI describes routes, parameters, responses and authentication mechanisms.",
      "whyWrong": {
        "c": "It describes names and addresses.",
        "b": "It binds an identity to a public key.",
        "d": "It is used to spot files."
      }
    },
    "apis-q39": {
      "type": "open",
      "model": "Check in the logs whether the records are within its scope and whether a legitimate use explains the volume; preserve the traces; throttle or suspend the token; measure out-of-scope access; fix the check or add a limit; inform the people responsible, including data protection if needed.",
      "criteria": [
        "Separate legitimate volume from out-of-scope access",
        "Preserve evidence before touching logs",
        "Contain then fix the cause"
      ],
      "explanation": "Volume is a signal; ownership of the objects establishes severity."
    },
    "apis-q40": {
      "type": "single",
      "correct": "c",
      "explanation": "An explicit refusal signals an error or an attempt at a forbidden write.",
      "whyWrong": {
        "d": "Validation is not about speed.",
        "b": "Token lifetime remains necessary.",
        "a": "Database rights remain useful."
      }
    }
  },
};
