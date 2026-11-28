# Simulateur de Loot Box Overwatch

Site statique (HTML/JS, sans dépendance) qui simule l'ouverture de loot boxes standard.
Chaque objet tiré est un lien vers sa page sur [OverHub](https://overhub.gg/loot-pools/standard).

## Publier sur GitHub Pages

1. Créez un dépôt et poussez `index.html`, `items.js` (et un dossier `assets/` si besoin).
2. Settings → Pages → Source : branche `main`, dossier `/ (root)`.
3. Le site est en ligne sur `https://<utilisateur>.github.io/<depot>/`.

## Remplir la liste d'objets

`items.js` contient des objets d'exemple. Remplacez-les par le vrai pool standard :

```js
{name:"Nom de l'objet", rarity:"L", type:"Skin", hero:"Héros", url:"https://overhub.gg/...", image:"assets/x.png"}
```

- `rarity` : `C` commun, `R` rare, `E` épique, `L` légendaire
- `url` : lien exact de la page de l'objet sur OverHub (sinon, repli sur la page du pool)
- `image` : optionnel, chemin local

Astuce : sur la page du pool OverHub, ouvrez la console du navigateur (F12) et inspectez les liens
des objets (`document.querySelectorAll('a[href]')`) pour récupérer noms, URLs et raretés,
puis exportez-les au format ci-dessus.

## Règles de tirage

- 4 objets par boîte, au moins 1 rare ou mieux.
- Épique garanti en 5 boîtes maximum, légendaire en 20 maximum.
- Taux officiels visés (probabilité qu'une boîte contienne au moins un objet de la rareté) :
  commun 97,97 %, rare 96,26 %, épique 21,93 %, légendaire 5,10 %.
- Les poids par emplacement sont calibrés pour retomber sur ces taux (voir `FREE` et `GUAR` dans
  `index.html`). Le bouton « Simuler 10 000 boîtes » permet de vérifier.
- À l'intérieur d'une rareté, chaque objet a la même probabilité.
