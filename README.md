# Le Noël de Lily 🎄💙

Calendrier de l'Avent 2026 : 24 surprises, ouverture à minuit (Europe/Paris), anciens cadeaux accessibles, progression mémorisée dans le navigateur. Le 14 décembre célèbre les 18 mois depuis le 14 juin 2025 (année déduite des informations fournies).

## Démarrage sécurisé
Node.js 22 ou supérieur, sans dépendance externe. Le calendrier doit être servi par `server.js`, pas GitHub Pages.

Pour un test local (Linux/macOS) :
```bash
read -rs CALENDAR_PASSWORD
export CALENDAR_PASSWORD
LOCAL_HTTP=1 npm start
```
Saisir un mot de passe unique d'au moins 12 caractères lorsque la commande read attend une entrée, puis ouvrir http://127.0.0.1:3000. Identifiant : Lily.

Pour héberger : choisir un service Node.js avec HTTPS et accès au dépôt privé. Configurer la variable secrète CALENDAR_PASSWORD depuis le tableau de bord de l'hébergeur, ne jamais la committer. Commande de démarrage : npm start. Ne pas activer LOCAL_HTTP en production. Le serveur lit PORT si fourni. Ne pas publier les fichiers via un hébergement statique.

Les cookies de session sont HttpOnly, SameSite=Strict, Secure en production et expirent au bout de 7 jours. Les sessions sont en mémoire et disparaissent au redémarrage. Le serveur bloque les tentatives répétées de connexion (limite globale de 10 échecs par 15 minutes). Utiliser un mot de passe fort, distinct de tout autre compte.

## Ajouter les photos (facultatif)
Déposer des fichiers JPEG dans `photos/`, sous les noms suivants :
- `ardeche.jpg` : 3 décembre
- `plage.jpg` : 14 décembre
- `nous.jpg` : 13 décembre
- `souvenir.jpg` : 22 décembre
- `noel.jpg` : 24 décembre

Si une image manque, un petit encart de remplacement apparaît. Trois photos personnelles sont prévues : canoë en Ardèche (3 décembre), plage (14 décembre) et souvenir humoristique (22 décembre). Deux autres emplacements restent à compléter. La case du 8 contient une capsule temporelle interactive : le message peut être enregistré, relu et modifié sur le même navigateur, sans synchronisation ni verrouillage futur. Les photos doivent être ajoutées au dossier photos du dépôt privé. Ne publie pas la photo humoristique sans l’accord de Lily. On peut modifier les noms des fichiers et les messages dans `server.js`.

## Cadeaux physiques à préparer sans achat
- 2 décembre : chocolat noir si disponible à la maison, sinon le bon prévu.
- 10 décembre : écrire une petite lettre à la main.
- 16 décembre : préparer une enveloppe ou un bocal de petits mots sur des chutes de papier.
- 21 décembre : fabriquer un marque-page bleu à partir de papier disponible.

Les bons du 7 et du 19 décembre correspondent à un massage et une soirée à deux. Adapter les promesses à ce que tu veux réellement offrir.

## Limites
Le serveur contrôle la date de Paris et ne livre les surprises et photos qu'après leur déverrouillage. Les données restent visibles aux personnes qui ont accès au code du dépôt privé : ne pas inviter Lily au dépôt. Le déploiement HTTPS reste nécessaire et doit être testé. Le stockage de la progression est local, sans synchronisation entre appareils.