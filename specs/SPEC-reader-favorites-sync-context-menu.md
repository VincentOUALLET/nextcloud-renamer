# SPEC — Reader: synchronisation favoris + menu contextuel

Statut: **implémenté (code)** — à valider manuellement dans le viewer PDF/CBZ/image/EPUB.

## Contexte

Fichier principal: `js/tabs/pdf/generic-viewer.js` (viewer unifié). Les favoris de page sont persistés côté serveur (`/api/reader/favorites`) et mis en cache côté client via `RenamerNavigation` + état local (`favoritePages`, `favoritesLoaded`).

## Problèmes

### 1) Étoile barre de navigation non synchronisée avec le menu contextuel
**Symptôme**: ajout/suppression d’un favori via le menu contextuel ne met pas à jour le bouton `reader-page-star-btn` (barre de navigation / groupe settings) et inversement.

**Cause racine**:
- Le handler du menu contextuel (viewer principal) mettait à jour un état local (`favState`) puis appelait `refreshPageStar()`. Or `refreshPageStar()` s’appuie sur le cache client `favoritePages` quand `favoritesLoaded=true` — cache non mis à jour par le menu contextuel → étoile nav restait stale.
- Le handler du bouton nav appelait `refreshFavorites()` mais pas `refreshPageStar()` explicitement après mise à jour du cache; la mise à jour dépendait d’effets indirects.
- `refreshFavorites()` synchronisait les étoiles de la grille/sélecteur mais ne synchronisait pas explicitement l’étoile nav.

**Attendu**: toute mutation favori (nav, menu contextuel, grille page-selector) doit:
1. faire l’appel serveur (`toggleReaderPageFavorite`),
2. mettre à jour l’état client canonique (`favoritePages` + invalidation cache navigation si applicable),
3. resynchroniser **tous** les contrôles UI (nav star, toggles favoris-only, grille/sélecteur, menu contextuel si ouvert/pertinent).

### 2) Favoris ajoutés via menu contextuel absents du mode favoris du sélecteur
**Symptôme**: les pages favorites n’apparaissent pas dans `renamer-modal reader-page-selector-sheet` en mode favoris après ajout via menu contextuel.

**Cause racine**: même désynchronisation que (1) — `favoritePages` client non rafraîchi après action menu contextuel; le sélecteur/grille et le filtre favoris-only lisent `favoritePages`.

**Attendu**: après mutation, `refreshFavorites()` (ou mise à jour équivalente du cache) est exécutée et le filtre grille (`applyFavOnlyGridFilter` / `syncStarStatesInSelector`) reflète l’état serveur.

### 3) Menu contextuel s’affiche en deux temps
**Symptôme**: à l’ouverture, le menu affiche brièvement un état ancien (ex. “Ajouter aux favoris”) puis se met à jour visuellement après réponse réseau.

**Cause racine**:
- Le menu était inséré dans le DOM immédiatement et rendu avec un état par défaut (`favState.isFav=false`, label “Ajouter…”), puis un `loadReaderPageFavorites()` async remplaçait le contenu.
- Pas de transition d’opacité; l’état source n’était pas initialisé depuis le cache client déjà chargé.

**Attendu**:
- Initialiser l’état favori du menu depuis le cache client (`favoritesLoaded`/`favoritePages` + `currentPage`) quand disponible (instantané, cohérent).
- Ne pas afficher un état incohérent: si l’état doit être résolu async (cas rare, cache non chargé), garder le menu masqué (`opacity:0`, non interactif) jusqu’à résolution, puis fade-in.
- Ajouter une transition d’opacité douce à l’apparition/disparition.

## Correctifs

- Centraliser la resynchro UI favoris après mutation serveur réussie: mettre à jour `favoritePages` depuis la réponse/cache, invalider cache navigation, puis appeler un sync unique (`refreshFavorites()`/helpers) qui met à jour nav star + boutons favoris-only + grille/sélecteur + état “no favorites”.
- `refreshFavorites()`: synchroniser explicitement `pageStarBtn` (page courante) et tout contrôle dépendant.
- Menu contextuel (main + EPUB, selon parité): rendu initial depuis cache client; menu masqué jusqu’à prêt; `requestAnimationFrame`/classe pour fade-in `opacity` transition; fermeture avec fade-out optionnel minimal; éviter double-render visible.
- CSS: `#reader-ctx-menu` avec `opacity:0; transition:opacity .12s ease;` + classe `.reader-ctx-menu-visible { opacity:1; }` (ou inline transition cohérente).

## Fichiers impactés

- `js/tabs/pdf/generic-viewer.js`
- `specs/SPEC-reader-favorites-sync-context-menu.md` (ce document)
- `specs/TODO.md` (suivi)

## Validation

- [ ] Ajouter favori via barre nav → étoile nav sélectionnée, page présente en mode favoris du sélecteur.
- [ ] Retirer favori via barre nav → état reflété partout.
- [ ] Ajouter/retirer via menu contextuel → étoile nav + sélecteur mode favoris synchronisés sans rechargement page.
- [ ] Ouvrir menu contextuel sur pages favorite/non-favorite en naviguant: pas de flash en deux temps; état correct dès l’apparition (fade-in propre).
- [ ] Mode favoris-only (nav + sélecteur + menu ctx): comportement cohérent quand 0 favori / ≥1 favori.
- [ ] EPUB: parité du correctif menu contextuel favori si applicable.
