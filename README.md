# Site de la S.D.C.S

Site vitrine de la S.D.C.S (Self-défense, combat et secours) : https://sdcs-formation.fr

C'est un site statique en HTML, CSS et JavaScript, sans étape de compilation. Il est hébergé sur GitHub Pages.

## Lancer le site en local

```
python -m http.server 5501
```

Puis ouvrir http://localhost:5501. L'extension Live Server de VS Code convient aussi.

## Publier

Tout push sur `main` met le site en ligne. Le domaine est défini dans le fichier `CNAME`.

## Organisation

| Chemin | Contenu |
|---|---|
| `index.html` | Page principale |
| `mentions-legales.html` | Mentions légales et données personnelles |
| `css/style.css` | Styles du site |
| `css/fonts.css`, `fonts/` | Polices hébergées localement |
| `js/custom.js` | Menu, défilement, diaporama, carrousel et animations |
| `images/` | Images affichées par le site |
| `pdf/` | CV, charte, règlement et formulaire d'adhésion |

Les autres fichiers de `css/` et `js/` sont des bibliothèques externes, à ne pas modifier : jQuery 3.7.1, Bootstrap 3.4.1, Animate.css, Owl Carousel, Backstretch et WOW.

## Mises à jour courantes

- **Document PDF** : remplacer le fichier dans `pdf/` en gardant le même nom.
- **E-mail de contact** : le modifier dans `index.html` (données structurées, étape 3 de l'adhésion, pied de page) et dans `mentions-legales.html`. Vérifier aussi le CV.
- **Contenu de la page** : mettre à jour la date `lastmod` dans `sitemap.xml`.
- **Service externe** (statistiques, vidéo, polices en ligne…) : adapter les mentions légales, qui indiquent que le site ne dépose aucun cookie, et demander le consentement si nécessaire.

## Licence

Tous droits réservés, voir [LICENSE](LICENSE). Les bibliothèques, polices et icônes gardent leurs propres licences.
