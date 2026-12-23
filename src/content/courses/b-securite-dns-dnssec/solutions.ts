import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-securite-dns-dnssec",
  "practice": {
    "diagnostic": {
      "blocks": [
        {
          "t": "p",
          "text": "La réponse existe mais la validation échoue : le problème est DNSSEC, pas l’absence du nom."
        },
        {
          "t": "p",
          "text": "Comparer le DS de la zone parente avec les DNSKEY, et contrôler les dates d’expiration des RRSIG."
        },
        {
          "t": "p",
          "text": "Corriger le DS ou resigner, puis attendre l’expiration des caches ; désactiver la validation chez les utilisateurs n’est pas une correction."
        }
      ]
    },
    "capture": {
      "blocks": [
        {
          "t": "p",
          "text": "Chaque échec se qualifie séparément : une réponse DNS en erreur n’explique pas un refus ou un silence TCP."
        },
        {
          "t": "p",
          "text": "La preuve est le paquet cité, avec son heure et son code de réponse."
        }
      ]
    },
    "cas-inventaire-domaines": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "L’enregistrement vers un service supprimé est prioritaire car il peut être repris par un tiers.",
            "Un domaine inutilisé se conserve et se protège plutôt que d’expirer, pour éviter sa réutilisation."
          ]
        }
      ]
    }
  }
};
