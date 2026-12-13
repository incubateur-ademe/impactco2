# Règles du WAF d'Impact CO₂

Ce dossier décrit le WAF Caddy + Coraza qui protégera Impact CO₂ : la préprod d'abord (branche `develop`, app Scalingo `preimpactco2`), puis la prod (branche `main`). Coolify le construit à chaque merge qui le touche, à partir de l'image `ghcr.io/incubateur-ademe/waf-base`, qui vérifie les règles avant de les servir. Tant qu'ops n'a pas créé l'app WAF dans Coolify, ce dossier n'a aucun effet.

Montage direct, sans edge : DNS, répartiteur de charge, VM WAF, puis Scalingo. Le WAF transmet à Scalingo le `Host` de Scalingo (`host_header: upstream` dans l'inventaire de `waf-base`) et réécrit les `Location` absolues que le site construit sur ce `Host`.

| Fichier | Rôle |
| --- | --- |
| `Dockerfile` | deux lignes identiques dans chaque repo, à ne pas modifier |
| `waf.yaml` | zones de rate limit |
| `coraza/config.conf` | niveau de paranoïa, seuil de blocage, méthodes admises |
| `coraza/before.conf` | exclusions conditionnées par un chemin ou un en-tête, règles de durcissement |
| `coraza/after.conf` | exclusions de cibles, chargées après la CRS |

Les règles s'écrivent en SecLang, la syntaxe de la doc CRS sur les exclusions, limitée à des formes en liste blanche. Chaque instruction est précédée d'un commentaire qui en donne la raison. Les formes admises et leurs bornes sont dans `policy/formes.yaml` de `incubateur-ademe/waf-base`.

Toute modification de ce dossier passe par une PR relue par l'équipe `secops`.

## Règles et leur raison

Sans trafic réel, seules les règles que le code justifie sont posées. Les autres viendront des détections de la préprod.

| Règle | Où | Raison | Ce qui la justifie dans le code |
| --- | --- | --- | --- |
| paranoïa 1, seuil 5 | `config.conf`, 30001 | valeurs par défaut de la CRS, écrites pour être explicites | aucune |
| `text/plain` admis avec l'en-tête `Next-Action` | `before.conf`, 31001 | les Server Actions appelées en JavaScript envoient leurs arguments en `text/plain`, que la règle 920420 refuse | `saveFeedback`, `fetchFaqsByTool`, `callGMap`, `nps.ts`, `getMatomoStats`, appelées depuis des composants client |
| argument `source` retiré de 931100, 931120, 934110 et 934190 sous `/iframes/` | `before.conf`, 31010 | `source` porte l'URL de la page hôte : 931100 bloque une page adressée par une IP, 931120 une URL qui finit par `?`, 934110 et 934190 une page locale (`localhost`, `127.x`). Le serveur ne lit jamais cet argument | `iframe/index.js`, ligne 21 ; `integrabook/shared.js`, servi sur `http://localhost:8888` |
| cookies PostHog (`ph_phc_*`) exclus de la CRS | `after.conf` | cookie des préprods voisines (tacct, NGC, qfdmod), renvoyé à `impactco2.incubateur.ademe.dev` par le domaine parent : 942290 bloquait toute la page (403 constaté le 13/12/2026) | impactco2 n'utilise pas PostHog et ne lit jamais ce cookie |
| 1000 requêtes par IP sur 10 s, trois comptes séparés | `waf.yaml` | rafales d'un chargement de page à froid, API au volume inconnu | voir ci-dessous |

Pas de règle 31002 (retrait de 922130 sur les requêtes `Next-Action`) : le site n'a aucune Server Action de formulaire. Les cookies de Matomo (`_pk_id.*`, `_pk_ses.*`), seuls posés par le site, ne contiennent qu'identifiants et horodatages.

## Débit

Requêtes d'un chargement à froid, relevées sur le HTML de la préprod le 13/12/2026, avant exécution du JavaScript :

| Page | JS et CSS (`/_next/static/`) | Images | Liens préchargés par Next.js |
| --- | --- | --- | --- |
| `/` | 25 | 10 | jusqu'à 23 |
| `/outils/transport` | 32 | 14 | jusqu'à 36 |
| iframe comparateur | 30 | 0 | 0 |
| iframe transport | 37 | 1 | jusqu'à 12 |

S'y ajoutent environ 6 polices. Un chargement à froid fait donc 30 à 90 requêtes en quelques secondes. Les fichiers de `/_next/static/` sont servis en `immutable` et ne sont chargés qu'une fois par navigateur.

- `default`, 1000 sur 10 s : une IP partagée (école, entreprise) peut ouvrir une dizaine à une trentaine de pages à froid en 10 s avant un 429.
- zone `statiques` (`/_next/static/`), 1000 sur 10 s : les chunks ne consomment pas le budget des pages et de l'API. La capacité d'une IP partagée en chargements à froid double à peu près.
- zone `api` (`/api/`), 5000 sur 10 s : l'API est appelée de serveur à serveur, avec une clé Bearer facultative ; le WAF ne distingue ses clients que par l'IP. Le volume des plus gros clients n'est pas connu, et le pic de 464 req/s du 10/12/2026 (ADR 0001 de `waf-base`) a pu venir d'une seule IP.

1000 sur 10 s est le plafond par défaut de l'inventaire de `waf-base` (100 événements par seconde). La zone `api` demande `ceilings: { events_per_second: 500 }` sur l'entrée de l'app dans l'inventaire, préprod comme prod : une valeur de `waf.yaml` au-dessus du plafond empêche le WAF de démarrer. Le plafond va jusqu'à 1000.

## Points du socle qui touchent Impact CO₂

- La CRS 4.25.2 inspecte aussi le chemin (règle 932130) : un chunk nommé par route, avec des crochets comme `[slug]`, y prendrait un 403. `next build` passe par Turbopack, le bundler par défaut de Next.js 16, qui nomme ses chunks par empreinte : aucun crochet sur la préprod au 13/12/2026. Passer à `next build --webpack` demande de revérifier les noms.
- Chemin qui contient un segment `.` ou `..`, en clair ou encodé : 403 (règle 10050). Les codes d'intégration alimentation et livraison produisent `/iframes//alimentation` (`data-type="/alimentation"`) : la double barre n'est pas concernée, et Next.js répond 308 vers le chemin propre.
- Plus de 1000 arguments par source (query, formulaire, feuilles d'un JSON) : 400.
- Corps de requête de plus de 12,5 Mio : 413. Le site ne reçoit pas d'envoi de fichier.
- Un domaine absent de l'inventaire de `waf-base` reçoit un 421. HSTS et `nosniff` sont posés quand le site ne les pose pas.

## Ce que les développeurs doivent avoir en tête

- **Server Action de formulaire** (`useActionState`, `<form action={…}>`) : Next.js nomme des champs `1_$ACTION_…`, dont le `:` déclenche la règle 922130. Il faudra alors la règle 31002 du WAF de Nos Gestes Climat, admise depuis `waf-base` 2.2.0.
- **Types de contenu** : hors `application/x-www-form-urlencoded`, `multipart/form-data`, JSON, XML, et `text/plain` avec l'en-tête `Next-Action`, une requête avec corps prend un 403 (920420).
- **Méthodes** : `GET`, `HEAD`, `POST` et `OPTIONS`. `PUT`, `PATCH` ou `DELETE` demanderaient `tx.allowed_methods` dans `config.conf`.
- **Domaines publics** : avec `host_header: upstream`, Next.js voit le `Host` de Scalingo et refuse une Server Action dont l'`Origin` n'est pas listée dans `experimental.serverActions.allowedOrigins`. `next.config.js` y met l'hôte de `NEXT_PUBLIC_URL`, qui doit donc être le domaine public servi par le WAF, suivi d'un redéploiement. Un autre domaine public s'ajoute à cette liste.
- **Paramètre qui porte une URL** : comme `source`, il peut déclencher les règles 931xxx et 934xxx. Le prévoir dans `before.conf`.
- **Appelants de l'API** : ils sont soumis à la limite par IP. Une fois l'origine verrouillée, l'URL `*.scalingo.io` ne répond plus qu'aux VM WAF : tout appelant passe par le domaine public.

## Quand une requête est bloquée

1. Les 403 sont journalisés par le WAF en JSON, avec les règles et les variables en cause. Ces journaux sont à demander à `secops`.
2. Écrire l'exclusion la plus étroite qui laisse passer la requête légitime, précédée de sa raison et de la date du constat : `before.conf` pour une condition de chemin ou d'en-tête, `after.conf` pour retirer une cible (cookie, argument) d'une règle.
3. Un 429 signale un dépassement de la limite par IP : ajuster `waf.yaml`, sous le plafond de l'inventaire.

## Vérifier en local

L'image de base étant privée, on la reconstruit depuis son dépôt public :

```sh
docker build -t waf-base:local https://github.com/incubateur-ademe/waf-base.git#main
docker build --build-arg WAF_BASE=waf-base:local waf/
```

Le second build lance `wafgen check` : formes admises, rendu de la configuration, `caddy validate` et une attaque de test qui doit être bloquée. La PR rejoue le même contrôle (`.github/workflows/waf-lint.yml`).
