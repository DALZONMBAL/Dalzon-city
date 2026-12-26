# DALZON CITY — Plan de reconstruction 3D de Goma

## Décision de direction

- Direction visuelle : réalisme élevé, avec priorité à une représentation crédible de Goma.
- Périmètre final : l'ensemble de la ville, construit progressivement par quartiers et secteurs.
- Cible technique : navigateur et PWA Android, avec un profil graphique adapté aux téléphones modestes.
- Règle de continuité : conserver le projet jouable existant, ses commandes tactiles, la conduite, son identité DALZON CITY et son déploiement web.

## État de départ constaté

Le prototype actuel est une application HTML unique utilisant Three.js 0.160 via import map CDN. Il génère une grille de routes et des immeubles aléatoires, contient un personnage simple, trois véhicules conduisibles, une caméra troisième personne, un HUD tactile, un manifeste PWA et un service worker.

Cette base est jouable, mais elle ne représente pas encore la géographie réelle de Goma : les bâtiments sont générés aléatoirement, les quartiers ne sont pas différenciés et les monuments de référence ne sont pas modélisés.

## Principes de réalisation

1. Ne pas remplacer brutalement le prototype : travailler par étapes vérifiables et garder une version jouable.
2. Construire la ville à partir de données géographiques et de références visuelles vérifiables, pas d'une grille de bâtiments inventés présentée comme Goma réelle.
3. Séparer les données de ville, les modèles 3D, les matériaux, les contrôles et l'interface.
4. Utiliser des niveaux de détail (LOD), des zones chargées progressivement, des textures optimisées et des ombres sélectives pour préserver les performances Android.
5. Prévoir un mode de secours si les ressources 3D distantes ne sont pas disponibles.
6. Respecter les licences des cartes, textures, photographies et modèles 3D utilisés.

## Feuille de route

### Phase 1 — Stabiliser et préparer le moteur
- Séparer progressivement le code monolithique en modules sans changer les commandes ni le comportement existant.
- Mettre en place une scène, une gestion des ressources, un système de zones et des réglages graphiques.
- Ajouter des contrôles de qualité : chargement, erreurs, redimensionnement, mémoire et performances sur mobile.
- Corriger le cache PWA afin que les nouvelles versions de l'application soient prises en compte proprement.

### Phase 2 — Référentiel géographique de Goma
- Définir les limites de la zone urbaine couverte et les secteurs/quartiers à traiter.
- Collecter les tracés de routes, carrefours, bâtiments et espaces publics à partir de sources cartographiques réutilisables.
- Constituer un inventaire des lieux emblématiques avec photos de référence, nom, localisation et niveau de confiance.
- Distinguer clairement les éléments vérifiés des éléments provisoires ou reconstitués.

### Phase 3 — Premier secteur de référence
- Choisir un secteur central représentatif comme zone pilote.
- Reproduire ses routes, trottoirs, ronds-points, espaces verts et volumes de bâtiments.
- Créer les monuments prioritaires à partir de photos sous plusieurs angles.
- Ajouter matériaux PBR, éclairage, végétation, mobilier urbain et signalisation.

### Phase 4 — Extension à toute la ville
- Étendre la reconstruction secteur par secteur.
- Charger et décharger les zones autour du joueur.
- Ajouter des variantes architecturales, commerces, bâtiments publics et repères urbains.
- Vérifier les transitions entre secteurs et la cohérence des routes.

### Phase 5 — Vie et jouabilité
- Améliorer les personnages, animations, véhicules et circulation.
- Ajouter sons d'ambiance, interactions et activités non dangereuses.
- Préserver l'exploration libre et la conduite déjà présentes.

### Phase 6 — Optimisation et publication
- Prévoir des profils graphiques bas, moyen et élevé.
- Tester sur Android réel, en particulier les appareils à ressources limitées.
- Vérifier le fonctionnement PWA, le cache, le mode hors ligne disponible et les mises à jour.
- Publier progressivement sans interrompre la version en ligne.

## Décisions à confirmer avant la modélisation détaillée

- Le premier secteur pilote doit être choisi à partir des lieux que le propriétaire du projet souhaite prioriser.
- Les photos et références doivent permettre de vérifier les monuments et bâtiments importants.
- Les limites exactes de « toute la ville » doivent être définies pour éviter de confondre Goma, ses extensions urbaines et les localités voisines.

## Critères de réussite

- Les lieux emblématiques sont reconnaissables et documentés.
- Les routes et quartiers correspondent aux références géographiques retenues.
- Le joueur peut se déplacer à pied et en véhicule sans régression.
- La ville est chargée progressivement et reste fluide sur Android.
- Le site web et la PWA continuent de fonctionner pendant les extensions.


## Mise à jour de production — étape géographique pilote

### Réalisé dans le dépôt
- Ajout du module `goma-geography.js`.
- Chargement des tracés de routes et des empreintes de bâtiments OSM dans Three.js sur un secteur pilote autour du centre de Goma.
- Projection géographique locale en mètres avec réduction d'échelle pour le monde 3D mobile.
- Extrusion des empreintes de bâtiments en volumes 3D simplifiés.
- Masquage des bâtiments procéduraux de secours uniquement lorsque suffisamment d'empreintes réelles sont disponibles.
- Conservation du décor de secours si le service cartographique est inaccessible.
- Attribution visible aux contributeurs OpenStreetMap et alignement de la carte 2D du menu sur la zone pilote.
- Version du cache PWA portée à v7.

### À valider avant extension
- Vérifier que les requêtes Overpass fonctionnent depuis l'hébergement web et le navigateur Android ciblé.
- Comparer les routes et empreintes affichées avec la carte 2D.
- Ajuster les largeurs de route et la projection après test en jeu.
- Ajouter les relations multipolygones, les bâtiments avec trous, les surfaces d'eau et les espaces verts.
- Ajouter les textures et détails architecturaux à partir de références locales.
- Étendre ensuite la couverture aux quartiers voisins, sans prétendre que la zone pilote représente déjà toute Goma.
