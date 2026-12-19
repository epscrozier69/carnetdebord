# Manuel utilisateur — Carnet de bord EPS

Ce manuel explique comment utiliser concrètement l'application « Carnet de bord » (fichier `carnetdebord.html`), à destination de l'enseignante. Il couvre la navigation, les manipulations à l'écran et les comportements d'ergonomie. Les règles pédagogiques (codes de présence, calcul des notes, etc.) sont détaillées dans `specifications-fonctionnelles.md` ; ce document se concentre sur le « comment faire ».

## 1. Prise en main

### 1.1 Ouverture du fichier

L'application est un fichier HTML unique (`carnetdebord.html`), sans installation ni serveur applicatif nécessaire :
- Sur ordinateur ou tablette, elle s'ouvre dans n'importe quel navigateur moderne (Chrome, Safari, Edge...), soit en ouvrant directement le fichier, soit via l'adresse d'hébergement GitHub Pages.
- Le titre de l'onglet navigateur affiche « EPS Joliot Curie - Carnet de bord », et l'en-tête de l'application affiche « 🏐 EPS Joliot Curie — Carnet de bord ».

### 1.2 Fonctionnement hors-ligne et installation comme application (PWA)

L'application s'enregistre comme application web progressive (PWA) via `sw.js` : dès qu'elle a été ouverte une première fois avec une connexion internet, elle s'**ouvre ensuite instantanément même sans aucune connexion** (l'appareil sert directement la copie déjà enregistrée, sans attendre ni échouer sur le réseau), et quand le réseau revient, une copie à jour est récupérée en arrière-plan. Le bouton de statut en haut à droite indique « 📴 Hors ligne — données enregistrées ici, envoi dès le retour du réseau » quand il n'y a pas de connexion : les saisies continuent normalement en local, et seront synchronisées automatiquement dès que le réseau revient. Dès qu'une nouvelle version a bien été récupérée en arrière-plan, un bouton vert **« ⬇️ Nouvelle version disponible — appuyer pour mettre à jour »** apparaît en haut de l'écran : appuyer dessus recharge l'application pour l'appliquer immédiatement, sans avoir besoin de fermer puis rouvrir l'application deux fois.

Grâce au fichier `manifest.json` et aux icônes (`icons/`), l'application peut aussi être **installée** comme une vraie application, avec sa propre icône et sans barre d'adresse autour :
- **Sur tablette/téléphone Android (Chrome)** : ouvrir l'adresse de l'application, puis menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »). Une icône « Carnet EPS » apparaît alors sur l'écran d'accueil, et l'app s'ouvre en plein écran comme une app native.
- **Sur ordinateur (Chrome / Edge)** : une icône d'installation ⊕ apparaît dans la barre d'adresse ; cliquer dessus puis « Installer » ajoute l'application au menu Démarrer / dock, avec sa propre fenêtre.

Une fois installée, l'icône sur l'écran d'accueil ou le bureau ouvre directement l'application (plus besoin de passer par le navigateur ou de retrouver l'onglet), et le fonctionnement hors-ligne décrit ci-dessus reste identique.

### 1.3 Toutes les données restent sur l'appareil

Les données (élèves, appels, notes...) sont enregistrées dans le navigateur de l'appareil utilisé (stockage local). Pour les retrouver sur un autre appareil (tablette ↔ ordinateur), il faut soit configurer la synchronisation (§11), soit exporter/réimporter une sauvegarde manuellement (§10).

## 2. Navigation générale

L'application s'organise en plusieurs niveaux d'onglets, de haut en bas :

1. **Onglets principaux** (en haut) : une classe ou un groupe par onglet (ex. « 6°A », « Taekwondo »). Chaque onglet principal possède un petit rond de couleur cliquable permettant de choisir sa propre couleur.
2. **Sélecteur d'activité** : un menu déroulant, juste sous les onglets principaux, qui liste « 👥 Élèves » puis chaque activité de la classe/du groupe (Conseil de classe, puis chaque activité sportive — ou simplement « Appel » pour un groupe). Un menu déroulant plutôt qu'une rangée de boutons : ça tient sur une seule ligne quelle que soit la classe et ça laisse plus de hauteur au tableau en dessous. Exception : les groupes dont le nom contient « Natation » et « lundi » ou « vendredi » ont, comme une classe, « Appel » + « Évaluations » + « Barème », pour pouvoir y noter l'évaluation natation des 6e. **L'application se souvient de la dernière activité consultée pour chaque classe/groupe** : en rouvrant l'appli ou en recliquant sur cet onglet principal, c'est cette activité qui réapparaît directement (plutôt que de repartir systématiquement sur Élèves). **Exception, groupes Futsal et SP (AS Sport Partagé)** : comme ils n'ont que très peu d'onglets d'activité, ceux-ci restent affichés sous forme d'une rangée de boutons classique plutôt qu'un menu déroulant.
3. **Sous-sous-onglets** (dans une activité) : « 📋 Appel », « 📊 Évaluations », « 📐 Barème ». Ils apparaissent **sur la même ligne** que le menu déroulant (pas en dessous), juste après lui, dès qu'une activité est sélectionnée. Ainsi, le nombre de lignes au-dessus du tableau reste le même qu'on soit sur Élèves ou sur une activité, et la taille des lignes du tableau reste cohérente entre les deux. Pour les classes de 4e, « 📊 Théorie » apparaît aussi dans cette même ligne (entre Appel et Évaluations), pour chaque activité sportive : cliquer dessus affiche l'échauffement théorique de la classe sans quitter cette ligne (contrairement à Appel/Évaluations/Barème, Théorie n'est pas propre à l'activité sportive affichée — c'est la même évaluation théorique pour toute la classe, quelle que soit l'activité sportive depuis laquelle on y accède). C'est le seul accès à l'échauffement théorique, qui n'apparaît plus dans le menu déroulant des activités. **Exception, groupes Futsal et AS Sport Partagé** : seul « 📋 Appel » apparaît sur cette ligne — pas d'Évaluations ni de Barème, ces groupes n'en ayant pas besoin.
4. **Catégories d'évaluation** (dans Évaluations) : Échauffement, Attitude, Implication, Capacités, Perf, Rôles sociaux, puis les éventuelles évaluations personnalisées, et enfin « 🏁 Récap ». **Exception, groupes « Natation lundi »/« Natation vendredi »** : la navigation des Évaluations est différente, à 3 niveaux — (a) un onglet par trimestre (« Trimestre 1 » créé par défaut ; bouton « + Trimestre » pour en ajouter d'autres) + « 🏁 Récap », (b) dans un trimestre : Capacités/Perf, Implication, Attitude, (c) « Capacités/Perf » est **un seul tableau** : une ligne par élève, une **colonne par compétence**. Dans l'en-tête d'une colonne : le titre complet (sur plusieurs lignes si besoin), une date modifiable, puis ✎ pour renommer et ✕ pour supprimer la compétence. Cliquer sur le **titre** d'une compétence affiche son barème TB/S/F/I en entier juste au-dessus du tableau (pratique sur tablette, où le survol ne fonctionne pas), avec un critère par ligne (empilés verticalement) — chaque critère y est modifiable : cliquer dessus pour changer son texte, ✕ pour le retirer, + pour en ajouter un nouveau. Cliquer sur une cellule fait défiler TB → S → F → I → (vide). Bouton « + Compétence » pour ajouter une nouvelle colonne. Le Trimestre 1 est déjà prêt avec 6 colonnes : « Fusée (coulée + entrée dans l'eau) », « Alignement en crawl », « Respiration en crawl », « Performance en crawl », « Alignement en dos » et « Performance en dos ». **Attitude et Implication sont propres à chaque trimestre** : créer un nouveau trimestre (« + Trimestre ») démarre une nouvelle note d'Attitude et d'Implication vierge, indépendante des trimestres précédents (pas de notes ni séances reprises). Le Récap de ces groupes affiche une colonne Attitude et une colonne Implication par trimestre créé.

**Cas particulier, activité Volley des classes de 3e** : les onglets Capacités, Performance et Rôles sociaux sont pré-remplis avec le barème TB/S/F/I fourni par l'enseignante (visible et modifiable comme n'importe quel critère : cliquer dessus pour le changer, ✕ pour le retirer, + pour en ajouter). Un onglet supplémentaire « Projet collectif » est créé automatiquement avec son propre barème et une première colonne de notation déjà prête à remplir. Ce pré-remplissage n'écrase jamais une saisie déjà faite : il n'a lieu que si l'onglet est encore vide.

Les onglets principaux et les sous-onglets d'activité peuvent être **réordonnés à la main** par glisser-déposer (clic maintenu puis déplacement du bouton de l'onglet).

La ligne des **onglets principaux** (classes/groupes) n'affiche que la classe active, avec un bouton « ▾ autres classes » pour dérouler temporairement toutes les classes (sur plusieurs lignes si besoin, jamais en défilement caché) ; choisir une classe la referme automatiquement. Toutes les lignes **en dessous** (activités, catégories d'évaluation) affichent en revanche toujours tous leurs choix d'un coup dès qu'on arrive sur une classe, pour ne jamais avoir besoin d'un clic supplémentaire pour les sous-niveaux.

## 3. Mémorisation de la mise en page

L'application retient, dans le navigateur, le dernier endroit où vous étiez et vos derniers choix d'affichage, afin de retrouver exactement la même vue à la réouverture :
- l'onglet principal actif, le sous-onglet actif, la catégorie d'évaluation active ;
- le choix Théorie/Pratique pour l'échauffement des 6e ;
- le sens de tri de **chaque tableau** (voir §5) ;
- le tri alphabétique ou par classe pour les appels de groupe qui affichent une colonne Classe.

Cette mémorisation se fait automatiquement, sans action de votre part — elle est perdue uniquement si vous videz les données de navigation du navigateur (vider le cache/stockage du site).

## 4. Faire l'appel

1. Allez sur l'onglet de la classe/groupe, puis le sous-onglet de l'activité concernée, puis « 📋 Appel ».
2. Cliquez sur **« + Nouvel appel »** : une nouvelle colonne apparaît, datée du jour (modifiable via le sélecteur de date dans l'en-tête de la colonne), avec tous les élèves marqués Présents par défaut (sauf dispense médicale active, voir §8).
3. Pour marquer un élève absent, en retard, dispensé, etc. : **cliquez sur sa case de présence** — chaque clic fait défiler les statuts : Présent → Absent → Retard → Dispensé ponctuellement → Dispensé → Non concerné (/) → Exclu de l'établissement → retour à Présent.
4. Pour ajouter un incident (oubli de tenue, de matériel, observation, exclusion, rapport, retenue, punition...) : utilisez le petit menu « + » à côté de la case de présence et choisissez l'incident. Un badge coloré apparaît ; cliquez sur ce badge pour le retirer (sauf « P » Punition, voir ci-dessous).
   - Pour l'incident **Punition (P)** : un premier clic ajoute le badge « à rendre », un second clic le marque « rendue » (il devient grisé et barré) ; il faut repasser par le menu « + » pour le retirer définitivement une fois réglé.
   - Pour ajouter une **annotation libre** sur un élève à cette séance : cliquez sur le petit **« + »** à côté de sa case de présence (celui qui sert aussi à ajouter un incident) et choisissez **« 📝 Annotation »**, premier choix du menu. Une fenêtre s'ouvre pour saisir un texte libre ; validez avec « ✔ Valider ». Le « + » reste discret tant qu'aucune annotation n'est saisie ; dès qu'une annotation existe pour cette case, il s'entoure d'un **cercle orange** bien visible, et cliquer dessus permet de la consulter ou la modifier à nouveau.
5. Vous pouvez donner un **titre** à la séance (cliquez sur « + titre » dans l'en-tête de colonne) et la supprimer avec la croix rouge en haut de la colonne.
6. La colonne **Récap**, à droite du tableau, affiche en continu le nombre total d'absences et les incidents cumulés pour chaque élève.
   - En en-tête de chaque colonne de séance, de haut en bas : le **jour de la semaine (2 lettres) et la date** modifiable, puis le **titre** de la séance (cliquable, en gros), puis le compteur « X prés. » dans une pastille claire bien contrastée — il compte les élèves **Présents et en Retard** (le retard est une présence) ; le DP est affiché à part (« + N DP ») et n'est pas compté dans les présents.
7. Si vous ajoutez un élève après avoir déjà créé des appels précédents, ces appels antérieurs affichent automatiquement **Non concerné (/)** pour ce nouvel élève (au lieu de Présent), puisqu'il n'était pas encore inscrit à ces dates-là. Vous pouvez corriger manuellement (clic sur la case) si besoin, par exemple en cas de changement de classe en cours d'année.

## 5. Trier les tableaux par date

Chaque tableau construit « une colonne par séance » (Appel, Échauffement théorie 6e, et tous les tableaux d'évaluation) possède son propre bouton de tri, en haut à droite du tableau : **« Récent → ancien »** / **« Ancien → récent »**. Un clic inverse l'ordre des colonnes de ce tableau précis.

Par défaut, les tableaux d'**Appel** affichent leurs colonnes du **plus récent au plus ancien**. Les autres tableaux (Échauffement théorie 6e, évaluations...) démarrent du plus ancien au plus récent par défaut.

**Actualiser en tirant vers le bas** : depuis le haut de n’importe quel écran, glissez le doigt vers le bas (au moins 2-3 cm) puis relâchez. L’application va chercher la dernière version en ligne, la met en mémoire pour le hors-ligne et se recharge toute seule ; elle relance aussi la synchronisation. Messages possibles : « Déjà à jour », « Hors ligne », « Échec de l’actualisation ». Plus besoin de fermer et rouvrir l’application.

**Verrouiller une colonne (sous-onglet Théorie)** : chaque colonne du tableau Théorie porte un petit cadenas 🔓 en haut à gauche de son en-tête (à gauche du titre). Un clic le passe en 🔒 (colonne entourée de jaune) : les notes, la date et le titre de cette colonne ne sont plus modifiables et elle ne peut plus être supprimée. Un nouveau clic sur le cadenas la déverrouille. Le verrou est conservé et synchronisé comme le reste des données.

Chaque tableau mémorise **indépendamment** son propre sens de tri (le tri choisi sur l'appel d'une activité n'affecte pas le tri du tableau d'Attitude, par exemple) ; ce choix est conservé à la fermeture/réouverture de l'application (voir §3).

## 6. Noter l'échauffement théorique 6e

(Accessible pour les classes de 6e uniquement, sous-onglet Échauffement → Théorie 6ème.)

1. Créez une séance avec **« + Nouvelle séance »** (date modifiable).
2. Cliquez sur **« 🎲 Tirer au sort »** pour désigner au hasard l'élève qui commence l'échauffement sur la séance la plus récente : son nom s'affiche en grand pendant 5 secondes, et une flèche ➡️ apparaît dans sa cellule.
3. Pour désigner manuellement l'élève qui commence (sur n'importe quelle séance) : attrapez la poignée fléchée ➡️ affichée près du bouton de tirage au sort, et déposez-la sur la cellule de l'élève souhaité.
4. Pour noter chaque élève à chaque séance : **cliquez sur sa cellule** pour faire défiler + (juste) → − (ne sait pas) → ~ (pas tout juste) → case vide.
5. La colonne **Note finale**, à droite, se met à jour automatiquement en fonction du cumul des erreurs sur toutes les séances de l'année (voir calcul exact dans `specifications-fonctionnelles.md`). Pour la forcer manuellement, cliquez sur la case de Note finale : elle fait défiler TB → S → F → I → retour au calcul automatique.

## 7. Noter les autres évaluations (théorie 4e, pratique, attitude, implication, capacités, performance, rôles sociaux, évaluations personnalisées)

Toutes ces catégories fonctionnent de la même façon :

1. Allez dans Évaluations, puis la catégorie souhaitée (ou l'onglet dédié « Échauffement théorique » pour les 4e).
2. Cliquez sur **« + Nouvelle évaluation »** (ou « + Nouvelle séance ») pour créer une nouvelle colonne datée.
3. Cliquez sur la cellule de chaque élève pour faire défiler les niveaux **TB → S → F → I → case vide**.
4. La colonne **Note finale** affiche automatiquement la moyenne des notes de toutes les séances de cette catégorie ; cliquez sur cette case pour la remplacer manuellement (même cycle TB → S → F → I → retour à l'automatique).
5. Pour les catégories à critères libres (Capacités, Performance, Rôles sociaux, évaluations personnalisées) : des petites étiquettes de rappel des critères sont affichées sous le titre, modifiables avec le bouton « + » (ajouter) ou la croix sur chaque étiquette (supprimer).
6. Pour créer une **nouvelle évaluation personnalisée** : dans Évaluations, cliquez sur « + Onglet », donnez un titre et listez les critères (texte libre séparé par des virgules) — un nouvel onglet apparaît avec le même fonctionnement que les autres.
7. L'onglet **« 🎲 Tirer au sort »** de l'Échauffement théorique (4e et autres niveaux) désigne un élève au hasard à titre indicatif uniquement : cela n'empêche pas de noter n'importe quel autre élève.
8. Pour importer **plusieurs séances d'un coup dans une compétence** (par exemple un tableau de notes déjà saisi dans Excel/Word) : ouvrez la compétence concernée (onglet Attitude, Implication, Capacités, Performance, Rôles sociaux ou une évaluation personnalisée), puis cliquez sur **« 📋 Coller un tableau »** à côté de « + Nouvelle évaluation ». Collez un tableau dont la 1<sup>re</sup> colonne contient le nom des élèves (format identique à « Nom Prénom » dans l'appli) et chaque colonne suivante une **séance** (son titre de colonne devient le titre de la nouvelle colonne de séance dans le tableau — ou complète la séance existante du même titre). Notes reconnues : TB ou TBM, S, F, I, avec un + ou − optionnel (« TBM+ », « S- » — un double « ++ »/« -- » éventuel est ramené à un seul). « ABS » et les cases vides sont ignorées. Après l'import, un message signale les noms d'élèves non reconnus, le cas échéant.

### Note chiffrée et nuance +/− par séance (3e)

Pour les classes de 3e, et pour les seuls élèves de 3e au sein du groupe Taekwondo (reconnus via leur colonne « Classe » commençant par « 3 » — les autres niveaux du groupe n'ont pas ces boutons), chaque case de séance (Attitude, Implication, Capacités, Performance, Rôles sociaux, évaluations personnalisées) affiche, autour du niveau TB/S/F/I : un bouton **« − »** à gauche, un bouton **« + »** puis un bouton **« N »** à droite.

1. Cliquez d'abord sur la case pour fixer un niveau (TB, S, F ou I).
2. Cliquez sur **« − »** ou **« + »** pour nuancer ce niveau (ex. « S− », « S+ », « TB+ »). Cliquer à nouveau sur le même bouton retire la nuance. Cette nuance est purement indicative : elle s'affiche dans la case mais n'a aucun impact sur la « Note finale » automatique (calculée sur la base du niveau TB/S/F/I seul).
3. Cliquez sur **« N »** pour saisir une **note sur 20** dans la fenêtre qui s'ouvre — pensé pour le contrôle continu du DNB qui demande une vraie note chiffrée. Le bouton « N » s'entoure d'un **cercle orange** dès qu'une note est enregistrée ; cliquez à nouveau dessus pour la consulter ou la modifier. Cette note est propre à chaque séance et chaque élève.

Dans ces mêmes tableaux (3e et groupe Taekwondo), deux colonnes apparaissent à la fin, à la place de la seule colonne « Note finale » habituelle :
- **Compétence finale** : le niveau TB/S/F/I automatique (moyenne des séances), identique à l'ancienne colonne « Note finale ».
- **Note finale /20** : la moyenne des notes chiffrées saisies avec le bouton « N » sur toutes les séances de ce tableau (affiche « · » tant qu'aucune note n'a été saisie). Pour un élève de 3e, cette case est **cliquable** : une petite fenêtre s'ouvre juste au-dessus, avec le nom de l'élève, pour saisir directement une note finale (pratique si vous ne notez qu'à la fin, sans remplir de « N » séance par séance) — laisser le champ vide fait revenir à la moyenne automatique. Pour un élève qui n'est pas en 3e (cas du groupe Taekwondo, mélangeant plusieurs niveaux), la case reste **grise et non cliquable**.

Dans ces petites fenêtres (compétence Natation ou note finale /20), valider avec **« OK »** (ou la touche Entrée) enregistre la note **et passe directement à l'élève suivant** de la liste, sans refermer la fenêtre — pratique pour saisir toute une colonne à la suite. Sur le dernier élève, valider referme simplement la fenêtre et revient à la liste.

### Organisation par trimestre (Taekwondo et groupes Natation)

Pour le groupe Taekwondo et les groupes Natation (Nat Lundi/Nat Vendredi), la navigation est à plat, sans niveau caché :

- En haut : **Élèves**, puis un onglet **par trimestre** (« Trimestre 1 », etc. — ajoutez-en avec **« + Onglet »**).
- Dans chaque trimestre : les sous-onglets habituels **Appel**, **Évaluations**, **Barème**, totalement indépendants d'un trimestre à l'autre (un appel pris en Trimestre 1 n'apparaît pas en Trimestre 2).
- Pour Natation, Évaluations propose **Capacités/Perf** (tableau à plusieurs compétences en colonnes, **« + Compétence »** pour en ajouter), **Implication**, **Attitude**, et un **Récap** propre au trimestre affiché.
- À la création d'une compétence (**« + Compétence »**), un choix de notation est demandé : **OK = Lettres (TB/S/F/I)** (clic sur la case pour faire défiler les niveaux) ou **Annuler = Note chiffrée** (clic sur la case pour saisir librement une note, ex. « 14 » ou « 14/20 »). Le titre d'une compétence est modifiable à tout moment, soit via le crayon ✎ sur l'en-tête de colonne, soit en cliquant sur son titre dans le bandeau d'info affiché sous le tableau.
- L'ordre des colonnes de compétences se modifie par glisser-déposer : maintenez l'icône ⠿ en haut de la colonne et faites-la glisser vers sa nouvelle position.

### Onglet « Équipes » (groupe Futsal)

Le groupe Futsal possède un sous-onglet supplémentaire **⚽ Équipes**, à côté de Appel, pour répartir les joueurs en équipes :

- **« + Équipe »** crée une nouvelle équipe (nom libre, modifiable ensuite en cliquant sur son titre — crayon ✎). Les équipes s'affichent par deux par ligne, à droite de la colonne « Non assignés ».
- Chaque joueur apparaît sous forme d'étiquette, d'abord dans la colonne **« Non assignés »**. Pour l'affecter à une équipe : **cliquez sur le joueur** (son étiquette se surligne) **puis cliquez sur l'équipe voulue** (ou sur « Non assignés » pour l'en retirer).
- Une fois un joueur dans une équipe, le rond à droite de son nom permet de lui donner un **poste** : cliquez dessus pour faire défiler **G** (Gardien) → **D** (Défenseur) → **M** (Milieu) → **A** (Attaquant) → vide.
- La croix **« ✕ »** sur l'en-tête d'une équipe la supprime ; ses joueurs repassent automatiquement en « Non assignés ».
- Cette répartition est propre au groupe Futsal et ne concerne pas les autres classes/groupes.

## 8. Comportement tablette : le tableau ne « saute » plus

Sur tablette, un tableau de séances peut être plus large et plus long que l'écran (défilement horizontal et vertical). L'application retient la position de défilement du tableau affiché : après un clic sur une case (changement de statut, de note, etc.), le tableau ne revient plus automatiquement en haut à gauche — la vue reste exactement où vous étiez.

Sur chaque tableau de l'application (appel, notes, conseil de classe, théorie, équipes...), la hauteur des lignes (texte, pastilles, icônes, bouton « + » de note) s'ajuste automatiquement pour que la classe ou le groupe tienne au mieux à l'écran, sans défilement vertical si possible. La référence est toujours le sous-onglet **« 👥 Élèves »** de la classe/du groupe concerné, dont la taille est calculée une fois puis réutilisée telle quelle dans tous les autres onglets de cette même classe/ce même groupe (Appel, Évaluations, Équipes...) : ils ne la recalculent jamais eux-mêmes, pour éviter toute variation au clic ou selon le contenu affiché (légendes, badges...). Ce calcul se refait automatiquement si la taille de l'écran change vraiment (rotation de la tablette) ou si la barre des classes en haut est dépliée/repliée.

Lorsque vous cliquez sur une case pour valider une note ou une présence, le nom de l'élève concerné (dans la première colonne du tableau) est mis en surbrillance, ce qui permet de repérer facilement sur quelle ligne on vient d'intervenir. La surbrillance reste affichée jusqu'au prochain clic sur une autre case, ou disparaît si vous changez d'onglet, de classe ou d'activité.

Pour les critères TB/S/F/I d'une compétence (Attitude, Implication, Capacités...), **cliquez directement sur le bandeau des critères** au-dessus du tableau pour le replier (il ne reste alors qu'une ligne « ▸ Critères ») ou le redéplier — utile pour voir davantage d'élèves sans défiler.

## 9. Élèves en retard, dispensés, absents : impact sur les cases d'évaluation

Quand une évaluation est datée le même jour qu'un appel, la case de notation de l'élève peut être **remplacée par un badge non cliquable** reprenant le statut de présence de l'appel du jour (ex. « Absent », « Dispensé »), au lieu de la case normale. C'est un report automatique du motif d'absence de l'appel vers l'évaluation : vous n'avez rien à ressaisir, l'application affiche directement le motif.

- Un élève marqué **Retard** est considéré comme présent : il reste notable normalement dans **toutes les catégories**, sans aucune restriction.
- En **Échauffement théorique**, un élève Dispensé ponctuellement (DP) reste malgré tout notable normalement (en plus de Présent et Retard).
- Pour **toutes les autres catégories** (Échauffement pratique, Attitude, Implication, Capacités, Performance, Rôles sociaux, personnalisées), tout statut différent de Présent ou Retard bloque la case de notation (y compris DP).

Le détail exact des règles figure dans `specifications-fonctionnelles.md` (§4.5).

### Gérer les dispenses médicales d'un élève

Dans la liste des élèves (sous-onglet « 👥 Élèves »), cliquez sur le bouton **« + »** dans la colonne Dispense d'un élève pour ouvrir ses dispenses : renseignez la date de début, une date de fin (ou laissez indéterminée), le type (Totale / Partielle / Natation / Non intégré), un **commentaire** facultatif (précision libre, ex. nature du certificat médical), et cochez « Autorisé à ne pas assister au cours » si l'élève ne doit pas être présent pendant cette période (il sera alors automatiquement marqué « Disp » à chaque nouvel appel créé dans cette période). Une dispense de type Natation ne s'applique qu'aux séances de l'activité « Natation ». Les dispenses saisies pour un élève s'appliquent automatiquement dans tous les onglets où cet élève apparaît (classe et groupes confondus).

## 10. Import des élèves depuis Google Sheets

1. Cliquez sur **« + Importer une classe / un groupe »** en haut de l'écran.
2. Choisissez l'un des deux gros boutons : **« 📋 Liste des élèves (par classe) »** ou **« 🏷️ Autre groupe / activité »**. Si vous choisissez « Autre groupe », un second menu apparaît pour préciser lequel (AS Sport Partagé, AS Futsal, Taekwondo, ou un groupe personnalisé avec un nom libre).
3. Les données se chargent alors automatiquement depuis Google Sheets (la zone **« ⚙️ Chargement depuis Google Sheets »** est repliée une fois l'URL du script et la clé secrète déjà configurées une première fois — voir §10 bis ci-dessous ; dépliez-la pour modifier ces réglages si besoin). Cette méthode fonctionne même si le classeur Google Sheet est en « Accès limité », puisque c'est votre script personnel — et non le fichier lui-même — qui est interrogé. C'est le **même script** (même URL, même clé) qui sert aussi la synchronisation entre appareils (§13.3) : une seule mise en place pour les deux fonctionnalités.
   - En alternative, la zone repliée **« 📋 Autre méthode : copier-coller ou fichier CSV »** permet d'ouvrir l'onglet correspondant dans Google Sheets, de sélectionner tout (Ctrl+A), copier (Ctrl+C), et coller dans la zone de texte — ou de déposer un fichier `.csv` exporté depuis Google Sheets.
4. Cliquez sur **« Analyser »** : l'application devine la correspondance des colonnes (Nom, Prénom, Classe, Sexe...) ; vérifiez/ajustez chaque menu déroulant si besoin, puis **« Continuer »**.
5. Pour un import de type Classes : cochez les classes à importer (chacune créera ou mettra à jour son propre onglet), puis **« Importer »**. Pour les autres types, l'import se lance directement.
6. Un écran récapitulatif indique, par classe/groupe, le nombre d'élèves inchangés, nouveaux, et archivés (ceux qui ont disparu de la source).
7. Si l'application détecte des noms visiblement mal importés (Nom et Prénom identiques), un bouton **« 🩹 Corriger N nom(s) dupliqué(s) »** apparaît au-dessus de la liste des élèves : il propose une correction automatique à valider ou ajuster ligne par ligne.

## 10 bis. Mettre en place le script Apps Script (une seule fois)

Un seul script Apps Script sert à la fois l'import (ce paragraphe) et la synchronisation entre appareils (§13.3) : même URL, même clé secrète, à ne configurer qu'une fois.

1. Ouvrez votre classeur Google Sheet, puis **Extensions → Apps Script**.
2. Supprimez le code présent et collez le contenu du fichier `AppsScript_Code.gs`.
3. Vérifiez la valeur de `STUDENT_SHEET_ID` en haut du script (l'identifiant de votre classeur, visible dans son URL entre `/d/` et `/edit`) ; la valeur par défaut est déjà celle du classeur de la liste des élèves. Vous pouvez aussi changer `SECRET_KEY` par une clé de votre choix.
4. Cliquez sur **Déployer → Nouveau déploiement**, type **Application Web**, avec « Exécuter en tant que : Moi » et « Qui a accès : Tout le monde ». Validez (une autorisation Google vous sera demandée la première fois, car il s'agit de votre propre script).
5. Copiez l'**URL de l'application Web** obtenue (elle se termine par `/exec`) : collez-la, avec la clé secrète (`SECRET_KEY`), à la fois dans le champ « URL du script » de l'Option A ci-dessus **et** dans la fenêtre « 🔄 Synchro » (§13.3).

Si vous aviez déjà déployé une version précédente de ce script (par exemple uniquement pour l'import), collez simplement ce nouveau code à la place de l'ancien dans le même projet, puis **Déployer → Gérer les déploiements → crayon sur le déploiement existant → Version : Nouvelle version → Déployer** : l'URL `/exec` ne change pas, pas besoin de reconfigurer les appareils ni de repasser par l'écran d'autorisation Google.

Le classeur reste en « Accès limité » dans son propre partage : seul votre script (qui s'exécute avec vos propres droits d'accès) peut le lire, et seule l'application (via l'URL + la clé secrète, que vous seule connaissez) peut interroger ce script.

## 11. Barèmes : importer une image

Dans le sous-onglet « 📐 Barème » d'une activité (ou de l'onglet Échauffement théorique des 4e), cliquez sur **« + Importer une image »**, puis sélectionnez une ou plusieurs photos/captures d'écran depuis l'appareil. Les images sont automatiquement redimensionnées pour ne pas alourdir les données. Cliquez sur une image pour l'agrandir en plein écran ; la croix « 🗑 » sous chaque image permet de la supprimer.

## 12. Conseil de classe

Dans le sous-onglet « Conseil de classe » (toujours en première position pour une classe) :
1. Cliquez sur **« + Période »** et nommez-la (ex. « Conseil Trimestre 1 ») — une colonne apparaît.
2. Cliquez sur la case d'un élève pour cette période : une fenêtre s'ouvre avec des boutons à cocher pour les mentions **F** (Félicitations), **COMP** (Compliments), **ENC** (Encouragements), **AT** (Avertissement travail), **AC** (Avertissement conduite), **AA** (Avertissement assiduité) — plusieurs mentions peuvent être activées à la fois.
3. Dans la même fenêtre, un champ texte permet d'ajouter un **commentaire libre**. Une fois saisi, ce commentaire s'affiche directement dans la case du tableau (sous les mentions), sans avoir besoin de rouvrir la fenêtre pour le relire.
4. Le bouton **« ✔ Valider »** enregistre la saisie (mentions + commentaire) et ouvre automatiquement la fenêtre de l'élève suivant pour la même période, ce qui permet de saisir tout le conseil de classe à la suite sans refermer/rouvrir la fenêtre à chaque élève. Sur le dernier élève, Valider enregistre et referme simplement la fenêtre. Le bouton **« Fermer »** reste disponible pour enregistrer et quitter à tout moment.

## 13. Sauvegarde, export et synchronisation

### 13.1 Sauvegarde/restauration manuelle (JSON)

- **« 💾 Exporter sauvegarde »** (en haut de l'écran) télécharge un fichier `carnetdebord_sauvegarde_AAAA-MM-JJ.json` contenant l'intégralité des données.
- **« 📂 Restaurer »** permet de recharger un fichier de sauvegarde JSON précédemment exporté : cela **remplace entièrement** les données actuelles après confirmation.
- **« 🗑 Réinitialiser »** efface toutes les données de l'appareil ; il faut taper le mot `SUPPRIMER` pour confirmer (action irréversible).

### 13.2 Export par classe/groupe (Excel et PDF)

Dans la liste des élèves d'un onglet, deux boutons permettent d'exporter les données de cet onglet :
- **« 📊 Exporter Excel »** : génère un classeur `.xlsx` avec une feuille Élèves, une feuille Dispenses, et pour chaque activité une feuille d'appel et une feuille de récapitulatif des notes.
- **« 🖨 Exporter PDF »** : ouvre un aperçu imprimable dans un nouvel onglet puis lance directement la boîte de dialogue d'impression du navigateur — choisissez « Enregistrer au format PDF » comme imprimante pour obtenir un fichier PDF.

### 13.3 Synchronisation entre appareils (tablette ↔ ordinateur)

Le bouton **« 🔄 Synchro »** (en haut de l'écran, à côté du titre) ouvre la configuration de synchronisation, basée sur un script Google Apps Script (voir `AppsScript_Code.gs`) : renseignez l'URL du script déployé et une clé secrète (identiques sur tous les appareils), puis « Enregistrer et synchroniser ».
- Une fois configurée, la synchronisation est automatique : les modifications sont envoyées au bout de quelques secondes, et les données sont récupérées régulièrement (toutes les minutes, et à chaque retour au premier plan ou reconnexion réseau).
- Si l'application détecte une incohérence forte (par exemple, beaucoup moins d'élèves d'un côté que de l'autre), elle **met la synchro en pause** et affiche un avertissement dans le bouton de statut : ouvrez « 🔄 Synchro » pour choisir de garder vos données locales ou d'accepter les données distantes.
- Un bouton **« ↩️ Annuler la dernière synchro reçue »** (dans la fenêtre Synchro, s'il y a une sauvegarde de secours disponible) permet de revenir aux données de l'appareil juste avant la dernière réception automatique, en cas de doute.
- **« Désactiver la synchro »** arrête l'envoi/réception automatique sur cet appareil ; les données restent en local.

## 14. Rappel important : mise en ligne des modifications

Toute modification apportée au fichier `carnetdebord.html` (ou à `sw.js`) sur votre ordinateur de travail **ne sera visible pour vous que sur cet ordinateur** jusqu'à ce que vous réuploadiez manuellement le(s) fichier(s) modifié(s) sur l'hébergement GitHub Pages. Pensez à toujours republier après une modification du code pour que les changements soient effectifs sur les appareils qui consultent la version en ligne.

## Protection des données sur la tablette

- **Copies automatiques** : l'application garde des copies de vos données sur l'appareil (à l'ouverture, toutes les 10 minutes en cas de modification, à la fermeture, et avant une réinitialisation, une restauration ou une synchro reçue). Les 10 dernières et une par jour (30 jours) sont conservées. Bouton **« 🛡️ Protection »** → « Restaurer ».
- **Données disparues** : si l'application s'ouvre sans données alors qu'une copie existe, elle propose de la restaurer.
- **Rappel de sauvegarde en fichier** : le bouton orange **« ⚠️ Sauvegarde à faire »** apparaît si aucun fichier n'a été exporté depuis 7 jours. Le fichier va dans le dossier Téléchargements.
- **Alerte d'enregistrement** : un message s'affiche si la tablette n'arrive pas à enregistrer une modification.
- **Limite** : « Effacer les données de navigation » (ou désinstaller le navigateur) supprime aussi les copies automatiques. Seuls le fichier exporté et la synchronisation y résistent.

## Onglet « 🎯 Éval finale »

- Il regroupe **Capacités, Performance, Rôles sociaux et Projet collectif** : une colonne par compétence, une ligne par élève.
- Toucher une note pour la changer (TB → S → F → I → vide). En 3ème : « − » / « + » pour nuancer, « N » pour une note chiffrée.
- Toucher le **nom d'une compétence** pour afficher ses critères au-dessus du tableau (modifiables) ; toucher à nouveau pour les masquer.
- **« Voir les évaluations datées »** ouvre le détail de la compétence (plusieurs dates, coller un tableau) ; « ← Éval finale » pour revenir.
- Si une compétence a plusieurs évaluations datées, la colonne affiche la moyenne ; la toucher force la note finale.

## Groupes de natation : classes

- Une colonne **Classe** est affichée à droite du nom de l'élève (appel, évaluations, récap).
- Toucher le titre de colonne **« Classe ▾ »** pour choisir une ou plusieurs classes ; **« Toutes »** réaffiche tout le groupe. Le choix est mémorisé sur l'appareil.
- Le filtre ne supprime rien et les exports contiennent toujours tout le groupe.

**Récap natation** : les compétences (capacités/performance) viennent en premier sur fond bleu très clair, puis l'implication (orange pâle), puis l'attitude (vert très pâle).

Le **Récap** n'affiche que les évaluations saisies pour au moins un élève affiché.

**Couleurs de fond communes** à tous les tableaux d'évaluation et récaps : bleu très clair = capacités/performance (et Éval finale), orange pâle = implication, vert très pâle = attitude.

**Note /20 proposée (3e)** : calculée automatiquement à partir des lettres. Touchez-la pour la modifier : elle passe sur fond jaune avec ✎ (note proposée barrée à côté). Videz la saisie pour revenir à la proposition.

**Sur ordinateur**, les tableaux gardent une taille de lecture confortable : pour une classe chargée, faites défiler. Sur tablette, ils continuent de se resserrer pour tenir à l'écran.

**Défilement horizontal** : vous pouvez faire défiler au-delà de la fin du tableau, jusqu'à ne garder que les 2 dernières colonnes à côté des noms.

**Liste plein écran** : faites défiler la liste vers le bas pour masquer l'en-tête, les onglets et la légende. Pour les réafficher, remontez en haut de la liste et continuez à remonter, ou touchez **« ▾ Onglets »**. Si le tableau tient déjà en entier à l'écran, rien ne change.

**Groupes de natation** (tablette et ordinateur) : les titres de compétences s'écrivent sur plusieurs lignes et les colonnes sont étroites pour voir toutes les compétences d'un coup.

**Récap en 3e** : chaque case affiche la compétence et la note /20 (✎ sur fond jaune si vous l'avez modifiée). Ordre : capacités, performance, implication, projet collectif, attitude, rôles sociaux, échauffement pratique (fond violet clair).

**Exports (3e)** : dans Excel, chaque compétence du récap a une colonne « /20 » ; dans le PDF, la note suit la compétence (surlignée avec ✎ si vous l'avez modifiée).

Le **projet collectif** a son propre fond orange pêche, distinct de l'orange pâle de l'implication.

**Récap 3e** : une colonne **Moyenne /20** (coefficient 4 : capacités, performance, échauffement pratique ; coefficient 2 : les autres ; seules les notes présentes comptent) et une ligne **Moyenne classe**. Sans note, la case indique ABS, DP ou DISP d'après l'appel. Ces informations figurent aussi dans les exports.

**Dispensé en fin de cycle** : si l'élève est noté Disp au dernier appel de l'activité, l'Éval finale et la moyenne du récap affichent DISP. Les notes saisies en cours de cycle sont conservées.

**Récap des groupes de natation** : une case sans note affiche ABS, DP ou DISP quand l'élève était absent ou dispensé à l'appel du jour de l'évaluation (ou sur l'ensemble de l'appel s'il n'a aucune note).

**Dates dans le Récap** : sous chaque compétence figure la date de son évaluation (ou « N dates » s'il y en a plusieurs ; survolez pour la liste). Dans l'Éval finale, choisissez la date dans l'en-tête d'une compétence qui n'en a pas encore. Les dates figurent aussi dans les exports.

**Appel — incidents** : le bouton **+** ouvre une liste de cases à cocher (plusieurs choix possibles sans refermer), avec l'annotation. Nouveau : **VS** (vie scolaire) = élève sans ses affaires, envoyé en permanence.

**Dates** : un clic (ou une touche) sur n'importe quelle date, par exemple celle d'un nouvel appel, ouvre directement le calendrier.

**Éval finale — dates** : chaque compétence a un calendrier sous son nom. Quand elle a plusieurs évaluations enregistrées, le calendrier fixe la date de l'évaluation finale (affichée dans le Récap) sans modifier les évaluations ; le survol rappelle leurs dates.

## Rappel du barème /20 (3e)
Pour les classes de 3e, la légende au-dessus de chaque tableau d'évaluation (Implication, Attitude, Capacités…) rappelle aussi le barème de conversion des lettres en note /20 (TB+ = 20 … I- = 2).

## Coefficients dans le Récap (3e)
Pour les 3e, chaque colonne du Récap affiche son coefficient (coeff 4 ou 2) sous la date de la compétence. Il figure aussi dans les exports Excel et PDF.

## Éval finale : une seule évaluation par compétence
Pour Capacités, Performance, Rôles sociaux et Projet collectif, dès qu'une évaluation existe, les boutons « + Nouvelle évaluation » et « Coller un tableau » sont remplacés par « 1 seule évaluation ». Les évaluations déjà présentes ne sont pas modifiées ni fusionnées ; on peut en supprimer avec le ✕ de la colonne.

## Éval finale : élève absent
Dans l'Éval finale, la note d'un élève absent (ABS, DP…) le jour de l'évaluation reste modifiable : la pastille de son statut s'affiche à côté de la note. Seul un élève dispensé (DISP) au dernier appel affiche DISP à la place de la note.

Précision (élève absent) : la cellule n'affiche d'abord que la pastille du statut. Un clic dessus fait apparaître la compétence (−, lettre, +) et la note /20 pour les saisir ; un second clic sur la pastille les masque de nouveau.

### Éval finale : bouton « Voir les évaluations datées »
Quand une compétence n'a qu'une seule évaluation, le bouton « Voir les évaluations datées » n'est plus affiché dans le cadre des critères (il reste visible s'il y a plusieurs évaluations anciennes).

### 3e : compétence finale déduite de la note /20
En 3e, la compétence finale automatique (colonne « Compétence finale » et Récap) se déduit de la note /20 : c'est la plus haute lettre du barème dont les points sont inférieurs ou égaux à la note, avec son + ou son − (ex. 11,7 → F+, 12 → S-, 14 → S). Si vous modifiez la note à la main, la lettre suit. Une compétence finale forcée à la main reste prioritaire.

### Défilement latéral des tableaux
Les tableaux se font défiler vers la droite jusqu'à ne garder que la colonne voulue à côté du nom de l'élève (N° et Élève restent fixes), même quand le tableau tient déjà à l'écran. Pratique pour lire une seule compétence ou une seule date.
