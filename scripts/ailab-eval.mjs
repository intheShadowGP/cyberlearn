/** Lance l'évaluation du corpus AI Lab et écrit docs/ai-lab-eval/engine-results.json (voir docs/AI_LAB_HUMAN_EVALUATION.md). */
import { spawnSync } from 'node:child_process';
const r = spawnSync('npx', ['vitest', 'run', 'src/core/ai-lab/eval-corpus.test.ts'], { stdio: 'inherit', shell: true, env: { ...process.env, AILAB_EVAL: '1' } });
process.exit(r.status ?? 1);
