# TODO — Renamer / Bibliothèque

> Mettre à jour à la fin de chaque session. Cocher (✅) uniquement ce qui est vérifié dans le code. Ajouter (❌) ce qui reste à faire.

## Tâches en cours

- [ ] **Reader — retour après fermeture du tome**: quand un tome est ouvert depuis l’accueil ou les favoris (ou toute vue hors collection/tomes), la fermeture du lecteur doit ramener à la vue d’origine. On n’atterrit dans la collection que si on y était déjà, ou si l’utilisateur appuie explicitement sur `reader-header-nav-collection-link`.
- [ ] **Favoris — dropdowns par collection/lib**: dans la vue favoris, les `lib-cards-ctn` sont masqués/affichés avec transition sur la hauteur (dropdown). Ajouter une flèche rotative juste à droite de chaque `lib-section-title lib-section-col-title`; tout le titre est cliquable pour plier/déplier.
- [ ] **Favoris — dropdown parent**: ajouter le même comportement sur `lib-section-sub-title` pour plier/déplier tous les sous-blocs (collections) de cette lib. Les titres/dropdowns restent visibles; seuls les `lib-cards-ctn` (et blocs associés selon structure) se replient.

## Notes

- Spec favoris/ctx viewer: `specs/SPEC-reader-favorites-sync-context-menu.md` (validation manuelle navigateur restante).
- Hors scope immédiat: backlog icônes/audio listé précédemment (à traiter séparément si demandé).
