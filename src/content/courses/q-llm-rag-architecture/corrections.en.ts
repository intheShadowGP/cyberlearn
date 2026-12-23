// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "q-llm-rag-architecture",
  questions: {
    "rag-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "The model handles tokens (words, word fragments, punctuation); context length, cost and limits are measured in tokens.",
      "whyWrong": {
        "a": "The model does not process whole sentences as its basic unit.",
        "b": "Pages are not the processing unit of a language model.",
        "c": "Isolated letters are not the usual unit of current models."
      }
    },
    "rag-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The model computes its answer from everything provided in the context: instructions, retrieved fragments, history and question.",
      "whyWrong": {
        "c": "The context contains far more than the last question alone.",
        "b": "Past answers are only there if they are sent back in the context.",
        "d": "No password is stored in the context window."
      }
    },
    "rag-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "An embedding places contents close in meaning near each other in a vector space.",
      "whyWrong": {
        "c": "An embedding is not encryption: part of the content can be reconstructed.",
        "d": "It is not a compression of the source file.",
        "a": "It has a direct link with the meaning of the text it represents."
      }
    },
    "rag-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "A RAG retrieves relevant document fragments and then gives them to the model so it answers from them.",
      "whyWrong": {
        "b": "It is not a secure access network.",
        "a": "It is not graph recognition but a way of generating answers.",
        "d": "It is not an administrative register but a generation technique."
      }
    },
    "rag-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "The system only inserts into the context the fragments the user can read: control happens before generation.",
      "whyWrong": {
        "a": "An instruction can be bypassed: it is not an access control.",
        "d": "A control in the interface alone can be bypassed through the API.",
        "c": "After the answer is sent, the leak has already happened."
      }
    },
    "rag-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Instructions and contents are concatenated into the same token sequence: nothing guarantees a content stays secret.",
      "whyWrong": {
        "d": "The model does not encrypt its outputs.",
        "a": "Temperature does not make a content secret.",
        "b": "The context is not emptied at each word."
      }
    },
    "rag-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Vectors, metadata and index backups fall under the same rules as source documents, including the GDPR.",
      "whyWrong": {
        "c": "A vector is a series of numbers, not a text file.",
        "d": "The vendor’s signature has no link with anonymization.",
        "b": "Vectors are not public by default."
      }
    },
    "rag-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Vectors from two models do not live in the same space: all fragments must be reindexed with the same model.",
      "whyWrong": {
        "c": "Mixing spaces degrades relevance, it does not improve it.",
        "a": "No automatic recomputation of rights takes place.",
        "b": "Old vectors remain in the index."
      }
    },
    "rag-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "Tenant isolation prevents a forgotten filter from exposing another customer’s data; it is completed by separate rights and keys.",
      "whyWrong": {
        "b": "An optional filter can be forgotten and expose data.",
        "c": "An administrator account removes any separation of rights.",
        "d": "A common password removes traceability and isolation."
      }
    },
    "rag-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Copying rights at indexing, and resynchronizing them when they change, lets you filter retrieval.",
      "whyWrong": {
        "a": "The font colour has no link with rights.",
        "c": "The number of pages does not help control access.",
        "b": "The server machine name is not rights information."
      }
    },
    "rag-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "A poorly split fragment mixes rules or rights; splitting by section with the title as metadata helps precision and rights.",
      "whyWrong": {
        "c": "Chunking encrypts nothing.",
        "a": "Source control remains necessary.",
        "d": "The model price does not depend on chunking in this way."
      }
    },
    "rag-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "Each extra call to the base is a chance to bypass a badly placed filter; rights must be checked at each call.",
      "whyWrong": {
        "b": "Removing the document base removes the RAG.",
        "a": "Disabling filters removes access control.",
        "d": "Stopping indexing adds no step to control."
      }
    },
    "rag-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "Retrieved content enters the context like instructions: a trapped document can steer the model’s behaviour.",
      "whyWrong": {
        "b": "An administration SQL query is not a prompt injection.",
        "a": "A power outage is an operations risk.",
        "c": "An interface colour is not an attack."
      }
    },
    "rag-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "If the interface automatically loads an image whose address contains data, it goes to the attacker’s server.",
      "whyWrong": {
        "c": "A font carries no data outward.",
        "d": "A time zone carries no data.",
        "b": "A wallpaper carries no data."
      }
    },
    "rag-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "An all-powerful service account lets every user reach, through a question, what only the administrator could read.",
      "whyWrong": {
        "d": "Rights limited to one source are good practice.",
        "a": "A list of approved sources is good practice.",
        "b": "A periodic review is good practice."
      }
    },
    "rag-q16": {
      "type": "single",
      "correct": "b",
      "explanation": "Faithfulness measures the share of the answer’s statements backed by the retrieved fragments.",
      "whyWrong": {
        "d": "Display speed is performance, not faithfulness.",
        "a": "The number of employees has no link with faithfulness.",
        "c": "The logo has no link with faithfulness."
      }
    },
    "rag-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "Logs can contain personal data: keep identifiers, with restricted access and limited retention.",
      "whyWrong": {
        "d": "Keeping all content with no limit creates a new potential leak.",
        "b": "Without traces, you can neither audit nor investigate.",
        "a": "A password must never appear in a log."
      }
    },
    "rag-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "The filter must precede ranking and prompt assembly; otherwise forbidden fragments can leak through re-ranking or logs.",
      "whyWrong": {
        "d": "Rights filters are not forbidden.",
        "c": "Re-ranking does not remove rights, it ignores them.",
        "b": "Slowness is not the issue."
      }
    },
    "rag-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Content added or modified in the sources can be retrieved and steer the answer: source control is a countermeasure.",
      "whyWrong": {
        "a": "A denial of service targets availability, not content.",
        "c": "A power failure is an operations risk.",
        "b": "Text colour has no link with the flaw."
      }
    },
    "rag-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "Retrieval uses the requester’s rights and not those of an all-powerful technical account.",
      "whyWrong": {
        "d": "A shared account removes separation of rights.",
        "c": "The model must not decide rights.",
        "a": "Erasing identity prevents applying rights."
      }
    },
    "rag-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "A rights test compares what two accounts obtain for the same questions: proof comes from execution.",
      "whyWrong": {
        "b": "Documentation does not prove actual behaviour.",
        "a": "Satisfaction does not measure leaks.",
        "c": "Speed does not measure leaks."
      }
    },
    "rag-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "A fragment left in the index keeps coming up; a deletion and reindexing procedure with proof is necessary.",
      "whyWrong": {
        "b": "Keeping fragments leaves the document retrievable.",
        "d": "Disabling a button does not delete fragments.",
        "c": "Waiting for a failure is not a procedure."
      }
    },
    "rag-q23": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Documents, connectors and rendered output are attack surfaces. Wallpaper is not.",
      "whyWrong": {
        "a": "Office wallpaper is not an attack surface of a RAG."
      }
    },
    "rag-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Collection, splitting and embeddings are ingestion steps; the final answer belongs to the query phase.",
      "whyWrong": {
        "d": "The final answer happens at query time, not at ingestion."
      }
    },
    "rag-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Rights per fragment, a prior filter and separate indexes strengthen separation. A single administrator account weakens it.",
      "whyWrong": {
        "d": "A single administrator account removes the separation of rights."
      }
    },
    "rag-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Recall, faithfulness and respect for rights are useful measures. Logo popularity is not one.",
      "whyWrong": {
        "c": "Logo popularity measures neither the system’s quality nor its security."
      }
    },
    "rag-q27": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Embeddings enable semantic search and must be protected; they do not make data anonymous and depend on the model.",
      "whyWrong": {
        "c": "An embedding does not anonymize the source data.",
        "b": "Vector spaces differ from one model to another."
      }
    },
    "rag-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The model has no memory of its own: the history is sent back in the context at each call."
    },
    "rag-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An instruction can be bypassed. Access control must apply to the retrieval of fragments."
    },
    "rag-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Vectors and metadata can allow content to be reconstructed: their backups fall under the same rules."
    },
    "rag-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This is indirect injection: retrieved content enters the context as a possible instruction."
    },
    "rag-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Vectors from two models are not comparable: relevance degrades."
    },
    "rag-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Logs can contain personal and confidential data; they must be protected and their retention limited."
    },
    "rag-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Each call is a control point: rights must be checked at each retrieval."
    },
    "rag-q35": {
      "type": "short",
      "accepted": [
        "tokens",
        "token"
      ],
      "explanation": "Chunking splits documents into fragments before computing embeddings, which affects precision and rights."
    },
    "rag-q36": {
      "type": "short",
      "accepted": [
        "vector database",
        "the vector database",
        "vector db"
      ],
      "explanation": "A vector database stores vectors and their metadata and searches for the nearest neighbours."
    },
    "rag-q37": {
      "type": "short",
      "accepted": [
        "chunking",
        "Chunking"
      ],
      "explanation": "Chunking splits documents into fragments before computing embeddings."
    },
    "rag-q38": {
      "type": "short",
      "accepted": [
        "prompt injection",
        "indirect prompt injection",
        "indirect injection"
      ],
      "explanation": "Prompt injection (LLM01) can go through indexed documents: this is called indirect injection."
    },
    "rag-q39": {
      "type": "open",
      "model": "The flaw is the absence of access control at retrieval: the connector uses an all-powerful account and the single index carries no rights, so any question can bring up any fragment. The fix is to copy each document’s rights onto its fragments, to filter retrieval with the user’s identity before ranking, to separate sensitive indexes and to test with two accounts with opposite rights. An instruction to the model does not replace these controls.",
      "criteria": [
        "The missing access control at retrieval is identified.",
        "Rights per fragment and the filter before ranking are cited.",
        "Index or tenant separation is mentioned.",
        "A test with two accounts is proposed."
      ],
      "explanation": "The leak comes from the architecture, not the model: the fix is in retrieval."
    },
    "rag-q40": {
      "type": "open",
      "model": "I would measure retrieval and generation separately. For security, I would test rights with two accounts with opposite rights on the same questions, indirect injection with a harmless trapped document in a test space, exfiltration through the output with a question that pushes the model to produce an image with a loaded address, and consumption with long requests. I would measure the number of leaks (target zero), the share of trapped documents ignored and the detection rate, and rerun these tests at each change of model, embedding, connector or rights.",
      "criteria": [
        "Rights tests with two accounts are described.",
        "Indirect injection and exfiltration are tested.",
        "Quantified measures are defined.",
        "Rerunning at each change is mentioned."
      ],
      "explanation": "Proof comes from repeatable, quantified tests: rights, indirect injection, exfiltration, consumption, at each change."
    },
    "rag-q41": {
      "type": "single",
      "correct": "c",
      "explanation": "Retrieval must filter on the requester’s rights before anything reaches the model.",
      "whyWrong": {
        "b": "Length depends on model and prompt.",
        "d": "Nothing indicates an ingestion refusal.",
        "a": "Mixing does not affect the language."
      }
    },
    "rag-q42": {
      "type": "truefalse",
      "correct": true,
      "explanation": "An indexed document is read by the model: control its origin and treat content as untrusted."
    }
  },
};
