# Métriques de qualité du contenu

> Fichier généré par `npm run metrics` ; un test vérifie qu’il est à jour. Les métriques **mesurent** (mots, structure, similarité) ; elles ne remplacent pas une relecture pédagogique par un praticien.
> Mots : prose de la leçon (introduction, sections, cas d’usage, erreurs, bonnes pratiques, points clés) ; code et schémas exclus.

## Synthèse

| Mesure | Valeur |
| --- | --- |
| Cours | 127 |
| Mots de leçon, médiane (FR) | 1812 |
| Mots de leçon, minimum / maximum (FR) | 1800 / 2613 |
| Cours de moins de 1 500 mots (FR) | 0 |
| Rapport mots EN / FR, minimum – maximum | 0.79 – 0.93 |
| Cours avec au moins un exercice lié à un laboratoire | 82 |
| Cours sans aucune ressource externe HTTPS | 0 |
| Questions à choix avec « pourquoi c’est faux » (moyenne des cours) | 100 % |
| Explications de mauvaises réponses creuses (« Sans rapport. », « Ce n’est pas son rôle. »), sur le total (FR) | 0 sur 9308 |
| Paires de questions quasi identiques entre cours (similarité ≥ 0,5) | 22 |

## Par cours

| Cours | Mod. | Niv. | Sections | Mots FR | Mots EN | Exercices | dont labo | Ress. | HTTPS | Questions | Types (U unique, M multiple, VF, C courte, O ouverte) | Pourquoi faux | Compétences |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `a-fichiers-programmes-ligne-commande` | A | 1 | 6 | 1832 | 1689 | 4 | 1 | 4 | 4 | 42 | U21 VF8 C5 M5 O3 | 100 % | 5 |
| `a-systemes-fondamentaux` | A | 1 | 9 | 1900 | 1697 | 3 | 1 | 3 | 2 | 45 | U22 VF9 M5 C6 O3 | 100 % | 5 |
| `a-virtualisation-conteneurs` | A | 2 | 7 | 1809 | 1664 | 3 | 1 | 4 | 4 | 42 | U23 VF8 M5 C3 O3 | 100 % | 5 |
| `a-compilation-memoire-execution` | A | 3 | 7 | 1800 | 1611 | 3 | 1 | 4 | 4 | 42 | U23 VF8 M5 C3 O3 | 100 % | 5 |
| `a-isolation-confiance-plateforme` | A | 4 | 7 | 1807 | 1595 | 3 | 0 | 4 | 4 | 42 | U24 M5 VF7 C3 O3 | 100 % | 5 |
| `b-osi-tcpip` | B | 1 | 8 | 1801 | 1676 | 4 | 1 | 4 | 4 | 46 | U25 C6 VF8 M5 O2 | 100 % | 5 |
| `b-ipv4-subnetting` | B | 2 | 8 | 1891 | 1740 | 3 | 1 | 4 | 3 | 46 | U25 C7 M4 VF7 O3 | 100 % | 5 |
| `b-analyse-paquets` | B | 2 | 9 | 1802 | 1573 | 4 | 1 | 4 | 4 | 41 | U27 VF6 M3 C3 O2 | 100 % | 5 |
| `b-commutation-vlan-ipv6` | B | 2 | 6 | 1803 | 1589 | 3 | 1 | 5 | 5 | 42 | U24 VF8 C4 M4 O2 | 100 % | 5 |
| `b-diagnostic-reseau` | B | 2 | 6 | 1887 | 1630 | 3 | 1 | 4 | 4 | 40 | U23 VF10 O2 C2 M3 | 100 % | 4 |
| `b-messagerie-spf-dkim-dmarc` | B | 2 | 8 | 1956 | 1674 | 3 | 1 | 6 | 6 | 42 | U22 VF9 C4 M4 O3 | 100 % | 4 |
| `b-routage-dns-dhcp-nat` | B | 2 | 6 | 2331 | 2112 | 3 | 1 | 5 | 5 | 42 | U18 C6 VF9 M6 O3 | 100 % | 5 |
| `b-perimetre-vpn-wifi` | B | 3 | 5 | 2033 | 1826 | 3 | 1 | 5 | 5 | 42 | U18 VF10 M6 C5 O3 | 100 % | 5 |
| `b-routage-dynamique-ospf-bgp` | B | 3 | 8 | 1901 | 1615 | 3 | 0 | 5 | 5 | 42 | U25 VF8 C4 M3 O2 | 100 % | 4 |
| `b-securite-dns-dnssec` | B | 3 | 8 | 1981 | 1648 | 3 | 1 | 7 | 7 | 43 | U23 VF11 C4 O2 M3 | 100 % | 4 |
| `b-defense-reseau-avancee` | B | 4 | 6 | 2454 | 2152 | 3 | 0 | 5 | 5 | 42 | U19 VF8 C5 M6 O4 | 100 % | 6 |
| `c-shell-paquets-automatisation` | C | 1 | 6 | 1997 | 1782 | 4 | 1 | 5 | 5 | 42 | U20 C6 VF8 O3 M5 | 100 % | 5 |
| `c-linux-reseau-nftables` | C | 2 | 9 | 1805 | 1545 | 4 | 1 | 4 | 4 | 42 | U26 VF9 M3 C2 O2 | 100 % | 5 |
| `c-linux-disques-sauvegardes` | C | 2 | 9 | 1806 | 1618 | 3 | 1 | 4 | 4 | 40 | U25 VF6 C3 M4 O2 | 100 % | 5 |
| `c-linux-permissions` | C | 2 | 9 | 1803 | 1631 | 3 | 1 | 4 | 4 | 46 | C7 U22 VF8 M5 O4 | 100 % | 5 |
| `c-systemd-journaux-confinement` | C | 3 | 9 | 1842 | 1666 | 4 | 1 | 5 | 5 | 45 | U22 VF8 M5 C6 O4 | 100 % | 5 |
| `c-linux-securite-avancee` | C | 4 | 6 | 2503 | 2240 | 3 | 1 | 7 | 7 | 42 | U19 C5 VF8 M6 O4 | 100 % | 6 |
| `d-windows-fondamentaux` | D | 1 | 7 | 1802 | 1598 | 3 | 1 | 5 | 5 | 42 | U19 VF9 C7 M5 O2 | 100 % | 6 |
| `d-powershell-defense` | D | 2 | 11 | 1811 | 1514 | 4 | 1 | 4 | 4 | 40 | U23 VF8 C4 M3 O2 | 100 % | 5 |
| `d-windows-poste-durcissement` | D | 2 | 6 | 2054 | 1809 | 3 | 1 | 7 | 7 | 42 | U18 VF8 C6 M6 O4 | 100 % | 5 |
| `d-ad-authentification` | D | 3 | 6 | 2006 | 1742 | 3 | 1 | 5 | 5 | 42 | U19 VF8 C7 M5 O3 | 100 % | 5 |
| `d-windows-server-pki-durcissement` | D | 3 | 6 | 2189 | 1880 | 4 | 1 | 6 | 6 | 42 | U17 VF10 M7 C5 O3 | 100 % | 5 |
| `d-windows-defense-avancee` | D | 4 | 6 | 2490 | 2219 | 4 | 1 | 6 | 6 | 42 | U19 VF8 C6 M6 O3 | 100 % | 6 |
| `e-crypto-fondamentaux` | E | 1 | 6 | 1839 | 1646 | 4 | 1 | 4 | 4 | 42 | U21 VF10 C6 M3 O2 | 100 % | 6 |
| `e-certificats-exploitation` | E | 2 | 9 | 1808 | 1610 | 4 | 1 | 4 | 4 | 41 | U27 VF7 C3 M2 O2 | 100 % | 5 |
| `e-hachage-mots-de-passe` | E | 2 | 6 | 1985 | 1725 | 3 | 1 | 7 | 7 | 42 | U18 VF9 M6 C6 O3 | 100 % | 6 |
| `e-chiffrement-tls-pki` | E | 3 | 6 | 2375 | 2138 | 3 | 1 | 7 | 7 | 42 | U17 VF9 M6 C7 O3 | 100 % | 6 |
| `e-crypto-appliquee-avancee` | E | 4 | 6 | 2613 | 2344 | 4 | 1 | 6 | 6 | 42 | U20 VF8 M5 C6 O3 | 100 % | 6 |
| `e-post-quantique-migration` | E | 4 | 7 | 1830 | 1555 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 6 |
| `f-web-fondamentaux` | F | 1 | 7 | 1804 | 1617 | 3 | 1 | 5 | 5 | 42 | U21 C5 VF8 M6 O2 | 100 % | 6 |
| `f-injections-xss` | F | 2 | 9 | 1803 | 1614 | 4 | 1 | 4 | 4 | 46 | U23 VF8 M6 C6 O3 | 100 % | 6 |
| `f-televersement-fichiers` | F | 3 | 11 | 1805 | 1546 | 4 | 1 | 4 | 4 | 40 | U23 M3 VF8 C4 O2 | 100 % | 5 |
| `f-securite-api` | F | 3 | 6 | 1916 | 1647 | 3 | 1 | 4 | 4 | 40 | U24 VF9 M3 O2 C2 | 100 % | 4 |
| `f-acces-sessions-ssrf` | F | 3 | 7 | 1903 | 1656 | 3 | 0 | 6 | 6 | 42 | U17 VF9 M8 O3 C5 | 100 % | 7 |
| `f-xxe-rfi-clickjacking-race` | F | 3 | 7 | 1818 | 1594 | 4 | 1 | 5 | 5 | 42 | U18 M6 VF9 C6 O3 | 100 % | 6 |
| `f-web-defense-avancee` | F | 4 | 6 | 1977 | 1771 | 4 | 1 | 7 | 7 | 42 | U21 VF8 M6 C5 O2 | 100 % | 6 |
| `g-git-securite` | G | 1 | 10 | 1812 | 1546 | 3 | 1 | 4 | 4 | 41 | U24 VF8 C4 M3 O2 | 100 % | 5 |
| `g-code-securise-bases` | G | 1 | 9 | 1803 | 1571 | 3 | 2 | 5 | 5 | 45 | U23 VF8 C6 M6 O2 | 100 % | 6 |
| `g-code-sur-langages` | G | 2 | 8 | 1800 | 1586 | 3 | 0 | 5 | 5 | 42 | VF8 U19 M6 C6 O3 | 100 % | 6 |
| `g-erreurs-journalisation-sures` | G | 3 | 10 | 1814 | 1547 | 4 | 1 | 5 | 5 | 42 | U25 VF9 C2 M4 O2 | 100 % | 5 |
| `g-securite-mobile` | G | 3 | 6 | 1805 | 1535 | 3 | 1 | 4 | 4 | 40 | U24 VF9 M3 C2 O2 | 100 % | 4 |
| `g-vulnerabilites-memoire` | G | 3 | 9 | 1802 | 1613 | 5 | 2 | 4 | 4 | 42 | U19 VF8 C6 M6 O3 | 100 % | 6 |
| `g-code-securise-avance` | G | 4 | 6 | 1862 | 1627 | 3 | 0 | 7 | 7 | 42 | U22 VF7 C5 M5 O3 | 100 % | 6 |
| `h-pentest-initiation` | H | 1 | 7 | 1802 | 1594 | 3 | 0 | 6 | 6 | 42 | U22 VF8 C5 M5 O2 | 100 % | 6 |
| `h-reconnaissance-osint` | H | 2 | 10 | 1809 | 1529 | 3 | 0 | 4 | 4 | 42 | U24 M5 VF9 C2 O2 | 100 % | 5 |
| `h-rapport-remediation` | H | 2 | 10 | 1810 | 1565 | 3 | 1 | 3 | 3 | 42 | U25 VF9 M3 C3 O2 | 100 % | 5 |
| `h-pentest-methodologie` | H | 2 | 9 | 1904 | 1773 | 3 | 1 | 4 | 4 | 45 | U22 VF8 M5 C7 O3 | 100 % | 6 |
| `h-execution-outils-equipes` | H | 3 | 7 | 2005 | 1825 | 3 | 0 | 5 | 5 | 42 | U21 VF8 M6 O3 C4 | 100 % | 6 |
| `h-pentest-avance` | H | 4 | 6 | 1868 | 1649 | 3 | 0 | 5 | 5 | 42 | U21 VF8 C5 M6 O2 | 100 % | 6 |
| `i-soc-initiation` | I | 1 | 9 | 1801 | 1632 | 3 | 0 | 4 | 4 | 46 | U25 VF8 C6 M5 O2 | 100 % | 6 |
| `i-reponse-hameconnage` | I | 1 | 11 | 1805 | 1533 | 4 | 1 | 4 | 4 | 41 | U25 M3 VF9 C2 O2 | 100 % | 5 |
| `i-siem-correlation` | I | 2 | 11 | 1808 | 1517 | 4 | 1 | 4 | 4 | 42 | U24 VF8 M5 C3 O2 | 100 % | 5 |
| `i-soc-detection` | I | 2 | 7 | 1825 | 1635 | 4 | 1 | 4 | 4 | 42 | U22 M6 C5 VF7 O2 | 100 % | 6 |
| `i-threat-hunting` | I | 3 | 7 | 1817 | 1584 | 3 | 0 | 5 | 5 | 42 | U21 VF8 C5 M6 O2 | 100 % | 6 |
| `i-detection-avancee` | I | 4 | 7 | 1803 | 1593 | 4 | 2 | 5 | 5 | 42 | U21 VF8 C5 M6 O2 | 100 % | 6 |
| `j-forensique-initiation` | J | 1 | 9 | 1802 | 1636 | 4 | 2 | 4 | 4 | 46 | U25 VF8 C6 M5 O2 | 100 % | 6 |
| `j-forensique-principes` | J | 2 | 9 | 1839 | 1670 | 4 | 1 | 4 | 4 | 45 | U23 VF8 C6 O2 M6 | 100 % | 6 |
| `j-analyse-maliciels-investigation` | J | 3 | 7 | 1854 | 1683 | 3 | 0 | 5 | 5 | 42 | U21 VF8 M6 C5 O2 | 100 % | 6 |
| `j-memoire-artefacts-linux` | J | 3 | 8 | 1802 | 1593 | 3 | 0 | 5 | 5 | 42 | U21 C5 VF8 M6 O2 | 100 % | 6 |
| `j-forensique-windows` | J | 3 | 10 | 1811 | 1491 | 4 | 1 | 4 | 4 | 42 | U25 VF9 M4 C2 O2 | 100 % | 5 |
| `j-forensique-avancee` | J | 4 | 6 | 1896 | 1690 | 5 | 1 | 5 | 5 | 42 | U22 VF7 C5 M6 O2 | 100 % | 6 |
| `k-malware-initiation` | K | 1 | 9 | 1805 | 1555 | 3 | 1 | 4 | 4 | 46 | U25 VF8 C6 M5 O2 | 100 % | 6 |
| `k-malware-analyse` | K | 2 | 10 | 1806 | 1595 | 4 | 1 | 4 | 4 | 45 | U23 VF8 C6 M6 O2 | 100 % | 6 |
| `k-rancongiciel-preparation` | K | 2 | 11 | 1802 | 1543 | 3 | 1 | 4 | 4 | 41 | U22 M4 VF10 C3 O2 | 100 % | 5 |
| `k-retro-ingenierie-defensive` | K | 3 | 7 | 1905 | 1695 | 3 | 0 | 5 | 5 | 42 | U21 VF8 M6 C5 O2 | 100 % | 6 |
| `k-malware-avance` | K | 4 | 7 | 1801 | 1565 | 3 | 0 | 5 | 5 | 42 | U21 VF8 C5 M6 O2 | 100 % | 6 |
| `l-cloud-initiation` | L | 1 | 8 | 1829 | 1595 | 3 | 1 | 3 | 3 | 45 | U23 VF8 C6 M6 O2 | 100 % | 6 |
| `l-cloud-iam` | L | 2 | 9 | 1800 | 1516 | 3 | 1 | 4 | 4 | 46 | U24 VF8 C6 O2 M6 | 100 % | 6 |
| `l-conteneurs-kubernetes` | L | 3 | 8 | 1803 | 1583 | 4 | 1 | 4 | 4 | 45 | U23 M6 VF8 C6 O2 | 100 % | 5 |
| `l-devsecops-pipeline` | L | 3 | 9 | 1803 | 1609 | 4 | 1 | 4 | 4 | 45 | U23 VF8 M6 O2 C6 | 100 % | 5 |
| `l-secure-sdlc-menaces` | L | 3 | 8 | 1824 | 1561 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `l-multicloud-serverless-hybride` | L | 3 | 7 | 1959 | 1700 | 3 | 0 | 5 | 5 | 42 | U21 C5 O2 VF8 M6 | 100 % | 6 |
| `l-cloud-avance` | L | 4 | 7 | 1803 | 1541 | 3 | 0 | 5 | 5 | 42 | U21 VF8 M6 C5 O2 | 100 % | 6 |
| `l-supply-chain-provenance` | L | 4 | 8 | 1843 | 1599 | 4 | 1 | 3 | 3 | 43 | U24 M5 VF8 C4 O2 | 100 % | 7 |
| `l-kubernetes-cluster-avance` | L | 4 | 7 | 1840 | 1451 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `m-gouvernance-initiation` | M | 1 | 9 | 1801 | 1596 | 3 | 1 | 3 | 3 | 45 | U23 VF8 C6 M6 O2 | 100 % | 6 |
| `m-risques-conformite` | M | 2 | 9 | 1807 | 1590 | 3 | 2 | 4 | 4 | 45 | U24 M6 VF8 C5 O2 | 100 % | 6 |
| `m-gouvernance-operationnelle` | M | 2 | 8 | 1802 | 1556 | 3 | 1 | 5 | 5 | 42 | U21 M6 VF8 C5 O2 | 100 % | 6 |
| `m-audit-interne-iso27001` | M | 3 | 8 | 1831 | 1591 | 4 | 1 | 3 | 3 | 43 | U24 M5 VF8 C4 O2 | 100 % | 7 |
| `m-ebios-pratique` | M | 3 | 8 | 1876 | 1674 | 3 | 0 | 4 | 4 | 45 | U24 VF8 C5 M6 O2 | 100 % | 6 |
| `m-risque-tiers-tprm` | M | 3 | 8 | 1800 | 1590 | 3 | 0 | 3 | 3 | 43 | U24 M5 VF8 C4 O2 | 100 % | 7 |
| `m-crise-cyber-resilience` | M | 4 | 8 | 1802 | 1559 | 4 | 1 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 6 |
| `m-gouvernance-avancee` | M | 4 | 7 | 1802 | 1569 | 3 | 0 | 5 | 5 | 42 | U21 VF8 M6 C5 O2 | 100 % | 6 |
| `n-ot-iot-initiation` | N | 1 | 9 | 1803 | 1548 | 3 | 0 | 3 | 3 | 46 | U24 VF8 C6 M6 O2 | 100 % | 6 |
| `n-ics-modbus` | N | 2 | 7 | 1875 | 1666 | 3 | 2 | 4 | 4 | 46 | U24 VF8 M6 C6 O2 | 100 % | 5 |
| `n-iot-firmware` | N | 3 | 8 | 1800 | 1566 | 3 | 0 | 4 | 4 | 45 | U23 M6 VF8 C6 O2 | 100 % | 5 |
| `n-automobile-profinet` | N | 3 | 8 | 1802 | 1545 | 3 | 0 | 5 | 5 | 42 | U21 VF8 M6 O2 C5 | 100 % | 6 |
| `n-ot-securite-avancee` | N | 4 | 7 | 1802 | 1572 | 3 | 0 | 4 | 4 | 42 | U21 VF8 M6 C5 O2 | 100 % | 6 |
| `o-identite-initiation` | O | 1 | 9 | 1801 | 1531 | 3 | 1 | 3 | 3 | 46 | U24 VF8 C6 M6 O2 | 100 % | 6 |
| `o-cycle-vie-acces` | O | 2 | 10 | 1801 | 1524 | 3 | 1 | 3 | 3 | 42 | U24 VF9 M4 C3 O2 | 100 % | 5 |
| `o-acces-pratique` | O | 2 | 9 | 1822 | 1583 | 4 | 1 | 3 | 3 | 45 | U23 VF8 C6 M6 O2 | 100 % | 6 |
| `o-comptes-privileges-pam` | O | 3 | 8 | 1817 | 1541 | 4 | 1 | 4 | 4 | 42 | M6 U21 VF8 C5 O2 | 100 % | 6 |
| `o-identite-mfa-oauth` | O | 3 | 8 | 1812 | 1575 | 3 | 1 | 4 | 4 | 45 | U23 M6 VF8 C6 O2 | 100 % | 5 |
| `o-identite-avancee` | O | 4 | 10 | 1902 | 1677 | 3 | 1 | 3 | 3 | 45 | U24 VF8 C5 M6 O2 | 100 % | 6 |
| `p-recherche-initiation` | P | 1 | 8 | 1805 | 1597 | 3 | 0 | 3 | 3 | 42 | U21 VF8 C5 M6 O2 | 100 % | 5 |
| `p-analyse-pratique` | P | 2 | 9 | 1802 | 1600 | 4 | 1 | 3 | 3 | 42 | U21 VF8 C5 M6 O2 | 100 % | 5 |
| `p-verification-avancee` | P | 3 | 8 | 1802 | 1604 | 3 | 0 | 3 | 3 | 42 | U21 VF8 C5 M6 O2 | 100 % | 5 |
| `p-fuzzing-recherche` | P | 4 | 8 | 1803 | 1628 | 3 | 1 | 4 | 4 | 42 | U21 VF8 C5 M6 O2 | 100 % | 6 |
| `p-materiel-zero-trust-confidentiel` | P | 4 | 7 | 1911 | 1671 | 3 | 0 | 5 | 5 | 42 | U21 M6 VF8 C5 O2 | 100 % | 6 |
| `q-ia-initiation` | Q | 1 | 8 | 1802 | 1580 | 3 | 1 | 3 | 3 | 46 | U24 VF8 C6 M6 O2 | 100 % | 5 |
| `q-ia-pratique` | Q | 2 | 8 | 1801 | 1608 | 3 | 1 | 3 | 3 | 45 | U23 VF8 C6 M6 O2 | 100 % | 5 |
| `q-ia-defense-ml` | Q | 3 | 8 | 1802 | 1550 | 5 | 1 | 4 | 4 | 42 | U21 VF8 C5 M6 O2 | 100 % | 6 |
| `q-llm-rag-architecture` | Q | 3 | 8 | 2231 | 1895 | 6 | 2 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `q-securite-llm` | Q | 3 | 9 | 1865 | 1600 | 3 | 0 | 4 | 4 | 45 | U24 VF8 C5 M6 O2 | 100 % | 5 |
| `q-gouvernance-audit-ia` | Q | 4 | 7 | 1870 | 1541 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `q-red-teaming-methodologie` | Q | 4 | 7 | 1810 | 1572 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `q-securite-ia-avancee` | Q | 4 | 8 | 1802 | 1570 | 3 | 0 | 4 | 4 | 42 | U22 VF8 C4 M6 O2 | 100 % | 5 |
| `q-agents-mcp-securite` | Q | 4 | 8 | 2096 | 1774 | 4 | 1 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `r-certifications-preparation` | R | 1 | 8 | 1802 | 1621 | 3 | 1 | 4 | 4 | 48 | U22 VF11 M7 C5 O3 | 100 % | 4 |
| `r-preparation-fondamentaux` | R | 2 | 9 | 1800 | 1641 | 3 | 1 | 3 | 3 | 42 | U21 VF8 C5 M6 O2 | 100 % | 5 |
| `r-preparation-pratique` | R | 3 | 9 | 1802 | 1582 | 4 | 1 | 3 | 3 | 42 | U22 VF8 C5 M5 O2 | 100 % | 5 |
| `r-certifications-expertes` | R | 4 | 8 | 1832 | 1609 | 3 | 0 | 3 | 3 | 42 | U22 VF8 M6 C4 O2 | 100 % | 5 |
| `s-cadre-juridique-numerique` | S | 1 | 10 | 2482 | 2163 | 3 | 0 | 5 | 5 | 42 | U22 M6 VF8 C4 O2 | 100 % | 5 |
| `s-rgpd-pratique` | S | 2 | 9 | 2583 | 2184 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 6 |
| `s-normes-management` | S | 2 | 8 | 1802 | 1514 | 4 | 1 | 3 | 3 | 42 | U22 M5 VF9 C4 O2 | 100 % | 7 |
| `s-ai-act-conformite` | S | 3 | 8 | 2107 | 1773 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `s-dora-resilience` | S | 3 | 8 | 1802 | 1493 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 6 |
| `s-nis2-france` | S | 3 | 9 | 2247 | 1865 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `s-rgpd-ia-donnees` | S | 3 | 7 | 1952 | 1675 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `s-ai-act-haut-risque-dossier` | S | 4 | 8 | 2010 | 1716 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |
| `s-conformite-multi-referentiels` | S | 4 | 8 | 1935 | 1634 | 3 | 0 | 4 | 4 | 42 | U23 M5 VF8 C4 O2 | 100 % | 6 |
| `s-cra-produits-numeriques` | S | 4 | 8 | 1985 | 1674 | 3 | 0 | 3 | 3 | 42 | U23 M5 VF8 C4 O2 | 100 % | 7 |

## Questions quasi identiques entre cours (similarité ≥ 0,5)

| Similarité | Question A | Question B | Décision de revue |
| --- | --- | --- | --- |
| 1.00 | `b-ipv4-subnetting/ipv4-q2` | `b-ipv4-subnetting/ipv4-q18` | Complémentaire : même gabarit, préfixes différents (/20 puis /24), difficulté croissante |
| 0.80 | `b-ipv4-subnetting/ipv4-q3` | `b-ipv4-subnetting/ipv4-q19` | Complémentaire : /27 en saisie, /28 en choix, calcul différent |
| 0.67 | `h-pentest-initiation/pti-q25` | `h-pentest-methodologie/pt-q6` | Complémentaire : états Nmap différents (open / filtered) |
| 0.67 | `s-ai-act-conformite/aia-q23` | `s-cra-produits-numeriques/cra-q24` | Proximité justifiée : rôles de deux règlements distincts |
| 0.63 | `s-dora-resilience/dor-q32` | `s-nis2-france/nis-q32` | Proximité justifiée : même piège (ISO 27001 ne vaut pas conformité) pour deux textes distincts |
| 0.60 | `i-soc-detection/soc-q31` | `i-soc-initiation/isi-q7` | Complémentaire : rôles N1 et N2 différents |
| 0.60 | `l-conteneurs-kubernetes/k8s-q40` | `n-iot-firmware/iot-q11` | Proximité justifiée : protection des secrets, contextes Kubernetes et objets connectés |
| 0.57 | `k-malware-avance/kma-q18` | `k-retro-ingenierie-defensive/rid-q14` | Proximité de formulation seule : dépendances logicielles / keyloggers |
| 0.57 | `k-retro-ingenierie-defensive/rid-q14` | `n-ot-iot-initiation/noi-q33` | Proximité de formulation seule : keyloggers / clés USB |
| 0.50 | `a-virtualisation-conteneurs/virt-q32` | `f-web-fondamentaux/fwf-q32` | Proximité de formulation seule : images de conteneurs / composants obsolètes |
| 0.50 | `b-ipv4-subnetting/ipv4-q4` | `b-ipv4-subnetting/ipv4-q22` | Complémentaire : adresse réseau avec /21 puis /18 (blocs de 8 puis 64) |
| 0.50 | `b-ipv4-subnetting/ipv4-q23` | `b-ipv4-subnetting/ipv4-q41` | Complémentaire : diffusion avec /28 en saisie, /20 en choix |
| 0.50 | `b-perimetre-vpn-wifi/pvw-q12` | `m-risques-conformite/gov-q13` | Proximité de formulation seule (« quelles affirmations sont exactes ») |
| 0.50 | `d-windows-poste-durcissement/wpo-q11` | `m-risques-conformite/gov-q13` | Proximité de formulation seule (« quelles affirmations sont exactes ») |
| 0.50 | `f-xxe-rfi-clickjacking-race/xrc-q25` | `h-pentest-initiation/pti-q15` | Proximité justifiée : autorisation écrite rappelée dans deux démarches (test applicatif, test d’intrusion), à surveiller |
| 0.50 | `h-execution-outils-equipes/heo-q25` | `n-automobile-profinet/apf-q34` | Proximité de formulation seule : Wi-Fi d’entreprise / Profinet |
| 0.50 | `h-execution-outils-equipes/heo-q25` | `n-ot-iot-initiation/noi-q20` | Proximité de formulation seule : Wi-Fi d’entreprise / réseau industriel |
| 0.50 | `i-soc-initiation/isi-q1` | `s-cadre-juridique-numerique/cjn-q4` | Proximité de formulation seule (« rôle principal ») |
| 0.50 | `i-soc-initiation/isi-q33` | `k-malware-initiation/kmi-q25` | Proximité justifiée : réflexes de début d’incident, générique puis rançongiciel sur poste ; options distinctes, à surveiller |
| 0.50 | `k-malware-avance/kma-q18` | `n-ot-iot-initiation/noi-q33` | Proximité de formulation seule : dépendances logicielles / clés USB |
| 0.50 | `n-automobile-profinet/apf-q34` | `n-ot-iot-initiation/noi-q20` | Proximité justifiée : protection d’un réseau industriel, Profinet et cas général |
| 0.50 | `r-certifications-preparation/cert-q17` | `r-certifications-preparation/cert-q18` | Complémentaire : certifications différentes (OSCP, CISSP) |

### Doublons réels remplacés (V1.6.5)

Question de même énoncé et même réponse dans deux cours : la plus avancée ou la moins centrale a été remplacée par une question différente, identifiant, compétence et versions FR/EN conservés.

- k8s-q40 / k8a-q26 : doublon réel (mesures de protection des secrets) ; k8a-q26 remplacée par une question sur le durcissement des images
- dso-q43 / noa-q33 : doublon réel (sigle SBOM) ; noa-q33 remplacée par une question sur la clause de réversibilité
- pqm-q32 / mzt-q28 : doublon réel (mode hybride) ; mzt-q28 remplacée par une question sur les algorithmes menacés
- mgi-q38 / noi-q38 : doublon réel (exercice d’incident) ; noi-q38 remplacée par une question sur le redémarrage des automates
- kmi-q37 / mw-q11 : doublon réel (service d’analyse public) ; mw-q11 remplacée par une question sur l’isolement du poste d’analyse
- qip-q34 / ia-q32 : doublon réel (AI Act) ; ia-q32 remplacée par une question sur le RGPD appliqué aux modèles
- rag-q13 / rtm-q3 : doublon réel (injection indirecte) ; rtm-q3 remplacée par une question sur l’abus d’outils

