---
title: Politique de confidentialité — Recibo
description: Politique de confidentialité de l'application Android Recibo.
---
# Politique de confidentialité (français)

Dernière mise à jour : 2026-11-12

Cette politique décrit la manière dont l'application Android **Recibo** (suivi de dépenses à partir de reçus), développée par T.Dev, traite vos données.

En bref : Recibo fonctionne entièrement hors ligne, sans compte. Un compte (connexion avec Google) est facultatif : il n'est nécessaire que pour scanner automatiquement les reçus et pour sauvegarder et synchroniser vos données dans le cloud. Quand vos scans du mois sont épuisés, vous pouvez choisir de regarder une vidéo publicitaire pour obtenir des scans bonus : cette fonction facultative utilise Google AdMob, qui collecte des données selon les conditions de Google (section 10). En dehors d'AdMob et des données de diagnostic décrites en section 3, Recibo n'intègre aucun SDK de publicité ni d'analyse. Nous ne vendons pas vos données.

**Responsable du traitement :** Said Talbi (T.Dev). Contact : [talbidev@gmail.com](mailto:talbidev@gmail.com)

## 1. Données collectées

**Sans compte**, tout ce que vous saisissez reste sur votre appareil : reçus (montant, devise, marchand, catégorie, jour, moyen de paiement, note, photo), budgets, catégories, règles de classement des marchands et réglages. Rien ne nous est envoyé. Le scan automatique et les vidéos publicitaires ne sont pas disponibles sans compte ; la saisie manuelle reste entièrement disponible.

**Avec un compte**, nous traitons :

- **Données du compte, reçues de Google à la connexion** et conservées par notre service d'authentification (Supabase Auth) : votre adresse e-mail, votre nom complet, l'URL de votre photo de profil et l'identifiant de votre compte Google, ainsi qu'un identifiant de compte Recibo unique.
- **Données synchronisées :** vos reçus (jour, montant total, montant de taxe, devise, moyen de paiement, marchand, catégorie, note, statut de traitement, indices de confiance de l'extraction et catégorie suggérée), marchands, règles de classement, catégories personnalisées et budgets, avec leurs dates de création, de modification et de suppression.
- **Photos des reçus**, envoyées dans un stockage cloud privé lors de la synchronisation.
- **Consommation de scans :** un compteur mensuel du nombre de scans automatiques utilisés par votre compte (un nombre limité de scans par mois, affiché dans l'app).
- **Scans bonus obtenus par vidéo :** pour chaque mois, le nombre de scans bonus accordés et utilisés, et le nombre de vidéos regardées le jour même ; et, pour chaque vidéo, une trace de la récompense : un code à usage unique tiré au hasard par notre service, l'heure de son émission et de son crédit, le nombre de scans bonus crédités et l'identifiant de transaction envoyé par Google pour confirmer la récompense.
- **Reçus envoyés au scan :** quand vous scannez ou importez un reçu, son image est envoyée à notre service d'extraction pour en lire le montant, le marchand, la date, etc. (voir section 3). La capture et le recadrage du reçu se font sur votre appareil ; seule l'image du reçu est envoyée.
- **Journaux techniques du service d'extraction :** heure de la requête, adresse IP tronquée (dernière partie d'une adresse IPv4, seconde moitié d'une adresse IPv6 masquées), taille de la requête, statut et durée de la réponse, une empreinte courte et irréversible de votre identifiant de compte, le résultat des contrôles d'accès (vérification de l'identité, motif d'un refus, décision de la limitation de débit), pour les requêtes de scans bonus le résultat et des empreintes courtes et irréversibles du code à usage unique et de l'identifiant de transaction de Google, et les événements d'erreur technique du compteur de scans ou du service d'IA (nom de l'événement, cause de l'erreur, code de statut). Ces journaux ne contiennent jamais l'image, les données extraites, votre adresse e-mail, votre identifiant de compte en clair, ni le code à usage unique et l'identifiant de transaction en clair.

**Les données collectées par Google quand vous utilisez les vidéos publicitaires** sont décrites en section 10.

**Données qui restent sur votre appareil, même avec un compte :** vos préférences (devise d'affichage, langue, rappel de scan, état de l'accueil), l'état du widget d'écran d'accueil, l'historique des alertes de budget et l'état des cartes de conseils.

## 2. Finalités

- Fournir l'application : enregistrer, afficher et calculer vos dépenses (tous les totaux et statistiques sont calculés sur votre appareil).
- Lire automatiquement les reçus que vous scannez.
- Sauvegarder vos données et les synchroniser entre vos appareils lorsque vous êtes connecté.
- Appliquer le quota mensuel de scans et protéger le service contre les abus (limitation de débit).
- Accorder les scans bonus après une vidéo et s'assurer que chaque vidéo n'est créditée qu'une fois.
- Diagnostiquer les erreurs du service d'extraction.

**Bases légales :** exécution du service que vous demandez (compte, synchronisation, lecture des reçus, quota de scans, scans bonus) ; intérêt légitime (prévention des abus, limitation de débit, journaux techniques, diagnostic) ; votre consentement, lorsque la loi l'exige, pour les vidéos publicitaires (section 10).

Nous n'utilisons pas vos données pour la publicité, le profilage ou l'entraînement de modèles d'IA, et nous ne les vendons pas. L'usage que Google fait des données collectées par son SDK publicitaire est décrit en section 10.

## 3. Stockage et sous-traitants

- **Supabase** (base de données, authentification, stockage de fichiers) héberge votre compte, vos données synchronisées, les photos de vos reçus, votre compteur de scans et vos traces de scans bonus. Le projet de production est hébergé dans la région eu-central-1 (Francfort, Union européenne). Les données sont chiffrées en transit (TLS) et au repos (AES-256). Actuellement, notre base de données n'a pas de sauvegarde gérée : quand votre compte est supprimé, la suppression est définitive immédiatement. Politique de confidentialité : <https://supabase.com/privacy>
- **Cloudflare** (Workers) exécute le service d'extraction, qui reçoit l'image d'un reçu, la transmet pour lecture et renvoie le résultat. L'image n'est pas conservée. Le même service émet le code à usage unique d'une vidéo et reçoit la confirmation de la récompense envoyée par Google. Ses journaux techniques (section 1) sont conservés jusqu'à 7 jours. Politique de confidentialité : <https://www.cloudflare.com/privacypolicy/>
- **Anthropic** (API Claude) lit l'image du reçu et renvoie les champs extraits. Seuls l'image et une consigne fixe sont envoyés : aucun identifiant de compte, aucune adresse e-mail, aucune autre donnée. Anthropic n'utilise pas ces données pour entraîner ses modèles et les supprime dans un délai de 30 jours, sauf obligation légale ou signalement d'abus. Politique de confidentialité : <https://www.anthropic.com/legal/privacy>
- **Google** fournit la connexion avec Google (via le Credential Manager d'Android) et le scanner de documents sur l'appareil (ML Kit, services Google Play) utilisé pour photographier les reçus. Le scanner capture et recadre le reçu sur votre appareil ; l'image obtenue est ensuite traitée par Recibo comme décrit ci-dessus. Pendant un scan, les services Google Play (ML Kit Document Scanner) peuvent collecter des informations de diagnostic et des identifiants d'appareil (modèle de l'appareil, version du système, performances, codes d'erreur), selon la politique de confidentialité de Google. Google fournit aussi les vidéos publicitaires (AdMob) et le formulaire de consentement (User Messaging Platform) décrits en section 10 ; pour ceux-ci, Google n'agit pas pour le compte de Recibo. Politique de confidentialité : <https://policies.google.com/privacy>
- **Sauvegarde Android** (Google) : si la sauvegarde Android est activée, la base locale et les réglages de Recibo peuvent faire partie de la sauvegarde de votre appareil (voir section 6).

## 4. Transferts internationaux

Votre compte, vos données synchronisées, les photos de vos reçus et vos traces de scans bonus sont hébergés par Supabase dans l'Union européenne (Francfort). Cloudflare (réseau mondial), Anthropic (États-Unis) et Google, y compris pour les vidéos publicitaires, peuvent traiter des données hors de votre pays, selon leurs conditions de traitement des données respectives.

## 5. Conservation

- **Sur votre appareil :** jusqu'à ce que vous les supprimiez dans l'application, effaciez les données de l'application ou la désinstalliez.
- **Dans le cloud :** tant que votre compte existe. Un reçu supprimé définitivement voit sa photo retirée du stockage cloud ; une trace minimale de la suppression est conservée, pour que vos autres appareils le suppriment aussi, jusqu'à la suppression de votre compte.
- **Compteur de scans :** une ligne par mois, conservée jusqu'à la suppression du compte.
- **Scans bonus et traces des vidéos :** conservés tant que votre compte existe et supprimés avec lui. Les scans bonus ne peuvent servir que pendant le mois où ils ont été crédités.
- **Journaux du service d'extraction :** conservés jusqu'à 7 jours.
- **Images envoyées au scan :** non conservées par notre service d'extraction ; supprimées par Anthropic dans un délai de 30 jours (voir la section 3).
- **Données collectées par Google pour les vidéos publicitaires :** conservées par Google selon ses propres règles (section 10).
- **Sauvegardes :** actuellement, notre base de données n'a pas de sauvegarde gérée ; aucune copie de vos données cloud ne subsiste donc dans une sauvegarde après la suppression de votre compte.

## 6. Sécurité

- Tous les échanges entre l'application et nos services passent par des connexions chiffrées (HTTPS, TLS). La base et le stockage de fichiers Supabase sont chiffrés au repos (AES-256).
- Des règles d'accès dans la base (sécurité au niveau des lignes, RLS) garantissent que chaque compte ne peut lire et écrire que ses propres données. Les photos des reçus sont stockées dans un espace privé, jamais accessible par un lien public. Les traces de scans bonus ne peuvent être ni lues ni écrites directement par l'application : seul notre service d'extraction y accède.
- Un scan bonus n'est crédité qu'après vérification par notre service de la confirmation signée de la récompense envoyée par Google ; ce que l'application déclare n'est jamais cru sur parole.
- Sur votre appareil, les photos des reçus sont stockées dans l'espace privé de l'application, jamais dans votre galerie publique.
- La sauvegarde cloud d'Android se limite à la base et aux réglages de Recibo, et seulement si elle peut être chiffrée de bout en bout (verrouillage d'écran configuré) ; les photos des reçus et les jetons de connexion en sont exclus. Sous Android 8.0 et 8.1, la sauvegarde est désactivée.
- L'application ne contient aucune clé d'API du service d'IA : seul notre service d'extraction la détient.

## 7. Vos droits

Selon votre lieu de résidence, vous disposez des droits suivants :

- **Accès et portabilité :** toutes vos données sont visibles dans l'application, et vous pouvez exporter vos reçus en fichier CSV (Reçus → Exporter → Exporter en CSV, qui exporte la liste affichée, filtres compris ; ou sélectionner des reçus → Exporter → Exporter en CSV). Les photos ne font pas partie de l'export.
- **Rectification :** modifiez tout reçu, catégorie, marchand ou budget dans l'application.
- **Suppression :** supprimez des éléments un par un dans l'application. Un reçu supprimé (Supprimer sur le reçu, ou sélectionner des reçus → Mettre à la corbeille) va dans la corbeille (Réglages → Corbeille), où vous pouvez le restaurer pendant 30 jours ; il est ensuite supprimé définitivement, avec sa photo, à la prochaine ouverture de l'application. Depuis la corbeille, Supprimer définitivement l'efface tout de suite. Vous pouvez aussi supprimer votre compte, dans l'application ou sur le web (section 8).
- **Opposition et limitation :** vous pouvez arrêter tout traitement dans le cloud à tout moment en vous déconnectant ou en supprimant votre compte ; l'application continue de fonctionner en local.
- **Retrait du consentement aux annonces :** voir la section 10.

Pour toute demande, contactez-nous (section 12). Vous pouvez aussi adresser une réclamation à l'autorité de protection des données de votre pays.

## 8. Suppression du compte

- **Dans l'application :** Réglages → Supprimer mon compte (visible lorsque vous êtes connecté). Une nouvelle connexion avec Google vous est demandée pour confirmer.
- **Sans l'application :** suivez les instructions de <https://talbidev.github.io/recibo-delete-account/>.

La suppression du compte efface définitivement et immédiatement votre compte, toutes vos données synchronisées, les photos de vos reçus stockées dans le cloud, votre compteur de scans et vos traces de scans bonus (aucune sauvegarde ne permet de les restaurer). Les journaux techniques du service d'extraction (conservés jusqu'à 7 jours) et les images de reçus transmises à Anthropic (conservées 30 jours au plus) expirent d'eux-mêmes après la suppression, comme décrit en section 5. Les données collectées par Google pour les vidéos publicitaires ne sont pas détenues par nous et ne sont pas concernées : voir la section 10. Les données de votre appareil ne sont pas touchées : pour les effacer aussi, désinstallez l'application ou effacez ses données dans les paramètres système d'Android (Paramètres → Applications → Recibo → Stockage → Effacer les données ; l'entrée Réglages → Effacer les données de cet appareil de l'application ouvre cet écran).

## 9. Enfants

Recibo n'est pas destinée aux enfants de moins de 13 ans, et nous ne collectons pas sciemment de données personnelles les concernant.

## 10. Publicité : vidéos avec récompense

**Quand une vidéo est proposée.** Seulement aux utilisateurs connectés, et seulement quand les scans du mois et les scans bonus sont épuisés : dans le message affiché quand un scan est refusé pour cette raison, et dans le menu d'ajout d'un reçu. Regarder une vidéo est facultatif et donne des scans bonus. Aucune vidéo n'est affichée pendant la synchronisation ni les exports, et aucune n'est nécessaire pour utiliser l'application : la saisie manuelle reste toujours possible.

**Qui traite les données.** Les vidéos sont fournies par Google AdMob. Google et les partenaires publicitaires listés dans le formulaire de consentement de Google sont des tiers indépendants qui peuvent traiter les données collectées par le SDK pour leurs propres finalités (publicité, analyse, prévention des fraudes), selon leurs propres règles, et non pour le compte de Recibo. Dans l'Espace économique européen, au Royaume-Uni et en Suisse, ce traitement suit les choix que vous faites dans ce formulaire. Quand l'application charge ou affiche une vidéo, le SDK Google Mobile Ads collecte, selon Google : l'adresse IP de votre appareil (qui peut servir à estimer sa position approximative), vos interactions avec l'annonce (par exemple lancement de l'application, appuis et visionnages de vidéos), des informations de diagnostic et de performance sur l'application et le SDK, et des identifiants d'appareil (identifiant publicitaire Android, identifiant de groupe d'applications, « app set ID », et, le cas échéant, d'autres identifiants liés aux comptes connectés sur l'appareil). Recibo ne demande pas l'accès à la localisation de votre appareil : aucune position précise n'est donc disponible pour Google ou ses partenaires par l'intermédiaire de Recibo. Les annonces limitées, affichées si vous refusez dans le formulaire de consentement de Google, n'utilisent pas l'identifiant publicitaire de votre appareil (voir Consentement ci-dessous). Une vidéo peut être chargée à l'avance, dès qu'elle peut être proposée, avant que vous choisissiez de la regarder.

**Ce que Recibo n'envoie pas à Google.** Aucun identifiant de compte, aucune adresse e-mail, aucune donnée de reçu. Pour créditer la récompense, Google envoie à notre service une confirmation signée qui contient le code à usage unique émis pour cette vidéo et un identifiant de transaction (section 1).

**Consentement.** Dans l'Espace économique européen, au Royaume-Uni et en Suisse, les annonces ne sont affichées qu'après votre choix dans le formulaire de consentement de Google, qui s'ouvre lors de votre premier appui sur le bouton de la vidéo. Si vous refusez, Google peut encore afficher des annonces limitées. Elles ne sont pas personnalisées et n'utilisent ni l'identifiant publicitaire de votre appareil ni d'autres identifiants stockés sur votre appareil, sauf des cookies ou un stockage local que Google emploie uniquement pour détecter le trafic invalide et la fraude, selon ses propres règles. Regarder une vidéo reste facultatif et peut toujours donner des scans bonus, et la saisie manuelle reste possible. Vous pouvez revoir ou retirer votre choix à tout moment dans Réglages → Options de confidentialité des annonces (affiché lorsque ce choix vous concerne). Selon vos choix et les réglages publicitaires de votre appareil, Google peut afficher des annonces personnalisées, non personnalisées ou limitées.

**Vos réglages.** Vous pouvez réinitialiser ou supprimer votre identifiant publicitaire dans les paramètres d'Android (rubrique Annonces, sous Google ou Confidentialité selon l'appareil). Les données de Google, y compris leur durée de conservation, sont gérées par Google : voir comment Google utilise les informations des applications qui utilisent ses services, <https://policies.google.com/technologies/partner-sites?hl=fr>, et la politique de confidentialité de Google, <https://policies.google.com/privacy?hl=fr>.

**Scans bonus.** Les scans bonus ne peuvent servir que pendant le mois où ils ont été crédités et sont perdus à la remise à zéro mensuelle. Le nombre de scans bonus par vidéo, le nombre de vidéos par jour et la disponibilité des vidéos peuvent changer à tout moment, sans préavis. Les scans bonus déjà crédités restent utilisables jusqu'à la remise à zéro mensuelle.

## 11. Modifications de cette politique et du service

Nous pouvons mettre à jour cette politique. Les modifications seront publiées sur cette page avec une nouvelle date de mise à jour.

Le stockage dans le cloud n'est soumis à aucune limite aujourd'hui. Si une limite était un jour introduite, elle serait annoncée au moins 30 jours à l'avance, et les données que vous avez déjà ne seraient jamais supprimées pour cette raison.

## 12. Contact

Questions ou demandes : [talbidev@gmail.com](mailto:talbidev@gmail.com)
