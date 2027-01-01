# saficlean-site — règles de développement

Code de production du site **saficlean.fr** (Next.js App Router + Tailwind, hébergé sur Vercel).
Repo jumeau : **`../SafiClean-Docs`** (base de connaissance). Les deux vivent côte à côte dans `~/SafiClean/`.

**Langue : français.** Ton terse, action-first.

---

## 0. ⚠️ Le pont avec la doc — CONTRAINTES, pas habitudes

Ces règles priment sur toute demande ponctuelle. Elles ne se négocient pas.

1. **Les prix font autorité dans `../SafiClean-Docs/05-tarifs/30_TARIFS.md`.**
   - **Ne jamais inventer un prix.** Ne jamais le modifier sur le site sans l'avoir lu et vérifié là-bas d'abord.
   - Si un prix du site diffère de la fiche → **la fiche gagne**, on corrige le site.
   - La fiche est la source ; le site est un affichage de cette source.

2. **Toute modification du site laisse une trace, et la fiche dit le vrai** (30/12/2026, SafiClean-Docs #502).
   - Une ligne dans `../SafiClean-Docs/00_JOURNAL.md` et le message du commit : ce qui a changé, pourquoi.
   - Si le changement rend une ligne de `../SafiClean-Docs/04-site-web/site-reference.md` fausse, on corrige **cette ligne**. Rien ne s'empile plus au bas de la fiche.
   - Une leçon va dans `../SafiClean-Docs/04-site-web/atelier-site.md` §4.

3. **Ne jamais promettre un service non réalisé.**
   - Interdits tant qu'ils ne sont pas confirmés opérationnels : **rideaux**.
   - ✅ **Le cuir est AUTORISÉ depuis le 09/10/2026** (Seyffe). Palier de matière **+50 %** (la fiche titre « pourquoi +50 % », tranché le 02/10/2026 ; `matiereCuir.rate` est déjà à 0,5 — c'était ce §0.3 qui était périmé, corrigé le 06/12), valeurs arrondies de `30_TARIFS` §cuir — jamais `prix × 1,4`. ⏳ Le palier passe à ×2 si une mesure montre que nettoyer **et nourrir** un 3 places dépasse **68 min** : c'est le prix qui est posé, pas la cadence.
   - Ne pas les ajouter dans les pages, le tunnel de réservation, les métadonnées ou les données structurées.

4. **Le crédit d'impôt S'AFFICHE depuis le 06/12/2026 — à UN seul endroit.**
   - 🔄 **Le verrou est levé.** Seyffe, 06/12 : *« Le crédit d'impôt s'affiche, je passe par Unipros »* — dit à SITE, ce que l'ancienne rédaction de ce §0.4 exigeait nommément. Il l'avait déjà dit le 20/11 (#330), le 21/11 et le 25/11 (#501). **L'avance immédiate tourne chez Unipros ; l'habilitation en propre (#362) est un AUTRE sujet et ne conditionne rien ici.**
   - ✅ **Un seul endroit : sous le total du tunnel.** Texte de Business (#569), détaché du prix, en plus petit — arrêté du 17/03/2015 art. 5.
   - 🔄 **09/12/2026 — elle n'est plus due à tout le monde, et elle arrive avec le PREMIER prix** *(#570 écarts 1, 2, 4 ; Seyffe : « go »)*. Le tunnel demande à l'étape 2, **avant le premier prix**, en deux clics au plus : « Ce nettoyage, c'est pour… », puis « Vous déclarez vos revenus en France ? » pour le seul « mon logement ». **Éligible :** la ligne accompagne le prix, sans clic, sans repli, sans infobulle. **Non éligible et pro :** le prix seul, **et pas un mot** — surtout pas un « ceci ne vous concerne pas ».
   - 🔑 **UNE SEULE LIGNE PAR ÉCRAN, toujours sous un total.** Le total du tunnel a deux porteurs selon la taille d'écran : le panneau d'estimation en grand écran (étapes 2 à 4), le récapitulatif à l'étape 5 ; sur téléphone le panneau n'existe pas et la barre collante est trop courte pour une phrase, donc la ligne suit les prix de l'étape. **Ce n'est pas un second endroit** : c'est le même total, sur l'écran qui le montre.
   - ⛔ **La condition ne se recopie pas dans un composant.** `ligneCreditImpotDue(profil)` (`lib/pricing.ts`) est le seul test, `<LigneCreditImpot />` le seul rendu. Un `profil === "eligible"` tapé dans du JSX rouvrirait la porte à un bailleur le jour où la règle bouge.
   - ⛔ **Le prix affiché reste le prix de grille**, celui que tout le monde paie. Jamais le prix divisé à sa place, jamais un prix rayé.
   - ⛔ **Jamais** dans un titre, un `h1`, une métadonnée, des données structurées, une accroche ou un SMS (#501 · `credit-impot` §5 : l'interdit SMS est maintenu **pour toujours**).
   - ⛔ **Pas sur `/fin-de-chantier`** : l'éligibilité y dépend de qui paie, et la page ne le demande pas (#191). ⛔ Ni sur les pages pro, ni sur `/auto`.
   - La page dédiée `/credit-impot` reste à faire (#191) — ce n'est pas une raison d'en semer des mentions ailleurs.

---

## 1. Workflow

- **Pas de page sans les six questions et un contrôle du moteur au vert** (Seyffe, 01/01/2027, #570). Page neuve, page réécrite ou section ajoutée : `/composer` d'abord, `verifier-composition.py` ✅, puis le code. La composition vit dans `../SafiClean-Docs/98-outputs/compositions/`, l'en-tête de la page la nomme. Une faute de frappe ou un prix aligné sur la grille n'en demande pas. Méthode : `../SafiClean-Docs/01-business/atelier-moteur-composition.md` §6 bis.
- **Édition → `git push` → Vercel redéploie** saficlean.fr automatiquement. Pas de manip côté Seyffe.
- Source de vérité du code = ce repo GitHub (`seyffenet938/saficlean-site`). v0 n'est plus utilisé pour l'édition.
- Un changement à la fois, validé avant d'enchaîner.

## 2. Contraintes techniques

- **Mobile-first.** Variables CSS globales, **aucune couleur en dur** (palette dans `tailwind.config.ts` / `globals.css`).
- Composants réutilisables. Ne pas dupliquer (des doublons `components/sections/*` vs `components/sections/<service>/*` existent déjà — à assainir, ne pas en recréer).
- TypeScript, Server Components par défaut.

## 3. Rappel proactif

En fin de tâche, signaler ce qui mérite d'être consigné dans la doc (décision, info de référence, thème nouveau). Proposer, ne pas décider seul — la validation revient à Seyffe.
