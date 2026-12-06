import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "ot-modbus-alert",
  "questions": {
    "sc-otm-q1": {
      "type": "short",
      "accepted": [
        "10.30.0.5"
      ],
      "explanation": "Les deux alertes désignent **10.30.0.5**, qui est le poste d'ingénierie `EWS-02` (source 3). La source 2 montre qu'une session à distance y est ouverte : le lien entre l'accès distant et les écritures est la première corrélation.",
      "refs": [
        "Sources 1 et 3"
      ]
    },
    "sc-otm-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Modbus/TCP ne comporte ni authentification ni chiffrement : l'automate exécute toute commande valide reçue. Mettre à 0 une **consigne de pression** peut avoir un effet physique (arrêt, à-coups, dommages). La sonde, passive, voit ce trafic en clair, d'où l'alerte.",
      "whyWrong": {
        "a": "Les écritures existent en exploitation ; ce sont celles-ci qui sont anormales (source, moment).",
        "b": "La fonction 6 écrit dans l’automate, pas dans la sonde.",
        "d": "Modbus ne chiffre rien : c’est pour cela que la sonde peut lire les commandes."
      },
      "refs": [
        "MITRE ATT&CK for ICS T0836 (Modify Parameter) ; T0855 (Unauthorized Command Message)"
      ]
    },
    "sc-otm-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "L'écart avec le **calendrier d'exploitation** (vendredi 14 h–16 h) et l'absence de second facteur sont les indices les plus nets d'un usage détourné du compte. Le nom du compte ou l'usage d'un outil de configuration sont normaux pour un prestataire ; l'acceptation de la connexion ne prouve rien.",
      "whyWrong": {
        "a": "Une connexion acceptée est aussi celle d’un usage légitime.",
        "b": "Un compte de prestataire est légitime en soi ; c’est son usage hors fenêtre qui interroge.",
        "c": "Les outils de configuration sont précisément ceux d’une maintenance légitime."
      },
      "refs": [
        "Source 2 recoupée avec le calendrier d’exploitation"
      ]
    },
    "sc-otm-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Redémarrer un automate peut **interrompre le procédé** (une station de pompage alimente des usagers), faire perdre l'état et les traces, et le programme ou les paramètres peuvent ne pas être rétablis comme attendu. En OT, on décide avec l'exploitation : état sûr, passage en manuel, puis restauration contrôlée.",
      "refs": [
        "Priorités OT : sûreté et disponibilité avant la sécurité de l’information"
      ]
    },
    "sc-otm-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Le besoin métier est la **lecture** ; autoriser toutes les fonctions laisse passer les **écritures**. Un pare-feu industriel doit filtrer les codes fonction (principe du moindre privilège). Le port 502 est le port normal de Modbus/TCP et les zones doivent communiquer par des conduits contrôlés.",
      "whyWrong": {
        "a": "Les zones communiquent par des conduits : c’est leur filtrage qui est en cause.",
        "c": "Le port 502 est le port usuel de Modbus/TCP.",
        "d": "La règle n’impose aucun chiffrement ; le problème est le filtrage des fonctions."
      },
      "refs": [
        "IEC 62443 : zones et conduits ; filtrage des codes fonction"
      ]
    },
    "sc-otm-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "On coupe l'accès de l'attaquant, on **protège le procédé** avec l'exploitation (état sûr, manuel) et on réduit la surface (filtrage des écritures). Éteindre la station sans concertation peut priver des usagers d'eau et crée un risque : c'est disproportionné.",
      "whyWrong": {
        "a": "Un arrêt brutal et non concerté crée un risque pour le service et pour la sûreté."
      },
      "refs": [
        "Principes de réponse à incident OT : sûreté d’abord, coordination avec l’exploitation"
      ]
    },
    "sc-otm-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "L'incident combine un accès distant faible, un filtrage trop large et la nécessité de détecter les écarts : un **bastion** avec MFA et autorisation à la demande, le **filtrage des fonctions** et la **détection** sur ligne de base y répondent. Remplacer les automates ne règle pas l'accès, couper la sonde supprime la détection, et Modbus n'a pas de mot de passe.",
      "whyWrong": {
        "a": "Changer d’automates ne corrige ni l’accès distant ni le filtrage.",
        "b": "Modbus ne comporte pas de mécanisme de mot de passe.",
        "c": "Désactiver la sonde supprime la visibilité qui a permis de repérer l’incident."
      },
      "refs": [
        "IEC 62443-3-3 ; bonnes pratiques d’accès distant OT"
      ]
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstitution.** Le compte `maint_sous_traitant` se connecte par VPN sans second facteur (07:55), ouvre une session sur le poste d'ingénierie `EWS-02` (07:56) puis lance l'outil de configuration (08:11). Dès 08:12, `EWS-02` écrit sur `API-PUMP1` : la consigne de pression passe à 0, puis quatre paramètres de régulation sont modifiés (08:14)."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Accès initial** : compte d’accès distant d’un tiers utilisé hors fenêtre prévue (T0859, comptes valides).",
        "**Rebond** : session sur le poste d’ingénierie de la zone Supervision.",
        "**Impact potentiel** : modification de consignes et de paramètres de régulation (T0836).",
        "**Cause de facilité** : règle de pare-feu autorisant toutes les fonctions Modbus."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "En OT, la démarche place la **sûreté** et la **disponibilité** en premier : on coupe l'accès, on fait **vérifier le procédé par l'exploitation**, on filtre les écritures, et on évite les réactions brutales (redémarrage, arrêt général) sans concertation."
    },
    {
      "t": "p",
      "text": "**Prévention** : accès distant via bastion avec second facteur, autorisation à la demande et enregistrement ; filtrage des codes fonction entre zones ; détection par ligne de base du trafic ; revue régulière des règles et des comptes de prestataires."
    }
  ]
};
