# AI Lab — confidentialité et sécurité

## Ce qui reste sur l’appareil

- Brouillons, soumissions et rapports sont enregistrés uniquement dans IndexedDB (magasin `aiLab`) du navigateur.
- Le moteur d’évaluation s’exécute dans le navigateur. Aucune requête réseau n’est émise par AI Lab : ni envoi de document, ni télémétrie, ni appel à une API d’IA, aucune clé, aucun compte. Un test statique (`src/data/ai-lab/ailab-data.test.ts`) refuse `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `eval`, `new Function` et `innerHTML` dans le moteur, le stockage et l’interface d’AI Lab ; un test e2e vérifie qu’aucune requête ne part vers un autre hôte pendant l’écriture, la soumission, la comparaison et la suppression.
- Les exports (document en `.md`, rapport en `.json` ou `.md`) sont générés dans le navigateur et téléchargés par l’apprenant.
- La sauvegarde complète de l’application (Paramètres) inclut les documents AI Lab, sur demande de l’apprenant.

## Suppression par l’apprenant

- Une soumission : onglet Historique.
- Un laboratoire (brouillon et historique) : onglet Historique.
- Tous les documents AI Lab : page AI Lab.
- Toutes les données de l’application : Paramètres (suppression de la base).

Aucun document d’apprenant n’est versé dans le dépôt : les 27 documents de test sont fictifs et vivent dans `src/core/ai-lab/__fixtures__/`.

## Entrées non fiables

| Entrée | Contrôle |
| --- | --- |
| Fichier importé | Extensions `.md`, `.markdown`, `.txt` ; 200 Ko au maximum ; type MIME texte ; octets nuls refusés ; UTF-8 strict. |
| Texte du document | Normalisé (contrôles et largeur nulle retirés) ; 40 000 caractères au maximum ; balises HTML et schémas `javascript:`, `vbscript:`, `data:` neutralisés avant analyse et affichage. |
| Sauvegarde importée | Format reconnu ; enregistrements AI Lab revalidés (rapport, bornes) ; somme de contrôle des formats 2 et 3. |
| Textes de référence | Des données : jamais interprétés comme des instructions, jamais exécutés. |

L’interface n’utilise ni `innerHTML` ni `dangerouslySetInnerHTML` (interdits par le lint) ; React échappe tout texte. La politique de sécurité du contenu du site (`default-src 'self'`) n’est pas assouplie : AI Lab n’ajoute aucune source externe. Les liens vers les sources officielles s’ouvrent avec `rel="noopener noreferrer"`.

## Ce qu’AI Lab ne fait pas

Il ne détecte pas les secrets : ne collez pas de mot de passe, de clé ou de données personnelles réelles dans un document d’entraînement. Les sociétés des laboratoires sont fictives.
