# DALZON CITY

**Prototype 3D jouable — Android et Web**

DALZON CITY est un jeu original en monde ouvert, avec caméra à la troisième personne, déplacements tactiles, ville générée en 3D, habitants animés, données de quartiers et missions en préparation, et véhicules conduisibles.

## Jouer

Ouvrir le site publié en HTTPS avec Chrome sur Android. Utiliser les boutons tactiles à l'écran : flèches pour se déplacer, **MONTER EN VOITURE** près d'un véhicule, puis accélérer et tourner.

Sur ordinateur : touches **W/A/S/D** ou flèches ; **E** pour entrer ou sortir d'une voiture.

## Publier avec GitHub Pages

1. Ouvrir **Settings → Pages** dans ce dépôt.
2. Choisir **Deploy from a branch**.
3. Sélectionner la branche **main** et le dossier **/(root)**, puis enregistrer.
4. Attendre la fin du déploiement et ouvrir l'adresse HTTPS affichée par GitHub Pages.
5. Sur Android, ouvrir cette adresse dans Chrome puis choisir **Installer l'application** dans le menu.

## Notes techniques

- Application web progressive (PWA) avec manifeste et service worker.
- Rendu 3D avec Three.js chargé depuis jsDelivr ; une connexion Internet est donc nécessaire pour télécharger la bibliothèque au premier chargement.
- Le service worker met en cache les fichiers de l'application, mais la bibliothèque 3D externe peut nécessiter Internet.
- Le jeu reste un prototype évolutif et ne doit pas être présenté comme un jeu AAA. Une première couche audio originale générée par Web Audio est intégrée : ambiance, retours d'interface, dialogues, pas, moteur et signaux de mission. Les sons démarrent après une interaction de l'utilisateur et peuvent être désactivés dans Paramètres.


## Évolution Goma Open World

- Des habitants 3D colorés avec des tenues variées et des mouvements simples sont intégrés à la scène.
- Les premières données de quartiers, personnages, chapitres narratifs, missions et lieux patrimoniaux sont dans `data/goma-world.js`.
- La vision complète et les étapes de production sont documentées dans `docs/GAME-DESIGN-GOMA-OPEN-WORLD.md` et `docs/PLAN-RECONSTRUCTION-GOMA.md`.

**Important :** la reconstruction géographique fidèle de toute la ville, les modèles détaillés de maisons, les dialogues, l'historique documenté et les missions jouables restent des étapes de développement. Les données de quartiers actuelles sont des repères de planification, pas une carte topographique validée.


## Nouvelle interface Goma Open World

La version de développement comprend désormais :
- un menu principal de jeu avec accès à l'aventure, aux missions, à la carte, à l'histoire et aux paramètres ;
- une carte géographique OpenStreetMap centrée sur Goma ;
- des maisons et commerces 3D générés avec des façades, fenêtres, portes, toitures et couleurs variées ;
- des arbres et un premier ensemble d'habitants 3D avec visages simplifiés, vêtements colorés et animations de marche ;
- des dialogues sous-titrés avec lecture vocale du navigateur lorsque disponible ;
- huit missions avec destinations dans le monde du prototype et sauvegarde locale de leur réussite.

### Limites connues à ce stade

La carte OpenStreetMap est un panneau cartographique réel, mais elle n'est pas encore convertie en terrain 3D jouable. Le décor 3D actuel reste une zone urbaine procédurale de démonstration, et non une reproduction géographique de toute la ville. Les habitants sont des personnages 3D simplifiés, pas encore des modèles humains photoréalistes riggés. Les missions et dialogues sont une première base jouable, à enrichir et tester sur appareils Android.


## Reconstruction géographique 3D — secteur pilote

Le module `goma-geography.js` charge, lorsque le service cartographique est disponible, les tracés de routes et empreintes de bâtiments OpenStreetMap autour du centre de Goma. Il les projette dans la scène Three.js en conservant une ville de secours si le réseau ou le service cartographique ne répond pas.

- Source : OpenStreetMap contributors, licence ODbL.
- Zone : secteur pilote autour du centre de Goma ; ce n'est pas encore toute la ville.
- La carte 2D du menu est alignée sur la même zone.
- Les bâtiments 3D issus des empreintes OSM sont des volumes extrudés simplifiés, pas encore des façades photoréalistes.
- Le service cartographique peut être indisponible ou limiter les requêtes ; le jeu conserve alors le décor de secours.


## Étape suivante — objectifs 3D et progression

- Réparation de séquences de saut de ligne accidentellement échappées dans `city-life.js`, afin de restaurer un module JavaScript valide.
- Ajout d'un repère d'objectif 3D animé (anneau lumineux et faisceau) à la destination de la mission active.
- Le repère disparaît à la réussite de la mission.
- Les missions validées enregistrent maintenant les points XP et la progression dans le stockage local du navigateur.
- La récompense XP est cumulée et annoncée à la fin d'une mission.
- Cache PWA actualisé en version v8.

**À tester en conditions réelles :** chargement du module sur l'hébergement, requête Overpass, affichage du repère 3D et persistance XP après fermeture/réouverture du jeu. Le dépôt a été mis à jour, mais aucun test visuel sur appareil n'a encore été effectué.


## Audio — première intégration

- `audio-engine.js` génère localement une ambiance originale et des effets sonores avec Web Audio, sans piste musicale commerciale ni fichier audio externe.
- Sons prévus : ambiance urbaine discrète, clics d'interface, signal de dialogue, pas, moteur de véhicule et confirmations de mission.
- Le son est activé après le premier toucher/clavier, conformément aux restrictions audio des navigateurs mobiles.
- Le cache PWA v9 inclut le moteur audio.
- À valider sur appareils Android : volume, comportement après mise en arrière-plan, compatibilité navigateur et équilibre sonore.
