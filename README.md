# Golden Souss, site web

Site statique (HTML, CSS, JavaScript, sans framework ni build) pour Golden Souss, Imi Ouaddar.
Trois langues : français, anglais, arabe (RTL).

## Lancer le site

1. Ouvrir le dossier dans VS Code.
2. Installer l’extension **Live Server** (proposée automatiquement).
3. Clic droit sur `index.html`, puis **Open with Live Server**.

(Un double-clic sur `index.html` marche aussi. Internet est nécessaire pour les polices Google.)

## Structure

```
index.html        page unique (le contenu est généré par js/app.js)
css/style.css     styles de base (design « nuit du désert »)
css/domes.css     surcouche « dômes » (retirer son <link> dans index.html pour revenir au design de base)
js/config.js      coordonnées : nom, téléphone, e-mail, Instagram, lien Google Maps
js/data.js        tous les contenus et traductions (FR / EN / AR), prix, menus, galerie
js/app.js         affichage des pages, panier de réservation, galerie, e-mail de réservation
images/           photos du site
```

## Modifier

- **Téléphone, e-mail, Instagram, carte** : `js/config.js`.
- **Prix** : objet `IT` dans `js/data.js` (dôme 1100 DH la nuit, day pass, journées).
- **Textes** : chaque texte est un tableau `[français, anglais, arabe]`.
- **Menus** : constantes `B` (petit-déjeuner), `M.l` (déjeuner), `M.d` (dîner), `M.k` (boissons).
- **Photos** : remplacer les fichiers de `images/` en gardant les noms, ou changer les chemins dans `js/data.js`.
- **Réservation** : le bouton ouvre le client e-mail du visiteur (`mailto:`) avec le récapitulatif, vers l’adresse de `config.js`.

## À savoir

- `images/experience-cuisine.jpg` : vérifier les droits et l’accord des personnes visibles avant publication.
- Pour publier : déposer le dossier tel quel chez un hébergeur statique (Netlify, GitHub Pages, Vercel...).
