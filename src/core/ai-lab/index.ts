export * from './types';
export { parseDocument, sanitizeDocument, readImportFile, DocImportError, MAX_DOC_CHARS, MAX_IMPORT_BYTES } from './extract';
export { evaluateText, evaluateParsed, ENGINE_VERSION } from './engine';
export { compareReports, formatPoints } from './report';
export type { Comparison, CriterionDelta } from './report';
export { fold, normalizeText } from './normalize';
