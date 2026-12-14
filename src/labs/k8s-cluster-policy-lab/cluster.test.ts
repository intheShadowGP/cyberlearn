import { describe, expect, it } from 'vitest';
import { evaluate, initialConfig, score, type ClusterConfig } from './cluster';

const hardened = (): ClusterConfig => ({
  grants: { 'secrets-get-all': false, 'secrets-list-ns': false, 'pods-create': false, 'pods-exec': false, 'configmaps-get': true },
  defaultDeny: true,
  flows: { 'ingress-web': true, 'web-api': true, 'api-db': true, dns: true, 'web-db': false, 'web-internet': false, 'web-metadata': false },
  profile: 'restricted',
  dbNonRoot: true,
});

describe('laboratoire de durcissement Kubernetes', () => {
  it('la configuration initiale laisse passer toutes les attaques et satisfait les besoins', () => {
    const s = score(evaluate(initialConfig()));
    expect(s.attacks).toBe(0);
    expect(s.requirements).toBe(s.requirementsTotal);
    expect(s.success).toBe(false);
  });

  it('la configuration durcie bloque tout, conserve les besoins et suit les bonnes pratiques', () => {
    const s = score(evaluate(hardened()));
    expect(s).toMatchObject({ attacks: 6, requirements: 6, practices: 2, success: true });
  });

  it('un refus par défaut sans autoriser le DNS casse la résolution de noms', () => {
    const c = hardened();
    c.flows.dns = false;
    const checks = evaluate(c);
    expect(checks.find((x) => x.id === 'req-dns')?.ok).toBe(false);
    expect(score(checks).success).toBe(false);
  });

  it('Baseline suffit à interdire le pod privilégié, Restricted exige une base non-root', () => {
    const c = hardened();
    c.grants['pods-create'] = true;
    c.profile = 'baseline';
    expect(evaluate(c).find((x) => x.id === 'atk-privileged-pod')?.ok).toBe(true);
    c.profile = 'privileged';
    expect(evaluate(c).find((x) => x.id === 'atk-privileged-pod')?.ok).toBe(false);
    c.profile = 'restricted';
    c.dbNonRoot = false;
    expect(evaluate(c).find((x) => x.id === 'req-admission')?.ok).toBe(false);
  });

  it('supprimer le droit de lire la configuration casse l’application', () => {
    const c = hardened();
    c.grants['configmaps-get'] = false;
    expect(evaluate(c).find((x) => x.id === 'req-configmap')?.ok).toBe(false);
  });
});
