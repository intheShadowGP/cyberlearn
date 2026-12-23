import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-analyse-paquets",
  "practice": {
    "trois-captures": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "A : connexion refusée. Vérifier que le service SSH écoute et la règle de pare-feu (rejet).",
            "B : la connexion s’ouvre puis le client la ferme sans avoir envoyé de données : regarder les journaux du client.",
            "C : le nom n’existe pas pour ce résolveur. Vérifier l’orthographe, la zone et le résolveur utilisé."
          ]
        }
      ]
    },
    "ecrire-filtres": {
      "blocks": [
        {
          "t": "code",
          "lang": "bash",
          "code": "tcpdump -ni eth0 -c 5000 -w web.pcap \"host 192.168.1.20 and host 192.168.1.80 and (tcp port 80 or tcp port 443)\""
        },
        {
          "t": "p",
          "text": "Filtre d’affichage : `tcp.flags.syn == 1 && tcp.flags.ack == 0`. `-c` borne le nombre de paquets."
        }
      ]
    },
    "labo-pcap-triage": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Sans réponse : vérifier le filtrage et capturer côté serveur.",
            "Refusé : vérifier que le service écoute. Nom inconnu : vérifier la saisie et la zone DNS."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Séparer les délais indique si le retard vient du nom, du réseau ou du serveur.",
            "Une capture d’un seul côté ne montre pas ce qui se passe au-delà ; il faut parfois une seconde mesure."
          ]
        }
      ]
    }
  }
};
