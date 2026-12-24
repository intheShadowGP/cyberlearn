import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  scenarioId: 'soc-intrusion-ad',
  "mission": {
    "constraints": [
      "DC01 est un contrôleur de domaine en production : ne proposez pas de l’arrêter sans justifier la continuité de service.",
      "Aucune preuve ne doit être détruite ; chaque affirmation renvoie à une source du dossier."
    ],
    "deliverables": [
      "La chronologie de l’incident, avec la source de chaque fait.",
      "La qualification : comptes et postes touchés, techniques observées, ce qui reste à confirmer.",
      "Le plan de confinement classé par priorité, avec l’effet de chaque mesure.",
      "Un message de cinq lignes pour la direction, sans jargon."
    ],
    "rubric": [
      {
        "criterion": "La chronologie est exacte et chaque fait est rattaché à sa source.",
        "points": 30
      },
      {
        "criterion": "La portée distingue ce qui est prouvé de ce qui est supposé.",
        "points": 25
      },
      {
        "criterion": "Le confinement est proportionné et préserve les preuves.",
        "points": 30
      },
      {
        "criterion": "Le message à la direction est compréhensible et ne promet rien d’invérifié.",
        "points": 15
      }
    ]
  },
  dossier: [
    {
      t: 'callout',
      kind: 'legal',
      title: 'Données fictives',
      text: "Organisation, comptes, adresses et horodatages sont inventés pour l'exercice. Les identifiants d'événements Windows et les formats de journaux sont réels ; les valeurs ne le sont pas.",
    },
    {
      t: 'p',
      text: "Lundi, 10 h. L'EDR lève une alerte de gravité élevée sur **DC01**, le contrôleur de domaine. Vous ouvrez les trois sources ci-dessous pour qualifier l'incident avant d'agir. **Lisez-les : les réponses s'y trouvent ou s'en déduisent.**",
    },
    { t: 'h', text: 'Source 1 — Synthèse de l’alerte EDR' },
    {
      t: 'table',
      head: ['Champ', 'Valeur'],
      rows: [
        ['Hôte', 'DC01 (contrôleur de domaine)'],
        ['Règle déclenchée', 'Authentification anormale suivie d’une modification de groupe sensible'],
        ['Comptes cités', '`m.petit`, `svc_backup`'],
        ['Hôte associé', 'PC-COMPTA-07 — adresse `10.0.8.44`'],
        ['Gravité', 'Élevée'],
      ],
    },
    { t: 'h', text: 'Source 2 — Journal de sécurité de DC01 (extrait)' },
    {
      t: 'code',
      lang: 'text',
      caption: 'Heure · ID d’événement · compte · source · détail',
      code: [
        '08:01:03  4625  m.petit     10.0.8.44  Échec : mauvais mot de passe (0xC000006A), NTLM, type 3',
        '08:01:06  4625  m.petit     10.0.8.44  Échec : mauvais mot de passe (0xC000006A), NTLM, type 3',
        '08:01:09  4625  m.petit     10.0.8.44  Échec : mauvais mot de passe (0xC000006A), NTLM, type 3',
        '08:01:12  4625  m.petit     10.0.8.44  Échec : mauvais mot de passe (0xC000006A), NTLM, type 3',
        '08:02:05  4624  m.petit     10.0.8.44  Ouverture de session type 3 (réseau), NTLM',
        '08:14:02  4769  m.petit     10.0.8.44  Ticket de service demandé : MSSQLSvc/app01, chiffrement 0x17 (RC4-HMAC)',
        '08:14:06  4769  m.petit     10.0.8.44  Ticket de service demandé : HTTP/intra01, chiffrement 0x17 (RC4-HMAC)',
        '08:14:10  4769  m.petit     10.0.8.44  Ticket de service demandé : CIFS/fs02, chiffrement 0x17 (RC4-HMAC)',
        '09:41:07  4624  svc_backup  10.0.8.44  Ouverture de session type 3 (réseau), NTLM',
        '09:43:30  4728  svc_backup  DC01       Membre ajouté au groupe « Admins du domaine » : m.petit',
      ].join('\n'),
    },
    { t: 'h', text: 'Source 3 — Journal du serveur mandataire (trafic sortant de PC-COMPTA-07)' },
    {
      t: 'table',
      head: ['Heure', 'Source', 'Destination', 'Action', 'Octets'],
      rows: [
        ['09:50:00', 'PC-COMPTA-07', '`cdn-sync.example.invalid`', 'POST /u', '812'],
        ['09:55:00', 'PC-COMPTA-07', '`cdn-sync.example.invalid`', 'POST /u', '804'],
        ['10:00:00', 'PC-COMPTA-07', '`cdn-sync.example.invalid`', 'POST /u', '819'],
      ],
    },
  ],
  questions: [
    {
      id: 'sc-ad-q1',
      type: 'short',
      difficulty: 1,
      skills: ['i-triage'],
      prompt: 'Quel poste (nom d’hôte) correspond à l’adresse `10.0.8.44` ? (recoupez la source 1 et la source 2)',
      placeholder: 'ex. NOM-POSTE-00',
    },
    {
      id: 'sc-ad-q2',
      type: 'short',
      difficulty: 2,
      skills: ['d-ad-attacks'],
      prompt: 'D’après la source 2, quel compte a réalisé l’ajout de `m.petit` au groupe « Admins du domaine » (événement 4728) ?',
      placeholder: 'ex. un nom de compte',
    },
    {
      id: 'sc-ad-q3',
      type: 'single',
      difficulty: 3,
      skills: ['d-ad-attacks'],
      prompt: 'Dans la source 2, la rafale de demandes `4769` de tickets de service en chiffrement `0x17 (RC4-HMAC)` est la signature de quelle technique ?',
      options: [
        { id: 'a', text: 'Le Kerberoasting' },
        { id: 'b', text: 'Le pass-the-hash, c’est-à-dire la réutilisation d’une empreinte NTLM volée pour s’authentifier sans le mot de passe' },
        { id: 'c', text: 'Un empoisonnement du cache DNS du contrôleur de domaine' },
        { id: 'd', text: 'La synchronisation normale des mots de passe entre contrôleurs de domaine' },
      ],
    },
    {
      id: 'sc-ad-q4',
      type: 'truefalse',
      difficulty: 2,
      skills: ['d-ad-attacks'],
      prompt: 'L’événement `4728` (ajout de `m.petit` au groupe « Admins du domaine ») constitue à la fois une élévation de privilèges et un moyen de persistance dans le domaine.',
    },
    {
      id: 'sc-ad-q5',
      type: 'single',
      difficulty: 2,
      skills: ['i-triage'],
      prompt: 'Dans la source 3, qu’est-ce qui évoque le plus une communication de type balise (C2) ?',
      options: [
        { id: 'a', text: 'La régularité des requêtes (toutes les 5 minutes) et leur taille quasi constante' },
        { id: 'b', text: 'Le fait que la destination soit un nom de domaine et non une adresse IP numérique' },
        { id: 'c', text: 'L’emploi de la méthode HTTP POST pour les requêtes' },
        { id: 'd', text: 'Le volume total de données, qui est très faible' },
      ],
    },
    {
      id: 'sc-ad-q6',
      type: 'multi',
      difficulty: 2,
      skills: ['i-ir'],
      prompt: 'À ce stade de la qualification, quelles mesures de confinement sont appropriées ? (plusieurs réponses)',
      options: [
        { id: 'a', text: 'Isoler PC-COMPTA-07 du réseau' },
        { id: 'b', text: 'Désactiver les comptes utilisés par l’attaquant et retirer `m.petit` des « Admins du domaine »' },
        { id: 'c', text: 'Bloquer la destination `cdn-sync.example.invalid` sur le serveur mandataire' },
        { id: 'd', text: 'Éteindre DC01 sur-le-champ' },
      ],
    },
    {
      id: 'sc-ad-q7',
      type: 'single',
      difficulty: 2,
      skills: ['i-ir'],
      prompt: 'Sur PC-COMPTA-07, quelle conduite préserve le mieux les preuves ?',
      options: [
        { id: 'a', text: 'L’isoler du réseau, puis capturer la mémoire vive et le disque' },
        { id: 'b', text: 'L’éteindre immédiatement pour stopper l’attaque au plus vite' },
        { id: 'c', text: 'Réinstaller le système d’exploitation sans attendre, afin de le remettre en service rapidement' },
        { id: 'd', text: 'Supprimer les fichiers suspects, puis le laisser en service' },
      ],
    },
  ],
};
